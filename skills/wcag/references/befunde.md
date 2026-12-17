# Befunde und Reparaturmuster

Wiederkehrende Fehler, nach Häufigkeit und Gewicht. Jeder mit dem Kriterium,
das er verletzt, dem Erkennungsmerkmal und dem Muster, das ihn behebt.

---

## 1. Der einmal gemessene Farbwert — 1.4.3

**Merkmal.** Ein Ton für Nebentext, Bildunterschriften, Platzhalter und
Fußzeile, dessen Kontrast gegen Weiß knapp hält und auf jeder getönten Fläche
durchfällt. Erkennbar daran, dass ein Kommentar im Code eine Zahl behauptet.

**Warum es durchrutscht.** Die Zahl wurde einmal gegen Weiß gerechnet und dann
nie wieder. Build, Typprüfung und Linter prüfen keine Farbwerte.

**Reparatur.** Ton so weit abdunkeln, dass er auf der **dunkelsten** Fläche
hält, auf der er vorkommt — nicht dunkler. Die Abstufung zum Haupttext soll
erhalten bleiben.

```
node kontrast.mjs --dunkler "#6b7a92" --auf "#ffffff,#f4f7fc,#e9eefb"
```

Und den Kommentar mit den nachgerechneten Zahlen richtigstellen, samt der
Fläche, gegen die gemessen wurde. Eine falsche Zahl im Code ist schlimmer als
keine: sie wird geglaubt.

---

## 2. `aria-live` an etwas, das sekündlich neu rendert — 4.1.3

**Merkmal.** Eine Restzeit, ein Fortschrittszähler, eine Live-Zahl mit
`aria-live="polite"`.

**Warum es schwer wiegt.** Der Screenreader liest die Zahl bei **jeder**
Änderung vor — über die Frage, über die Bedienelemente, über sich selbst. Bei
einer Prüfung mit Zeitvorgabe macht das die Prüfung unbenutzbar. Kein Regelwerk
meldet das; `aria-live` ist formal korrekt gesetzt.

**Reparatur.** Live-Region vom sichtbaren Zähler trennen. Der Zähler bleibt
lesbar und still; eine zweite, visuell versteckte Region sagt an Schwellen an.
Zwischen den Schwellen enthält sie denselben String — und eine unveränderte
Live-Region schweigt.

```jsx
<p className="tnum">{uhr}</p>
<p aria-live="polite" className="sr-only">{ansage}</p>

// ansage nur an Schwellen belegen:
const ansage = useMemo(() => {
  if (rest === 0) return "Die Zeit ist abgelaufen.";
  for (const min of [1, 5, 10])
    if (rest <= min * 60) return `Noch ${min} ${min === 1 ? "Minute" : "Minuten"}.`;
  return "";
}, [rest]);
```

---

## 3. Inhalt wird ausgetauscht, der Fokus bleibt liegen — 2.4.3, 4.1.3

**Merkmal.** „Weiter", „Nächste Frage", Tab-Wechsel, Schritt im Assistenten:
der Inhalt wird an Ort und Stelle ersetzt, ohne Navigation.

**Warum es schwer wiegt.** Optisch offensichtlich, für eine nicht sehende
Person passiert nichts: keine Navigation, keine Ansage, der Fokus steht noch
auf einem Knopf, der jetzt zu einem anderen Inhalt gehört. Bei Komponenten, die
sich per `key` neu aufbauen, fällt der Fokus sogar auf `body`.

**Reparatur.** Die neue Überschrift nimmt den Fokus. Das liest sie vor **und**
setzt den Anfang für alles Weitere.

```jsx
const ueberschrift = useRef(null);
const gemountet = useRef(false);
useEffect(() => {
  if (!gemountet.current) { gemountet.current = true; return; }  // nicht beim ersten Rendern
  ueberschrift.current?.focus();
}, [index]);

<h1 ref={ueberschrift} tabIndex={-1}>
  <span className="sr-only">Frage {index + 1} von {anzahl}: </span>
  {frage}
</h1>
```

Beim ersten Rendern **nicht** fokussieren — die Seite ist gerade geladen, und
den Fokus vom Dokumentanfang wegzuziehen nimmt Leuten die Orientierung, bevor
sie sie haben.

---

## 4. „Prüfen Sie die rot markierten Felder" — 1.4.1, 3.3.1, 2.4.3

**Merkmal.** Ein Formular meldet Fehler am Feld, und die Zusammenfassung
verweist auf eine Farbe. Oft zusätzlich: der Fokus geht nach dem Absenden
verloren.

**Reparatur.** Eine Fehlerübersicht am Kopf des Formulars, die jedes Feld
**benennt**, dorthin verlinkt und einmal den Fokus nimmt.

Die Übersicht die Felder aus dem DOM lesen lassen, nicht aus einer gepflegten
Liste. Eine Liste neben einem Formular mit zwei Dutzend Feldern ist eine zweite
Kopie der Wahrheit, und die Kopie veraltet.

