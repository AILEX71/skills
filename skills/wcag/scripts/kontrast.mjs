#!/usr/bin/env node
/*
  Kontrast: 1.4.3 (Minimum, AA), 1.4.6 (erhöht, AAA), 1.4.11 (Nicht-Text, AA).

    node kontrast.mjs --paar "#6b7a92,#f4f7fc"      einzelnes Paar
    node kontrast.mjs --tokens tokens.json          Matrix aller Kombinationen
    node kontrast.mjs --dunkler "#6b7a92" --auf "#f4f7fc"   Ersatzton suchen
    node kontrast.mjs --base http://localhost:3000 --unklar
        die Knoten nachmessen, bei denen axe den Hintergrund nicht bestimmen
        konnte, gegen den ersten wirklich deckenden Hintergrund darüber

  Die Schwellen: 4,5:1 für Text, 3:1 für großen Text (ab 18 pt bzw. 14 pt fett)
  und für Bedienelement-Grenzen, 7:1 bzw. 4,5:1 auf AAA.

  Der Fehler, den dieses Skript verhindern soll: einen Farbwert einmal gegen
  Weiß zu messen und die Zahl danach nie wieder anzufassen. Getönte Bänder,
  Hinweisflächen und Karten sind dunkler als Weiß, und derselbe Ton fällt dort
  durch, während der Kommentar im Code weiter die Zahl von Weiß nennt.
*/
import { readFileSync } from "node:fs";
import { leseArgumente } from "./lib/harness.mjs";

const lin = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const zuRgb = (hex) => {
  const h = hex.replace("#", "").trim();
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
};
export const luminanz = (rgb) =>
  0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
