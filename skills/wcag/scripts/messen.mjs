#!/usr/bin/env node
/*
  Die Erfolgskriterien, die kein Regelwerk prüfen kann, weil sie erst beim
  Rendern entstehen:

    1.4.4  Textgröße ändern        — 200 % Zoom ohne Querscrollen
    1.4.10 Reflow                  — 320 px ohne Querscrollen
    1.4.12 Textabstand             — erzwungene Abstände ohne Abschneiden
    2.4.7  Fokus sichtbar          — jedes Bedienelement bekommt eine Markierung
    2.4.11 Fokus nicht verdeckt    — nichts landet unter der klebenden Kopfleiste
    2.5.8  Zielgröße (Minimum)     — 24 × 24 CSS-Pixel

    node messen.mjs --base http://localhost:3000
    node messen.mjs --base http://localhost:3000 --ziel 44   # AAA-Maß prüfen

  Gemessen wird mit getBoundingClientRect und getComputedStyle, nicht am
  Screenshot geschätzt. Kantenglättung führt beim Schätzen zuverlässig in die
  Irre, und ein Screenshot sagt nichts über Fokusringe, die erst entstehen,
  wenn ein Element den Fokus hat.
*/
import {
  entferneWerkzeugOverlays,
  findeRouten,
  leseArgumente,
  meldeAn,
  starteBrowser,
} from "./lib/harness.mjs";

const arg = leseArgumente();
const basis = (arg.base || "http://localhost:3000").replace(/\/$/, "");
const zielMass = Number(arg.ziel || 24);
const routen = arg.routen
  ? String(arg.routen).split(",").map((r) => r.trim())
  : (findeRouten(arg.projekt || process.cwd())?.statisch ?? ["/"]);

const { default: puppeteer } = await import("puppeteer-core");
const browser = await starteBrowser(puppeteer, { bewegung: Boolean(arg.bewegung) });
const befunde = [];
const melde = (kriterium, route, text) =>
  befunde.push({ kriterium, route, text });

/* --- 1.4.10 Reflow und 1.4.4 Textgröße ----------------------------------- */
for (const [kriterium, label, breite] of [
  ["1.4.10", "Reflow 320 px", 320],
  ["1.4.4", "Zoom 200 % (640 px effektiv)", 640],
]) {
  const page = await browser.newPage();
  await meldeAn(page, arg);
  await page.setViewport({ width: breite, height: 800 });
  for (const route of routen) {
    try {
      await page.goto(basis + route, { waitUntil: "networkidle2", timeout: 45000 });
      await entferneWerkzeugOverlays(page);
      const r = await page.evaluate(() => {
        const de = document.documentElement;
        if (de.scrollWidth <= de.clientWidth + 1) return null;
        const schuldige = [];
        for (const el of document.querySelectorAll("body *")) {
          const b = el.getBoundingClientRect();
          if (b.width === 0) continue;
          if (b.right <= de.clientWidth + 1 && b.left >= -1) continue;
          /* Etwas, das absichtlich in sich scrollt (eine breite Tabelle in
             einem overflow-x-Container), ist kein Reflow-Fehler. */
          let inScroller = false;
          for (let p = el.parentElement; p; p = p.parentElement) {
            if (/auto|scroll/.test(getComputedStyle(p).overflowX)) {
              inScroller = true;
              break;
            }
          }
          if (inScroller || /auto|scroll/.test(getComputedStyle(el).overflowX)) continue;
          schuldige.push(
            `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)} → ${Math.round(b.right)} px`,
          );
        }
        return { scrollWidth: de.scrollWidth, clientWidth: de.clientWidth, schuldige: schuldige.slice(0, 5) };
      });
      if (r)
        melde(
          kriterium,
          route,
          `${label}: Seite ${r.scrollWidth} px breit im ${r.clientWidth} px-Fenster` +
            (r.schuldige.length ? `\n        ${r.schuldige.join("\n        ")}` : " (kein einzelnes Element — Layout)"),
        );
    } catch (e) {
      melde(kriterium, route, `${label}: ${String(e).slice(0, 120)}`);
    }
  }
  await page.close();
  console.log(`${label}: geprüft`);
}

/* --- 1.4.12 Textabstand --------------------------------------------------- */
{
  const page = await browser.newPage();
  await meldeAn(page, arg);
  await page.setViewport({ width: 1280, height: 900 });
  for (const route of routen) {
    try {
      await page.goto(basis + route, { waitUntil: "networkidle2", timeout: 45000 });
      await entferneWerkzeugOverlays(page);
      const abgeschnitten = await page.evaluate(() => {
        /* Die vom Erfolgskriterium vorgegebenen Werte. */
        const stil = document.createElement("style");
        stil.textContent = `* { line-height: 1.5 !important;
          letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
          p { margin-bottom: 2em !important; }`;
        document.head.appendChild(stil);
        const raus = [];
        for (const el of document.querySelectorAll("p, li, h1, h2, h3, h4, button, a, td, th, label")) {
          const b = el.getBoundingClientRect();
          /* Bis zum Fokus versteckte Elemente (sr-only) sind absichtlich auf
             1×1 beschnitten. Die melden immer Überlauf und nie zu Recht. */
          if (b.width <= 1 || b.height <= 1) continue;
          const cs = getComputedStyle(el);
          if (cs.overflow === "hidden" || cs.textOverflow === "ellipsis") {
            if (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) {
              raus.push(
                `${el.tagName.toLowerCase()} "${(el.textContent || "").trim().slice(0, 30)}"`,
              );
            }
          }
        }
        stil.remove();
        return raus.slice(0, 6);
      });
      for (const t of abgeschnitten)
        melde("1.4.12", route, `Text wird bei erzwungenem Abstand abgeschnitten: ${t}`);
    } catch {
      /* Seite nicht erreichbar — im Reflow-Lauf oben bereits gemeldet. */
    }
  }
  await page.close();
  console.log("Textabstand: geprüft");
}

