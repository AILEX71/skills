#!/usr/bin/env node
/*
  axe-core über eine Routenliste, bei mehreren Breiten.

    node audit.mjs --base http://localhost:3000
    node audit.mjs --base https://staging.example.at --routen /,/preise,/kontakt
    node audit.mjs --base http://localhost:3000 --json bericht.json
    node audit.mjs --routen-anzeigen            # nur zeigen, was gefunden würde

  Ohne --routen werden die Routen aus app/ bzw. pages/ abgeleitet. Dynamische
  Segmente kommen dabei nicht vor — die gehören in einen Zustandslauf, siehe
  references/pruefmethode.md.

  Der Ausgabestil ist Absicht: gruppiert nach Regel, nicht nach Seite. Dieselbe
  Ursache erzeugt Hunderte Knoten auf jeder Route; nach Seite gruppiert liest
  man dieselbe Zeile 30-mal und übersieht, dass es ein einziger Farbwert ist.
*/
import { writeFileSync } from "node:fs";
import {
  VIEWPORTS,
  entferneWerkzeugOverlays,
  findeRouten,
  ladeAxe,
  laufeAxe,
  leseArgumente,
  meldeAn,
  pruefeErreichbarkeit,
  starteBrowser,
} from "./lib/harness.mjs";

const arg = leseArgumente();
const basis = (arg.base || "http://localhost:3000").replace(/\/$/, "");
const projekt = arg.projekt || process.cwd();

const gefunden = findeRouten(projekt);
if (arg["routen-anzeigen"]) {
  if (!gefunden) {
    console.log("Kein app/ oder pages/ gefunden — Routen mit --routen angeben.");
  } else {
    console.log(`Quellbaum: ${gefunden.art}`);
    console.log(`\nStatisch (${gefunden.statisch.length}):`);
    for (const r of gefunden.statisch) console.log("  " + r);
    console.log(`\nDynamisch, nicht automatisch prüfbar (${gefunden.dynamisch.length}):`);
    for (const r of gefunden.dynamisch) console.log("  " + r);
  }
  process.exit(0);
}

const routen = arg.routen
  ? String(arg.routen).split(",").map((r) => r.trim())
  : (gefunden?.statisch ?? ["/"]);

const viewports = (arg.viewports ? String(arg.viewports).split(",") : ["mobil", "desktop"])
  .map((n) => VIEWPORTS[n.trim()])
  .filter(Boolean);

/* Erst hier geladen, damit --routen-anzeigen ohne Browser und ohne
   installiertes puppeteer-core funktioniert. */
const { default: puppeteer } = await import("puppeteer-core");
const { quelle: AXE, version } = ladeAxe(projekt);

console.log(`axe-core ${version} · ${routen.length} Routen · ${viewports.map((v) => v.name).join(", ")}`);
if (!arg.routen && gefunden?.dynamisch.length) {
  console.log(
    `Hinweis: ${gefunden.dynamisch.length} dynamische Route(n) ausgelassen ` +
      `(${gefunden.dynamisch.slice(0, 3).join(", ")}${gefunden.dynamisch.length > 3 ? ", …" : ""}). ` +
      `Die gehören in den Zustandslauf.`,
  );
}
console.log();

const browser = await starteBrowser(puppeteer, { bewegung: Boolean(arg.bewegung) });

/* Einmal vorab: antwortet das Ziel überhaupt mit Inhalt? Ein Lauf gegen eine
   401-Seite meldet sonst fröhlich „keine Verstöße". */
{
  const probe = await browser.newPage();
  await meldeAn(probe, arg);
  try {
    await pruefeErreichbarkeit(probe, basis + (routen[0] ?? "/"));
  } catch (e) {
    console.error("\n" + String(e.message));
    await browser.close();
    process.exit(2);
  }
  await probe.close();
}

const roh = [];

