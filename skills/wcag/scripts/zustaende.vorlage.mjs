#!/usr/bin/env node
/*
  VORLAGE — für das geprüfte Projekt kopieren und anpassen.

  Warum es diese Datei gibt: die Konformitätsbedingung 3 der WCAG verlangt, dass
  bei einem Prozess *jede* Seite der Abfolge konform ist. Ein Routenscanner
  sieht die Abfolge nicht. Er sieht auch nicht die Zustände, die keine eigene
  Adresse haben, und genau dort saßen bei jeder Prüfung, die ich gemacht habe,
  die schwersten Fehler:

    · ein Formular, das gerade Fehlermeldungen trägt
    · ein geöffnetes Menü, ein Dialog, ein Aufklapper
    · ein laufender Vorgang (Prüfung, Bezahlung, Upload)
    · eine Ergebnis- oder Bestätigungsseite hinter einer Anmeldung
    · alles, was erst nach einem Kauf oder einer Freischaltung erreichbar ist

  Die Vorlage fährt den Ablauf mit echten Klicks ab und lässt axe an jeder
  Station laufen. Sie prüft außerdem das, was danach kommt und was ein
  Regelwerk nicht sieht: wohin der Fokus nach einer Aktion gewandert ist.

  Aufruf:  node zustaende.mjs --base http://localhost:3000
*/
import {
  entferneWerkzeugOverlays,
  ladeAxe,
  laufeAxe,
  leseArgumente,
  meldeAn,
  starteBrowser,
} from "./lib/harness.mjs";

const arg = leseArgumente();
const BASIS = (arg.base || "http://localhost:3000").replace(/\/$/, "");
const { quelle: AXE } = ladeAxe(arg.projekt || process.cwd());

const { default: puppeteer } = await import("puppeteer-core");
const browser = await starteBrowser(puppeteer, { bewegung: Boolean(arg.bewegung) });
const page = await browser.newPage();
await meldeAn(page, arg);
  await meldeAn(page, arg);
await page.setViewport({ width: 1280, height: 900 });

const befunde = [];

async function pruefe(label) {
  await entferneWerkzeugOverlays(page);
  const r = await laufeAxe(page, AXE);
  const v = r.violations;
  const pfad = page.url().replace(BASIS, "") || "/";
  console.log(
    `${v.length ? "!!" : "ok"}  ${label}  (${pfad})` +
      (v.length
        ? "  → " + v.map((x) => `${x.id}[${x.impact}] ×${x.nodes.length}`).join(", ")
        : ""),
  );
  for (const x of v)
    for (const n of x.nodes.slice(0, 4))
      befunde.push({
        label,
        pfad,
        id: x.id,
        impact: x.impact,
        ziel: n.target.join(" "),
        grund: (n.failureSummary || "").replace(/\s+/g, " ").slice(0, 300),
      });
}

/** Wo steht der Fokus? Nach jeder Aktion, die den Inhalt austauscht, zu prüfen. */
async function fokus(label) {
  const f = await page.evaluate(() => {
    const el = document.activeElement;
    return {
      tag: el?.tagName,
      id: el?.id || null,
      rolle: el?.getAttribute("role") || null,
      text: (el?.textContent || "").trim().slice(0, 60),
    };
  });
  const verloren = f.tag === "BODY" || f.tag === "HTML";
  console.log(`    Fokus ${label}: ${JSON.stringify(f)}${verloren ? "   ← ins Leere" : ""}`);
  if (verloren)
    befunde.push({
      label,
      pfad: page.url().replace(BASIS, ""),
      id: "fokus-verloren",
      impact: "serious",
      ziel: "document.body",
      grund:
        "Nach dieser Aktion liegt der Fokus auf dem Dokument. Wer nicht sieht, " +
        "dass sich etwas geändert hat, erfährt es nicht und beginnt wieder oben. " +
        "(2.4.3 Fokus-Reihenfolge, 4.1.3 Statusmeldungen)",
    });
  return f;
}

const warte = (ms) => new Promise((r) => setTimeout(r, ms));
const gehe = (pfad) => page.goto(BASIS + pfad, { waitUntil: "networkidle2", timeout: 45000 });

/* ========================================================================= */
/* AB HIER ANPASSEN — die Schritte des eigenen Projekts                       */
/* ========================================================================= */

/* Muster 1 — Formular mit Fehlern.
   Leer abschicken und prüfen, ob die Fehler benannt und angesagt werden.
   Den Absendeknopf immer am Formular festmachen, nicht mit
   document.querySelector("form button") — in einer angemeldeten Kopfzeile
   steht oft ein Abmelde-Formular, und das ist dann das erste im Dokument. */
// await gehe("/kontakt");
// await pruefe("Kontaktformular, leer");
// await page.evaluate(() =>
//   document.getElementById("email").closest("form")
//     .querySelector("button[type=submit]").click());
// await warte(2500);
// await pruefe("Kontaktformular, Fehler sichtbar");
// await fokus("nach dem Absenden");
// console.log("    Fehlerübersicht:", await page.evaluate(() => {
//   const box = document.querySelector('[role="alert"] ul');
//   return box ? [...box.querySelectorAll("a")].map((a) => a.textContent.trim()) : null;
// }));

/* Muster 2 — Overlay auf schmalem Schirm. */
// await page.setViewport({ width: 360, height: 780 });
// await gehe("/");
// await page.evaluate(() => [...document.querySelectorAll("button")]
//   .find((b) => b.getAttribute("aria-label") === "Menü öffnen")?.click());
// await warte(1200);
// await pruefe("Menü offen");
// await page.keyboard.press("Escape");
// await warte(500);
// await fokus("nach Escape");            // muss zurück auf den Öffner
// await page.setViewport({ width: 1280, height: 900 });

/* Muster 3 — Inhalt, der an Ort und Stelle ausgetauscht wird
   (nächste Frage, nächster Schritt, nächste Seite einer Liste). */
// await page.evaluate(() => [...document.querySelectorAll("button")]
//   .find((b) => b.textContent.trim() === "Weiter")?.click());
// await warte(900);
// await fokus("nach 'Weiter'");          // muss auf der neuen Überschrift stehen
// await pruefe("Schritt 2");

/* Muster 4 — der ganze Prozess bis zum Ende (Konformitätsbedingung 3):
   anmelden, bestellen, bezahlen, benutzen, Ergebnis, Beleg. Jede Station
   einmal pruefe(). */

/* ========================================================================= */

await browser.close();

console.log();
if (!befunde.length) {
  console.log("Keine Verstöße in den geprüften Zuständen.");
  process.exit(0);
}
console.log(`=== ${befunde.length} Befund(e) ===`);
for (const b of befunde) {
  console.log(`[${b.impact}] ${b.id} — ${b.label} (${b.pfad})`);
  console.log(`   ${b.ziel}`);
  console.log(`   ${b.grund}`);
}
process.exitCode = 1;