export const verhaeltnis = (a, b) => {
  const [x, y] = [luminanz(zuRgb(a)), luminanz(zuRgb(b))].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const note = (r, noetig) => (r >= noetig ? "OK " : "×  ");

const arg = leseArgumente();

/* --- einzelnes Paar ------------------------------------------------------- */
if (arg.paar) {
  const [fg, bg] = String(arg.paar).split(",").map((s) => s.trim());
  const r = verhaeltnis(fg, bg);
  console.log(`${fg} auf ${bg}: ${r.toFixed(2)}:1`);
  console.log(`  Text AA (4,5)          ${note(r, 4.5)}`);
  console.log(`  großer Text AA (3,0)   ${note(r, 3)}`);
  console.log(`  Bedienelement (3,0)    ${note(r, 3)}`);
  console.log(`  Text AAA (7,0)         ${note(r, 7)}`);
  process.exit(r >= 4.5 ? 0 : 1);
}

/* --- Matrix über Token ---------------------------------------------------- */
if (arg.tokens) {
  /* Erwartet {"name": "#hex", …} oder {"vorder": {...}, "hinter": {...}} */
  const roh = JSON.parse(readFileSync(arg.tokens, "utf8"));
  const vorder = roh.vorder ?? roh;
  const hinter = roh.hinter ?? roh;
  const noetig = Number(arg.schwelle || 4.5);

  let durchgefallen = 0;
  for (const [bn, bv] of Object.entries(hinter)) {
    console.log(`\n— auf ${bn} (${bv}):`);
    for (const [fn, fv] of Object.entries(vorder)) {
      if (fn === bn) continue;
      const r = verhaeltnis(fv, bv);
      if (r < noetig) durchgefallen++;
      console.log(`   ${note(r, noetig)} ${fn.padEnd(22)} ${r.toFixed(2)}`);
    }
  }
  console.log(
    `\n${durchgefallen} Kombination(en) unter ${noetig}:1. ` +
      `Nicht jede muss vorkommen — prüfen, welche im Code tatsächlich zusammentreffen.`,
  );
  process.exitCode = durchgefallen ? 1 : 0;
}

/* --- Ersatzton suchen ----------------------------------------------------- */
if (arg.dunkler) {
  const flaechen = String(arg.auf || "#ffffff")
    .split(",")
    .map((s) => s.trim());
  const noetig = Number(arg.schwelle || 4.5);
  const basis = zuRgb(arg.dunkler);

  console.log(
    `Ausgang ${arg.dunkler} — gesucht: mindestens ${noetig}:1 auf ${flaechen.join(", ")}\n`,
  );
  let ersterTreffer = null;
  for (let f = 100; f >= 50; f -= 2) {
    const hex =
      "#" +
      basis
        .map((v) => Math.round((v * f) / 100).toString(16).padStart(2, "0"))
        .join("");
    const werte = flaechen.map((b) => verhaeltnis(hex, b));
    const haelt = werte.every((w) => w >= noetig);
    if (haelt && !ersterTreffer) ersterTreffer = hex;
    console.log(
      `${String(f).padStart(3)}%  ${hex}  ` +
        flaechen.map((b, i) => `${b} ${werte[i].toFixed(2)}`).join("  ") +
        (haelt ? "   ←" : ""),
    );
  }
  console.log(
    ersterTreffer
      ? `\nHellster Ton, der überall hält: ${ersterTreffer}\n` +
          "Den nehmen, nicht den dunkelsten: die Abstufung zum Haupttext soll erhalten bleiben."
      : "\nKein Ton dieser Reihe hält die Schwelle — die Hintergrundfläche mit ändern.",
  );
}

/* --- unschlüssige axe-Knoten nachmessen ----------------------------------- */
if (arg.unklar) {
  const { default: puppeteer } = await import("puppeteer-core");
  const { starteBrowser, entferneWerkzeugOverlays, ladeAxe, findeRouten, meldeAn } =
    await import("./lib/harness.mjs");

  const basisUrl = (arg.base || "http://localhost:3000").replace(/\/$/, "");
  const routen = arg.routen
    ? String(arg.routen).split(",").map((r) => r.trim())
    : (findeRouten(arg.projekt || process.cwd())?.statisch ?? ["/"]);
  const { quelle: AXE } = ladeAxe(arg.projekt || process.cwd());

  const browser = await starteBrowser(puppeteer, { bewegung: Boolean(arg.bewegung) });
  const page = await browser.newPage();
  await meldeAn(page, arg);
  await page.setViewport({ width: 1280, height: 900 });

  const gruppen = new Map();
  for (const route of routen) {
    await page.goto(basisUrl + route, { waitUntil: "networkidle2", timeout: 45000 });
    await entferneWerkzeugOverlays(page);
    await page.evaluate(AXE);

    const zeilen = await page.evaluate(async () => {
      const lin = (c) => {
        const s = c / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      const zahlen = (s) => (s.match(/[\d.]+/g) || []).map(Number);
      const ueber = (fg, bg) =>
        fg.slice(0, 3).map((c, i) => c * (fg[3] ?? 1) + bg[i] * (1 - (fg[3] ?? 1)));
      const rat = (a, b) => {
        const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
        return (x + 0.05) / (y + 0.05);
      };

      // eslint-disable-next-line no-undef
      const res = await axe.run(document, {
        runOnly: { type: "rule", values: ["color-contrast"] },
        resultTypes: ["incomplete"],
      });

      const raus = [];
      for (const v of res.incomplete)
        for (const n of v.nodes) {
          const el = document.querySelector(n.target.join(" "));
          if (!el) continue;
          const cs = getComputedStyle(el);
          const fg = zahlen(cs.color);
          let bg = [255, 255, 255];
          let bild = null;
          /* Nach oben laufen, bis eine wirklich deckende Fläche kommt. */
          for (let p = el; p; p = p.parentElement) {
            const ps = getComputedStyle(p);
            if (ps.backgroundImage && ps.backgroundImage !== "none")
              bild = bild || ps.backgroundImage.slice(0, 60);
            const c = zahlen(ps.backgroundColor);
            if (c.length >= 3 && (c[3] ?? 1) > 0) {
              bg = (c[3] ?? 1) < 1 ? ueber(c, [255, 255, 255]) : c.slice(0, 3);
              break;
            }
          }
          const groesse = parseFloat(cs.fontSize);
          const fett = parseInt(cs.fontWeight, 10) >= 700;
          const gross = groesse >= 24 || (fett && groesse >= 18.66);
          raus.push({
            farbe: cs.color,
            grund: `rgb(${bg.map((x) => Math.round(x)).join(",")})`,
            wert: +rat(ueber(fg, bg), bg).toFixed(2),
            noetig: gross ? 3 : 4.5,
            text: (el.textContent || "").trim().slice(0, 40),
            ziel: n.target.join(" "),
            bild,
          });
        }
      return raus;
    });

    for (const z of zeilen) {
      const key = `${z.farbe}|${z.grund}|${z.noetig}`;
      if (!gruppen.has(key)) gruppen.set(key, { ...z, routen: new Set(), n: 0 });
      const g = gruppen.get(key);
      g.routen.add(route);
      g.n++;
    }
  }
  await browser.close();

  console.log("Von axe nicht auflösbare Knoten, selbst nachgemessen:\n");
  let schlecht = 0;
  for (const g of [...gruppen.values()].sort((a, b) => a.wert - b.wert)) {
    const ok = g.wert >= g.noetig;
    if (!ok) schlecht++;
    console.log(
      `${ok ? "OK  " : "FAIL"} ${String(g.wert).padStart(6)}:1 (nötig ${g.noetig})  ` +
        `${g.farbe} auf ${g.grund}  ×${g.n}`,
    );
    console.log(`      Routen: ${[...g.routen].join(", ")}`);
    console.log(`      z. B. "${g.text}"${g.bild ? `  Hintergrundbild: ${g.bild}` : ""}`);
    console.log(`      ${g.ziel}`);
  }
  if (!gruppen.size) console.log("  keine");
  console.log();
  process.exitCode = schlecht ? 1 : 0;
}

if (!arg.paar && !arg.tokens && !arg.dunkler && !arg.unklar) {
  console.log(readFileSync(new URL(import.meta.url)).toString().split("*/")[0].slice(2));
}