for (const vp of viewports) {
  for (const route of routen) {
    const page = await browser.newPage();
    await meldeAn(page, arg);
    await page.setViewport({ width: vp.width, height: vp.height });
    try {
      await page.goto(basis + route, { waitUntil: "networkidle2", timeout: 45000 });
      await entferneWerkzeugOverlays(page);
      const r = await laufeAxe(page, AXE);
      roh.push({
        route,
        viewport: vp.name,
        status: "ok",
        violations: r.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          helpUrl: v.helpUrl,
          tags: v.tags.filter((t) => /^wcag|best-practice/.test(t)),
          nodeCount: v.nodes.length,
          nodes: v.nodes.slice(0, 8).map((n) => ({
            target: n.target.join(" "),
            html: n.html.slice(0, 240),
            grund: (n.failureSummary || "").replace(/\s+/g, " ").slice(0, 400),
          })),
        })),
        incomplete: r.incomplete.map((v) => ({
          id: v.id,
          nodeCount: v.nodes.length,
          targets: v.nodes.slice(0, 6).map((n) => n.target.join(" ")),
        })),
      });
    } catch (e) {
      roh.push({ route, viewport: vp.name, status: "fehler", fehler: String(e).slice(0, 200) });
    }
    await page.close();
  }
}
await browser.close();

if (arg.json) writeFileSync(arg.json, JSON.stringify(roh, null, 1));

/* --- Zusammenfassung nach Regel ------------------------------------------ */
const proRegel = new Map();
let knotenGesamt = 0;
for (const s of roh) {
  if (s.status !== "ok") {
    console.log(`FEHLER  ${s.viewport} ${s.route}: ${s.fehler}`);
    continue;
  }
  for (const v of s.violations) {
    knotenGesamt += v.nodeCount;
    if (!proRegel.has(v.id))
      proRegel.set(v.id, { ...v, wo: new Set(), nodeCount: 0, beispiele: [] });
    const e = proRegel.get(v.id);
    e.wo.add(`${s.route}[${s.viewport}]`);
    e.nodeCount += v.nodeCount;
    for (const n of v.nodes) if (e.beispiele.length < 6) e.beispiele.push(n);
  }
}

const rang = { critical: 0, serious: 1, moderate: 2, minor: 3 };
const regeln = [...proRegel.values()].sort(
  (a, b) => (rang[a.impact] ?? 9) - (rang[b.impact] ?? 9) || b.nodeCount - a.nodeCount,
);

console.log(`=== ${basis} — ${regeln.length} Regel(n) verletzt, ${knotenGesamt} Knoten ===\n`);
for (const v of regeln) {
  const wo = [...v.wo];
  console.log(`[${v.impact}] ${v.id} — ${v.help}`);
  console.log(`   ${v.nodeCount} Knoten · ${v.tags.join(", ")}`);
  console.log(
    `   Routen: ${wo.slice(0, 6).join(", ")}${wo.length > 6 ? ` … (+${wo.length - 6})` : ""}`,
  );
  for (const n of v.beispiele.slice(0, 3)) {
    console.log(`    · ${n.target}`);
    console.log(`      ${n.grund}`);
  }
  console.log(`   ${v.helpUrl}`);
  console.log();
}
if (!regeln.length) console.log("Keine Verstöße in den geprüften Routen.\n");

/* Unschlüssige Fälle kommen fast immer vom Kontrast über halbdurchsichtigen
   oder gemusterten Flächen. Nicht ignorieren — mit kontrast.mjs nachmessen. */
const unklar = new Map();
for (const s of roh)
  for (const v of s.incomplete ?? [])
    unklar.set(v.id, (unklar.get(v.id) || 0) + v.nodeCount);
if (unklar.size) {
  console.log("=== axe unschlüssig — von Hand nachmessen ===");
  for (const [id, n] of unklar) console.log(`   ${id}: ${n} Knoten`);
  console.log("   Für color-contrast:  node kontrast.mjs --base <URL> --unklar\n");
}

process.exitCode = regeln.length ? 1 : 0;
