---
name: wcag
description: >-
  Websites nach WCAG prüfen und barrierefrei machen, mit der autorisierten
  deutschen Terminologie des W3C. Use when the user asks to make a site
  accessible or check accessibility — "barrierefrei machen", "Barrierefreiheit
  prüfen", "WCAG", "BITV", "BFSG", "EN 301 549", "Erklärung zur
  Barrierefreiheit", "a11y audit", "accessibility check", "screen reader",
  "Kontrast prüfen", "Tastaturbedienung", "Fokus", "Alternativtexte", or when
  an accessibility scanner reported findings that need triage. Deckt die 61
  Erfolgskriterien der WCAG 2.0 samt der Ergänzungen aus 2.1 und 2.2 ab,
  bringt Prüfskripte für axe-core, Kontrast, Reflow, Zoom, Fokus und
  Zielgrößen mit, und einen Katalog der Fehler, die Regelwerke nicht finden.
---

# WCAG

Grundlage ist die **autorisierte deutsche Übersetzung** der WCAG 2.0
(<https://www.w3.org/Translations/WCAG20-de/>): vier Prinzipien, zwölf
Richtlinien, 61 Erfolgskriterien (25 × A, 13 × AA, 23 × AAA). Für 2.1 und 2.2
gibt es keine autorisierte Übersetzung; deren Titel sind hier eigene
Übersetzungen und in einer Erklärung mit dem englischen Original zu nennen.

**Geprüft wird gegen WCAG 2.1 AA**, weil EN 301 549 und damit BaFG, BFSG und
BITV darauf verweisen. Die 2.2-Ergänzungen nimmt man mit.

Die vier Prinzipien, in den Worten der Übersetzung:

1. **Wahrnehmbar** — Informationen und Bestandteile der Benutzerschnittstelle
   müssen den Benutzern so präsentiert werden, dass diese sie wahrnehmen können.
2. **Bedienbar** — Bestandteile der Benutzerschnittstelle und Navigation müssen
   bedienbar sein.
3. **Verständlich** — Informationen und Bedienung der Benutzerschnittstelle
   müssen verständlich sein.
4. **Robust** — Inhalte müssen robust genug sein, damit sie zuverlässig von
   einer großen Auswahl an Benutzeragenten einschließlich assistierender
   Techniken interpretiert werden können.

## Die drei Sätze, auf die es ankommt

- **Ein grüner Werkzeuglauf ist kein Ergebnis.** Ein Regelwerk deckt etwa ein
  Drittel der Kriterien ab. Es findet nicht, ob ein Alternativtext stimmt, wo
  der Fokus nach einer Aktion steht oder ob ein Formular seine Fehler ansagt.
- **Die schwersten Fehler sitzen in Zuständen ohne eigene Adresse.** Ein
  Formular mit Fehlermeldungen, ein offener Dialog, ein laufender Vorgang.
  Konformitätsbedingung 3 verlangt ohnehin, dass **jede** Seite eines Prozesses
  konform ist — ein Routenscanner kommt nicht durch die Kasse.
- **Messen, nicht schätzen.** Abstände, Kontraste und Zielgrößen im Browser mit
  `getBoundingClientRect` und `getComputedStyle` ermitteln. Und wenn eine
  Prüfung „alles sauber" meldet: nachsehen, ob sie überhaupt etwas messen
  konnte.

## Ablauf

Reihenfolge einhalten. Nicht flächig ändern, bevor der Bericht vorliegt.

### 1. Umfang klären

Läuft ein Dev-Server, oder wird gegen eine öffentliche URL geprüft? Welche
Stufe wird angestrebt (voreingestellt AA)? Gibt es eine bestehende Erklärung
zur Barrierefreiheit — die enthält Zusagen, die dann zu halten sind.

```
node scripts/audit.mjs --routen-anzeigen
```

zeigt, welche Routen aus `app/` bzw. `pages/` abgeleitet werden und welche
dynamischen dabei ausgelassen sind.

### 2. Ausgangsstand messen

```
node scripts/audit.mjs --base http://localhost:3000 --json ausgang.json
node scripts/messen.mjs --base http://localhost:3000
```

`audit.mjs` fährt axe-core über die Routen bei 360 px und 1280 px und gruppiert
**nach Regel**, nicht nach Seite — eine falsche Farbvariable erzeugt sonst
Hunderte Zeilen, die alle dasselbe sagen.

`messen.mjs` deckt ab, was erst beim Rendern entsteht: 1.4.4, 1.4.10, 1.4.12,
2.4.7, 2.4.11, 2.5.8.

### 3. Zustände abfahren

`scripts/zustaende.vorlage.mjs` ins Projekt kopieren und die Schritte des
konkreten Ablaufs eintragen. An jeder Station axe laufen lassen **und prüfen,
wo der Fokus steht**. Das ist der Teil, den kein Scanner ersetzt.

### 4. Kontrast nachrechnen

```
node scripts/kontrast.mjs --tokens tokens.json
node scripts/kontrast.mjs --base http://localhost:3000 --unklar
```

Jeden Textton gegen die **dunkelste Fläche** messen, auf der er vorkommt.
Zahlen, die als Kommentar im Code stehen, nachrechnen — sie stimmen oft nicht.
Die von axe als *incomplete* gemeldeten Knoten sind keine Nebensache, sondern
die Stellen, an denen der Hintergrund nicht auflösbar war.

### 5. Von Hand

Tab durch die ganze Seite. Sprunglink betätigen, nicht ansehen. Alternativtexte
lesen. Wenn möglich einen Durchgang mit Screenreader (Orca, NVDA, VoiceOver).
Details in `references/pruefmethode.md`.

### 6. Berichten, bevor geändert wird

Nach Kriterium gruppiert, mit Nummer, Stufe und deutschem Titel:

```
1.4.3  AA  Kontrast (Minimum)      710 Knoten, alle Routen
           --color-subtle #6b7a92: 4,35:1 auf Weiß, 4,05:1 auf #f4f7fc
           → ein Tokenwert
4.1.3  AA  Statusmeldungen         exam-runner.tsx:127
           aria-live an einer Uhr, die sekündlich neu rendert
3.3.1  A   Fehlererkennung         registration-form.tsx:230
           "prüfen Sie die rot markierten Felder" — Farbe als einzige Angabe
→ 3 Kriterien, 712 Knoten. Welche soll ich angehen?
```

Zusammenfassen, was eine gemeinsame Ursache hat. „710 Verstöße" schreckt;
„ein Farbwert" ist die Wahrheit.

### 7. Beheben

Reparaturmuster in `references/befunde.md`. Grundsätze:

- Lieber das gemeinsame Token oder die gemeinsame Komponente ändern als jede
  Fundstelle.
- **Rang und Aussehen sind zwei Entscheidungen.** Eine Überschrift bekommt den
  richtigen Rang und behält ihre Größe.
- Nach jeder Layout- oder Stiländerung die Seite ansehen und nachmessen. Ein
  bestandener Lauf ist kein Beleg dafür, dass die Seite richtig aussieht.
- Bei erzeugtem HTML den Rang beim Einlesen korrigieren, nicht in der erzeugten
  Datei — die wird beim nächsten Lauf überschrieben.
- Wo möglich einen Test gegen den Rückfall (leere Überschriften, fehlende
  Labels).

### 8. Nachmessen und die Erklärung nachziehen

Dieselben Läufe wie in Schritt 2, gegen den Ausgangsstand gehalten. Dann
`references/konformitaet.md`: **jede messbare Zusage der Erklärung nachmessen.**
Die häufigste Überzusage ist „44 × 44 Pixel Zielfläche" — das ist AAA, AA
verlangt 24 × 24.

## Externe Prüfdienste

AudioEye, WAVE und Lighthouse sind ein zweites Augenpaar, kein Maßstab. Sie
prüfen eine Seite statt des Prozesses, ihre Zählungen sind untereinander nicht
vergleichbar, und sie haben sprachgebundene Heuristiken — nachgewiesen meldet
AudioEye „Primary Skip link is missing" für einen funktionierenden deutschen
Sprunglink, während dieselbe Technik mit englischem Text durchgeht.

Widerspricht ein externer Befund der eigenen Messung: nachstellen und der
Messung glauben. Deutschen Text ins Englische zu ändern, damit ein Zähler
zufrieden ist, ist eine Verschlechterung für die Menschen, für die die Seite
gemacht ist.

Bevor eine geschützte Umgebung für einen externen Scanner geöffnet wird: die
Serverkonfiguration sichern, die Sperre danach **sofort** wieder setzen und
gegen das Original diffen. Steht der Bericht hinter einem Formular mit
Kontaktdaten — vorher fragen, es sind fremde Daten.

## Grenzen

- Das hier ist keine Rechtsberatung. Bei Fristen, Geltungsbereich und Ausnahmen
  gehört eine Rechtsberatung dazu.
- Automatisierbar ist rund ein Drittel. Wer „WCAG-konform" schreiben will,
  braucht die Handprüfung und am besten eine externe Begutachtung.
- AAA nicht flächig anstreben; die WCAG rät selbst davon ab.

## Voraussetzungen der Skripte

- `puppeteer-core` liegt im Skill selbst; ein lokales Chrome muss da sein,
  Pfad notfalls über `CHROME_PATH`.
- `axe-core` als devDependency **im geprüften Projekt** — die Version, gegen
  die geprüft wird, gehört zum Projekt, sonst wandert das Ergebnis unbemerkt.

### Geschützte Umgebungen

Testumgebungen stehen fast immer hinter Basic Auth. Alle Skripte nehmen
Zugangsdaten:

```
WCAG_USER=… WCAG_PASSWORT=… node scripts/audit.mjs --base https://staging.example.at
```

Die Umgebungsvariante ist die bessere — ein Passwort in der Befehlszeile steht
danach in der Shell-Historie. `--user` und `--passwort` gehen auch.

`audit.mjs` prüft vorab, ob das Ziel mit Inhalt antwortet, und bricht bei
401/403 mit einem Hinweis ab. Das ist wichtiger, als es klingt: **ein Lauf
gegen eine Anmeldeaufforderung meldet „keine Verstöße"** — die 401-Seite des
Servers hat nämlich keine. Das ist das teuerste stille Fehlergebnis in dieser
Werkzeugkiste, und es sieht aus wie ein Erfolg.

## Stand der Erprobung

Ehrlich gehalten, damit niemand mehr Vertrauen investiert als verdient:

- `audit.mjs`, `messen.mjs`, `kontrast.mjs`: gegen ein reales Projekt gelaufen
  (11 Routen, zwei Breiten), lokal **und** gegen dessen öffentlich erreichbare
  Testumgebung — beide Läufe mit identischem Ergebnis. Dazu gegen eine
  absichtlich kaputte Seite, auf der 1.4.4, 1.4.10, 1.4.12, 2.4.7 und 2.5.8
  alle korrekt angeschlagen haben. Die Ersatztonsuche hat unabhängig denselben
  Farbwert gefunden, der zuvor von Hand gewählt worden war.
- **Basic Auth ist gegen eine echte Wand geprüft**, in allen drei Ausgängen:
  gültige Zugangsdaten laufen über alle Routen durch, falsche brechen mit
  Exit-Code 2 ab, gar keine ebenso. Als Gegenprobe lieferte dieselbe URL ohne
  Anmeldung 401 — „hat funktioniert" heißt hier also nicht „die Sperre war
  offen".

  Beide Fehlerzweige treten wirklich auf, und zwar unterschiedlich: **ohne**
  Zugangsdaten bricht Chrome schon die Navigation ab
  (`ERR_INVALID_AUTH_CREDENTIALS`), die Statusabfrage wird nie erreicht; **mit
  falschen** Daten kommt die 401-Antwort durch und der Statuszweig greift.
  `pruefeErreichbarkeit` fängt deshalb beides ab. Ohne den ersten Zweig stünde
  am Ende nur Chromes Rohmeldung, die niemandem sagt, dass ein Passwort fehlt.

- **Noch offen:** 2.4.11 hat nie ausgelöst — Code da, kein bestätigter Treffer,
  weil die Testseite den Fall „Fokus vollständig unter der Kopfleiste" nicht
  hergestellt hat.

## Referenzen

- `references/erfolgskriterien.md` — alle Kriterien: Nummer, Stufe, deutscher
  Titel, was verlangt ist, wie es geprüft wird.
- `references/pruefmethode.md` — der Ablauf, die Konformitätsbedingungen und
  was Werkzeuge nicht können.
- `references/befunde.md` — die zwölf wiederkehrenden Fehler mit
  Reparaturmustern zum Übernehmen.
- `references/farben.md` — eine Palette aufsetzen, die von vornherein trägt:
  60-30-10, die zwei Kontrastebenen bei Bedienelementen, Zustandsfarben,
  Farbsehschwäche.
- `references/konformitaet.md` — Konformitätsbedingungen, Rechtsrahmen DACH und
  die Erklärung zur Barrierefreiheit.
- `scripts/audit.mjs` · `scripts/messen.mjs` · `scripts/kontrast.mjs` ·
  `scripts/zustaende.vorlage.mjs`