```jsx
useEffect(() => {
  const form = anker.current?.closest("form");
  if (!form) return;
  const gefunden = [];
  for (const feld of form.querySelectorAll('[aria-invalid="true"]')) {
    if (!feld.id) continue;
    gefunden.push({
      id: feld.id,
      label: form.querySelector(`label[for="${CSS.escape(feld.id)}"]`)?.textContent?.trim() ?? "",
      meldung: form.querySelector(`#${CSS.escape(feld.id + "-error")}`)?.textContent?.trim() ?? "",
    });
  }
  setEintraege(gefunden);
  if (gefunden.length) anker.current?.focus();   // Fokus, nicht nur role="alert"
}, [versuch]);
```

`versuch` ist ein Zähler, den die Serveraktion hochzählt. Ohne ihn ändert sich
beim zweiten identischen Fehlversuch nichts, die Übersicht sagt nichts an, und
es sieht aus, als hätte der Knopf nicht funktioniert.

Beschriftung **und** Meldung zeigen: zwei Felder können dieselbe Meldung tragen
(„Bitte wählen Sie ein Land." bei Liefer- und Rechnungsanschrift).

---

## 5. Der Sprunglink, der nirgends landet — 2.4.1

**Merkmal.** `<a href="#inhalt">` zeigt auf ein `<main id="inhalt">` ohne
`tabindex`.

**Warum es durchrutscht.** Chrome setzt den „sequential focus navigation
starting point", das nächste Tab landet also richtig — es sieht in Ordnung aus.
Engines ohne diese Umsetzung scrollen nur; der Fokus bleibt im Kopf stehen, und
das nächste Tab geht zurück in genau die Navigation, die der Link überspringen
sollte.

**Reparatur.**

```jsx
<main id="inhalt" tabIndex={-1} className="focus:outline-none">
```

Prüfen heißt betätigen: Tab, Enter, noch ein Tab — wo landet es?

---

## 6. `aria-label`, das den sichtbaren Text ersetzt — 2.5.3

**Merkmal.** `<a aria-label="EU-CERT, zur Startseite">` um eine Wortmarke.

**Warum es ein Fehler ist.** Der zugängliche Name muss den sichtbaren Text
**enthalten**. Wer die Seite per Sprache bedient, sagt, was zu sehen ist. Ein
überschreibendes Label ist die Stelle, an der Gesagtes und Gesehenes
auseinanderfallen.

**Reparatur.** Namen aus dem sichtbaren Text bauen und nur ergänzen:

```jsx
<Link href="/">
  <BrandMark />                              {/* sichtbare Wortmarke */}
  <span className="sr-only">, zur Startseite</span>
</Link>
```

---

## 7. Inhalte außerhalb aller Landmarks — 1.3.1

**Merkmal.** Banner am Kopf, klebende Leisten am Fuß, Cookie-Hinweise als
nacktes `<div>`.

**Warum es zählt.** Die Landmark-Liste ist für viele das Inhaltsverzeichnis der
Seite. Was außerhalb liegt, ist darüber nicht erreichbar — oft ausgerechnet das
Erste und das Letzte auf der Seite.

**Reparatur.** In das passende Landmark fassen und benennen:

```jsx
<aside aria-label="Hinweis zu dieser Fassung">…</aside>
<nav aria-label="Buchung">…</nav>
```

---

## 8. Überschriftenrang als Schriftgröße missbraucht — 1.3.1

**Merkmal.** `h4` direkt unter `h2`, weil `h4` die richtige Größe hatte.

**Reparatur.** Rang korrigieren, Aussehen behalten — das sind zwei
Entscheidungen:

```css
.prosa .lernziele h3 {          /* h3 wegen des Rangs … */
  font-size: var(--text-label); /* … Aussehen bleibt das der alten h4 */
  text-transform: uppercase;
}
```

Bei aus Markdown oder Importen erzeugtem HTML den Rang **beim Einlesen**
korrigieren, nicht in der erzeugten Datei — die wird beim nächsten Import
überschrieben.

---

## 9. Leere Überschrift

**Merkmal.** Ein `##` am Ende einer Markdown-Datei, ein Abschnitt, den jemand
angefangen und nie geschrieben hat.

**Warum es niemand sieht.** Eine leere Überschrift zeichnet keine Pixel. In der
Überschriftenliste steht ein Eintrag, der nichts ansagt.

**Reparatur.** Entfernen — und einen Test dagegen, denn Quelltext lesen findet
den nächsten nicht:

```js
const leer = html.match(/<h[1-6][^>]*>\s*<\/h[1-6]>/gi) ?? [];
expect(leer).toEqual([]);
```

---

## 10. Fokus unter der klebenden Kopfleiste — 2.4.11

**Merkmal.** Tab durch eine lange Seite; das nächste Bedienelement wird
„in den sichtbaren Bereich" gescrollt — und der Browser misst gegen das
Fenster, das nicht weiß, dass die obersten 70 px von einer Leiste verdeckt sind.

**Reparatur.** Ein `scroll-margin` auf allem Fokussierbaren, in Höhe der Leiste
plus einer Zeile Luft:

```css
:is(a, button, input, select, textarea, summary, [tabindex]) {
  scroll-margin-top: 6rem;
  scroll-margin-bottom: 6rem;   /* klebende Leiste am Fuß */
}
```

Nicht an `:focus-visible` hängen: der Browser scrollt beim Fokussieren, ein
Abstand, der erst mit dem Fokus entsteht, kommt zu spät.

---

## 11. Tippziele, die für die Maus gemacht sind — 2.5.8

**Merkmal.** Fußzeilenlinks mit 28 px Zeilenhöhe, dicht gestapelt.

**Reparatur.** Auf schmalen Schirmen aufmachen, auf breiten eng lassen:

```jsx
className="flex min-h-11 items-center wide:min-h-7"
```

Zur Erinnerung: **24 × 24 ist AA, 44 × 44 ist AAA.** Wer 44 verspricht, muss 44
liefern.

---

## 12. Die Erklärung, die mehr verspricht als die Seite hält

Kein WCAG-Kriterium, aber ein Mangel — und einer in einem Rechtsdokument.

**Merkmal.** Die Erklärung zur Barrierefreiheit nennt Zusagen, die nie gemessen
wurden: „Zielfläche von mindestens 44 mal 44 Pixel", „Kontrast von mindestens
4,5:1", während beides nicht stimmt.

**Reparatur.** Jede messbare Zusage der Erklärung nachmessen und den Text auf
das zurückführen, was die Seite hält. Siehe `konformitaet.md`.
