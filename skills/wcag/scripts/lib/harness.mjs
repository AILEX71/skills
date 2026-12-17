/*
  Gemeinsamer Unterbau der drei Prüfskripte: Chrome finden, axe-core finden,
  Seite aufrufen, Routen aus einem Next.js- oder Nuxt-Baum ableiten.

  Keine eigenen Abhängigkeiten außer puppeteer-core. Absicht: das Skript läuft
  gegen einen laufenden Dev-Server oder gegen eine öffentliche URL, ohne dass
  im geprüften Projekt irgendetwas installiert werden muss außer axe-core.
*/
import { createRequire } from "node:module";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const CHROME_KANDIDATEN = [
  process.env.CHROME_PATH,
  "/opt/google/chrome/chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/snap/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);

export function findeChrome() {
  for (const p of CHROME_KANDIDATEN) if (existsSync(p)) return p;
  throw new Error(
    "Kein Chrome gefunden. Pfad über CHROME_PATH setzen:\n" +
      "  CHROME_PATH=/pfad/zu/chrome node <skript>",
  );
}

/**
 * axe-core aus dem geprüften Projekt laden.
 *
 * Bewusst aus dem Projekt und nicht aus dem Skill: die Version, gegen die
 * geprüft wird, gehört in die Abhängigkeiten des Projekts, sonst wandert das
 * Ergebnis, wenn der Skill aktualisiert wird, und niemand weiß warum.
 */
export function ladeAxe(projektWurzel = process.cwd()) {
  const require_ = createRequire(path.join(projektWurzel, "package.json"));
  let datei;
  try {
    datei = require_.resolve("axe-core/axe.min.js");
  } catch {
    throw new Error(
      "axe-core nicht gefunden. Im geprüften Projekt installieren:\n" +
        "  npm install --save-dev axe-core\n" +
        `(gesucht ab ${projektWurzel})`,
    );
  }
  const quelle = readFileSync(datei, "utf8");
  const version =
    (quelle.match(/axe\.version\s*=\s*['"]([^'"]+)/) || [])[1] || "unbekannt";
  return { quelle, version, datei };
}

/**
 * @param bewegung  true lässt Animationen laufen. Voreingestellt ist aus.
 *
 * Reduzierte Bewegung ist die Voreinstellung, damit Einblend-Animationen die
 * Messung nicht mitten im Übergang erwischen — ein Element, das gerade von
 * `opacity: 0` kommt, meldet sonst reihenweise Kontrastfehler, die nach dem
 * Scrollen keine mehr sind.
 *
 * Das ist bequem und zugleich die Falle, vor der dieser Skill selbst warnt:
 * eine Prüfung, die nichts findet, weil sie das Fragliche abgeschaltet hat.
 * Für alle, die *keine* reduzierte Bewegung eingestellt haben, rendert der
 * Inhalt beim Hereinscrollen tatsächlich eine Weile blass. Darum gibt es
 * `--bewegung`: einmal mit laufenden Animationen prüfen und die Treffer
 * ansehen. Erst wenn dabei nichts anderes herauskommt als die erwarteten
 * Übergänge, ist die Voreinstellung gerechtfertigt.
 */
export async function starteBrowser(puppeteer, { sichtbar = false, bewegung = false } = {}) {
  return puppeteer.launch({
    executablePath: findeChrome(),
    headless: sichtbar ? false : "new",
    args: [
      "--no-sandbox",
      "--disable-dev-shm-usage",
      ...(bewegung ? [] : ["--force-prefers-reduced-motion"]),
    ],
  });
}

/**
 * Basic Auth, falls die Testumgebung dahinter steht — und das ist der
 * Normalfall, keine Ausnahme.
 *
 * Zugangsdaten kommen aus --user/--passwort oder aus WCAG_USER/WCAG_PASSWORT.
 * Die Umgebungsvariante ist die bessere: ein Passwort in der Befehlszeile steht
 * anschließend in der Shell-Historie.
 *
 * Muss pro Page gesetzt werden, nicht pro Browser, und **vor** dem ersten
 * goto — page.authenticate() wirkt nur auf Anfragen, die danach rausgehen.
 */
export async function meldeAn(page, arg = {}) {
  const username = arg.user ?? process.env.WCAG_USER;
  const password = arg.passwort ?? process.env.WCAG_PASSWORT;
  if (!username || !password) return false;
  await page.authenticate({ username, password });
  return true;
}

/**
 * Früh prüfen, ob das Ziel überhaupt antwortet.
 *
 * Ohne diese Prüfung läuft ein Audit gegen eine 401-Seite anstandslos durch und
 * meldet „keine Verstöße" — die Anmeldeaufforderung des Servers hat nämlich
 * keine. Das ist das teuerste stille Fehlergebnis in dieser ganzen Werkzeugkiste.
 */
const AUTH_HINWEIS =
  "Hinter Basic Auth — Zugangsdaten angeben:\n" +
  "  WCAG_USER=… WCAG_PASSWORT=… node <skript> --base <URL>\n" +
  "  oder --user … --passwort …";

export async function pruefeErreichbarkeit(page, url) {
  let antwort;
  try {
    antwort = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  } catch (e) {
    /*
      Chrome bricht die Navigation bei einem 401 ohne Zugangsdaten schon ab,
      statt die Antwort durchzureichen — die Statusprüfung unten kommt dann gar
      nicht mehr dran. Ohne diesen Zweig steht am Ende Chromes Rohmeldung da,
      und die sagt niemandem, dass ein Passwort fehlt.
    */
    if (/ERR_INVALID_AUTH_CREDENTIALS/.test(String(e.message))) {
      throw new Error(`${url} verlangt eine Anmeldung. ${AUTH_HINWEIS}`);
    }
    throw new Error(`${url} nicht erreichbar: ${String(e.message).split("\n")[0]}`);
  }

  const status = antwort?.status() ?? 0;
  if (status === 401 || status === 403) {
    throw new Error(`${url} antwortet mit ${status}. ${AUTH_HINWEIS}`);
  }
  if (status >= 400) throw new Error(`${url} antwortet mit ${status}.`);
  return status;
}

/** Overlays der Entwicklungswerkzeuge entfernen — das ist nicht die Seite. */
export async function entferneWerkzeugOverlays(page) {
  await page.evaluate(() => {
    document
      .querySelectorAll(
        "nextjs-portal, #__next-build-watcher, #nuxt-devtools-container, vite-error-overlay, [data-nextjs-toast]",
      )
      .forEach((el) => el.remove());
  });
}

export async function laufeAxe(page, axeQuelle, { stufen, nurRegeln } = {}) {
  await page.evaluate(axeQuelle);
  return page.evaluate(
    async ([tags, regeln]) => {
      const optionen = {
        resultTypes: ["violations", "incomplete"],
        runOnly: regeln
          ? { type: "rule", values: regeln }
          : { type: "tag", values: tags },
      };
      // eslint-disable-next-line no-undef
      return axe.run(document, optionen);
    },
    [
      stufen ?? [
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
        "best-practice",
      ],
      nurRegeln ?? null,
    ],
  );
}

/**
 * Routen aus dem Quellbaum ableiten.
 *
 * Dynamische Segmente werden ausgelassen, nicht geraten: eine Route wie
 * /zertifikat/[id] braucht eine gültige id, und die kennt nur wer die Anwendung
 * bedient. Solche Seiten gehören in den Zustandslauf (siehe references/
 * pruefmethode.md), nicht in die Routenliste.
 */
export function findeRouten(wurzel = process.cwd()) {
  const kandidaten = [
    { dir: path.join(wurzel, "app"), art: "next-app" },
    { dir: path.join(wurzel, "src", "app"), art: "next-app" },
    { dir: path.join(wurzel, "pages"), art: "next-pages" },
    { dir: path.join(wurzel, "src", "pages"), art: "next-pages" },
  ];
  const treffer = kandidaten.find((k) => existsSync(k.dir));
  if (!treffer) return null;

  const routen = new Set();
  const dynamisch = new Set();
  const merke = (r) => (/\[|:/.test(r) ? dynamisch : routen).add(r);

  const gehe = (dir, prefix) => {
    for (const name of readdirSync(dir)) {
      const voll = path.join(dir, name);

      if (!statSync(voll).isDirectory()) {
        if (treffer.art !== "next-pages") continue;
        if (!/\.(tsx|jsx|ts|js|vue)$/.test(name)) continue;
        if (name.startsWith("_")) continue;
        const basis = name.replace(/\.(tsx|jsx|ts|js|vue)$/, "");
        merke(basis === "index" ? prefix || "/" : `${prefix}/${basis}`);
        continue;
      }

      if (name === "api" || name.startsWith("_")) continue;
      /* Gruppen wie (marketing) erscheinen nicht in der URL. */
      const segment = /^\(.*\)$/.test(name) ? "" : `/${name}`;

      if (treffer.art === "next-app") {
        const hatSeite = ["page.tsx", "page.jsx", "page.ts", "page.js"].some((f) =>
          existsSync(path.join(voll, f)),
        );
        if (hatSeite) merke(prefix + segment || "/");
      }
      gehe(voll, prefix + segment);
    }
  };

  if (treffer.art === "next-app") {
    const wurzelSeite = ["page.tsx", "page.jsx", "page.ts", "page.js"].some((f) =>
      existsSync(path.join(treffer.dir, f)),
    );
    if (wurzelSeite) routen.add("/");
  }
  gehe(treffer.dir, "");

  return {
    art: treffer.art,
    statisch: [...routen].sort(),
    dynamisch: [...dynamisch].sort(),
  };
}

/** Sehr kleiner Argumentleser: --schluessel wert und --schalter. */
export function leseArgumente(argv = process.argv.slice(2)) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (!t.startsWith("--")) {
      a._.push(t);
      continue;
    }
    const [k, v] = t.slice(2).split("=");
    a[k] = v ?? (argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true);
  }
  return a;
}

export const VIEWPORTS = {
  mobil: { name: "mobil", width: 360, height: 780 },
  schmal: { name: "schmal", width: 320, height: 720 },
  tablet: { name: "tablet", width: 768, height: 1024 },
  desktop: { name: "desktop", width: 1280, height: 900 },
};