/* --- 2.4.7 / 2.4.11 / 2.5.8 ---------------------------------------------- */
{
  const page = await browser.newPage();
  await meldeAn(page, arg);
  await page.setViewport({ width: 1280, height: 900 });
  const WAEHLER =
    'a[href], button, input:not([type=hidden]), select, textarea, summary, [tabindex]:not([tabindex="-1"])';

  for (const route of routen) {
    try {
      await page.goto(basis + route, { waitUntil: "networkidle2", timeout: 45000 });
      await entferneWerkzeugOverlays(page);

      const zuKlein = await page.evaluate(
        ([w, mass]) => {
          const raus = [];
          for (const el of document.querySelectorAll(w)) {
            const b = el.getBoundingClientRect();
            if (b.width === 0 && b.height === 0) continue;
            const cs = getComputedStyle(el);
            if (cs.visibility === "hidden" || cs.display === "none") continue;
            /* Ausnahme des Kriteriums: ein Link im Fließtext. */
            if (cs.display === "inline" && el.tagName === "A") continue;
            /* Ein bis zum Fokus versteckter Sprunglink misst 1×1 und wird
               erst beim Fokus zum Ziel — das ist kein Verstoß. */
            if (b.width <= 1 && b.height <= 1) continue;
            if (b.width < mass || b.height < mass) {
              raus.push(
                `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} ` +
                  `"${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 28)}" ` +
                  `${Math.round(b.width)}×${Math.round(b.height)}`,
              );
            }
          }
          return raus;
        },
        [WAEHLER, zielMass],
      );
      for (const t of zuKlein) melde("2.5.8", route, `unter ${zielMass}×${zielMass}: ${t}`);

      const fokus = await page.evaluate(async (w) => {
        const ohneMarkierung = [];
        const verdeckt = [];
        const kopf = document.querySelector("header");
        const elemente = [...document.querySelectorAll(w)].filter((el) => {
          const b = el.getBoundingClientRect();
          return b.width > 0 || b.height > 0;
        });
        for (const el of elemente.slice(0, 80)) {
          el.focus();
          await new Promise((r) => requestAnimationFrame(r));
          if (document.activeElement !== el) continue;
          const cs = getComputedStyle(el);
          const hatOutline = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0;
          const hatRing = cs.boxShadow !== "none";
          const name = `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 28)}"`;
          if (!hatOutline && !hatRing) ohneMarkierung.push(name);

          if (kopf && !kopf.contains(el)) {
            const b = el.getBoundingClientRect();
            const k = kopf.getBoundingClientRect();
            /* 2.4.11 Minimum verlangt nur, dass das Element nicht *vollständig*
               verdeckt ist. Streifen zählen nicht. */
            const ganzDrunter = b.top >= k.top && b.bottom <= k.bottom && b.left < k.right && b.right > k.left;
            if (ganzDrunter) verdeckt.push(name + ` (Kopf reicht bis ${Math.round(k.bottom)})`);
          }
        }
        return { ohneMarkierung, verdeckt };
      }, WAEHLER);

      for (const t of fokus.ohneMarkierung) melde("2.4.7", route, `kein sichtbarer Fokus: ${t}`);
      for (const t of fokus.verdeckt) melde("2.4.11", route, `Fokus vollständig verdeckt: ${t}`);
    } catch {
      /* siehe oben */
    }
  }
  await page.close();
  console.log("Fokus und Zielgrößen: geprüft");
}

await browser.close();

console.log();
if (!befunde.length) {
  console.log("Reflow, Zoom, Textabstand, Fokus und Zielgrößen: nichts zu beanstanden.");
  process.exit(0);
}

/* Nach Kriterium gruppieren und gleiche Ursachen zusammenfassen: dasselbe zu
   kleine Element auf zwölf Routen ist ein Befund, nicht zwölf. */
const proKriterium = new Map();
for (const b of befunde) {
  if (!proKriterium.has(b.kriterium)) proKriterium.set(b.kriterium, new Map());
  const nach = proKriterium.get(b.kriterium);
  if (!nach.has(b.text)) nach.set(b.text, []);
  nach.get(b.text).push(b.route);
}

const anzahl = [...proKriterium.values()].reduce((n, m) => n + m.size, 0);
console.log(`=== ${anzahl} Auffälligkeit(en), ${befunde.length} Fundstelle(n) ===\n`);
for (const [k, nach] of [...proKriterium.entries()].sort()) {
  console.log(`${k} (${nach.size}):`);
  for (const [text, routen] of nach) {
    const wo = routen.length > 3 ? `${routen.slice(0, 3).join(", ")} …+${routen.length - 3}` : routen.join(", ");
    console.log(`   ${text}`);
    console.log(`      auf: ${wo}`);
  }
  console.log();
}
process.exitCode = 1;
