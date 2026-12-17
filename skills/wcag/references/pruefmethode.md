# Prüfmethode

## Was Werkzeuge abdecken

Ein Regelwerk wie axe-core prüft rund ein Drittel der Erfolgskriterien
verlässlich. Es findet fehlende Labels, fehlende Alternativtexte, doppelte IDs,
Rangsprünge bei Überschriften, Inhalte außerhalb von Landmarks und den
Großteil der Kontrastfehler. Es findet **nicht**, ob der Alternativtext etwas
Richtiges sagt, ob die Tab-Reihenfolge Sinn ergibt, ob der Fokus nach einer
Aktion irgendwo steht, ob eine Zeitvorgabe zumutbar ist oder ob das Formular
seine Fehler ansagt.

Ein grüner Lauf ist deshalb kein Ergebnis, sondern der Anfang. Er sagt: die
Klasse von Fehlern, die eine Maschine sehen kann, ist weg.

## Die drei Konformitätsbedingungen, die den Prüfumfang bestimmen

Aus dem Abschnitt „Konformitätsbedingungen" der WCAG:

1. **Ganze Seiten.** Konformität gilt für eine ganze Seite. Ein ausgenommener
   Teil macht die Seite nicht konform. Also nichts wegdefinieren.
2. **Vollständiger Prozess.** Gehört eine Seite zu einer Abfolge (bestellen,
   bezahlen, prüfen, Beleg), müssen **alle** Seiten der Abfolge konform sein.
   Das ist der Grund, warum ein Routenscanner allein nicht reicht: er kommt
   nicht durch die Kasse.
3. **Ausschließliche Benutzung von Techniken auf eine die Barrierefreiheit
   unterstützende Art.** Was nicht mit assistierender Technik funktioniert,
   darf nicht das sein, worauf man sich für die Erfüllung eines Kriteriums
   verlässt.

## Der Ablauf

### 1. Routen und Zustände trennen

`audit.mjs --routen-anzeigen` leitet die statischen Routen aus `app/` bzw.
`pages/` ab und listet daneben die dynamischen, die es **nicht** prüft.
Dynamische Routen brauchen gültige Parameter; die kennt nur, wer die Anwendung
bedient. Sie gehören in den Zustandslauf.

### 2. Automatenlauf über die Routen

```
node audit.mjs --base http://localhost:3000 --json ausgang.json
```

Zwei Breiten (360 und 1280) sind das Minimum: Layouts blenden Elemente je nach
Breite aus, und ausgeblendete Elemente werden nicht geprüft. Was auf dem
Desktop in einer Tabelle steht und auf dem Handy in Karten, sind zwei
verschiedene Bäume.

Die Ausgabe ist nach **Regel** gruppiert, nicht nach Seite. Das ist wichtig:
eine einzige falsche Farbvariable erzeugt Hunderte Knoten auf jeder Route. Nach
Seite gelesen sieht das nach einem hoffnungslosen Fall aus; nach Regel gelesen
ist es eine Zeile CSS.

### 3. Zustände abfahren

`zustaende.vorlage.mjs` ins Projekt kopieren und die Schritte eintragen. Was
mindestens hineingehört:

- ein Formular **nachdem** es Fehler zurückgemeldet hat
- jedes Overlay: Menü, Dialog, Aufklapper, Datumswähler
- der ganze Kaufprozess bis zum Beleg
- alles hinter Anmeldung, Kauf oder Freischaltung
- jeder Zustand einer Anwendung, die Inhalt an Ort und Stelle austauscht

An jeder Station zusätzlich prüfen, **wo der Fokus steht**. Das ist der Fehler,
den kein Regelwerk meldet und der in der Praxis am meisten kostet.

### 4. Messen statt schätzen

```
node messen.mjs --base http://localhost:3000
```

Deckt 1.4.4, 1.4.10, 1.4.12, 2.4.7, 2.4.11 und 2.5.8 ab. Alles über
`getBoundingClientRect` und `getComputedStyle`.

Nie am Screenshot schätzen. Kantenglättung führt in die Irre, und ein
Screenshot zeigt keine Fokusringe — die entstehen erst, wenn ein Element den
Fokus hat.

**Wenn eine Prüfung „alles sauber" meldet, prüfen, ob sie überhaupt etwas
messen konnte.** Ein Überlauftest an einem Element ohne Polsterung meldet
zuverlässig „kein Überlauf", gerade weil nichts da ist, was überlaufen könnte.

### 5. Kontrast gegen die echte Fläche

```
node kontrast.mjs --tokens tokens.json           # Matrix
node kontrast.mjs --base http://localhost:3000 --unklar
```

Der häufigste Kontrastfehler entsteht nicht durch einen schlecht gewählten Ton,
sondern durch eine **einmal gemessene und nie wieder geprüfte Zahl**: Der Wert
wird gegen Weiß gemessen, hält dort knapp, und wandert dann auf ein getöntes
Band, eine Hinweisfläche oder eine Karte, wo er durchfällt. Der Kommentar im
Code nennt weiter die Zahl von Weiß.

Deshalb: jeden Textton gegen die **dunkelste Fläche** messen, auf der er
tatsächlich vorkommt. Und wenn im Code eine Zahl steht, nachrechnen — sie
stimmt öfter nicht, als man denkt.

Die von axe als *incomplete* gemeldeten Knoten sind kein Rauschen. Sie sind die
Stellen, an denen axe den Hintergrund nicht auflösen konnte (Verlauf, Bild,
Halbtransparenz). `--unklar` läuft an der Elternkette hoch bis zur ersten
wirklich deckenden Fläche und rechnet nach.

### 6. Von Hand

Was keine Maschine ersetzt:

- **Tab durch die ganze Seite.** Kommt man überall hin, kommt man überall
  wieder heraus, ist immer sichtbar, wo man ist, ergibt die Reihenfolge Sinn?
- **Sprunglink betätigen**, nicht ansehen. Danach ein weiteres Tab: landet es
  im Inhalt oder wieder im Kopf?
- **Alternativtexte lesen.** Sagt der Text, was das Bild sagt?
- **Screenreader.** Unter Linux Orca, Windows NVDA, macOS VoiceOver. Ein
  Durchgang durch den Hauptprozess findet mehr als jeder weitere Werkzeuglauf.
- **Zoom auf 400 %** und Text-Only-Zoom.

## Externe Prüfdienste

Online-Checker (AudioEye, WAVE, Lighthouse) sind ein zweites Augenpaar mit
anderen Regeln, kein Maßstab. Konkret:

- Sie prüfen **eine** Seite, nicht den Prozess.
- Ihre Zählung ist nicht vergleichbar. `gov.uk` bekommt bei AudioEye neun
  Befunde, `bmas.de` 29 — beide sind gesetzlich zur Barrierefreiheit
  verpflichtet.
- Sie haben **sprachgebundene Heuristiken**. Nachgewiesen: AudioEye meldet
  „Primary Skip link is missing" für einen funktionierenden deutschen
  Sprunglink. Kontrolle: `gov.uk` benutzt dieselbe Technik — schlichtes
  `<a href="#…">`, per CSS bis zum Fokus versteckt — und bekommt keinen
  Befund. Der Unterschied war der englische Linktext.
- Sie kommen nicht hinter Basic Auth. Für eine geschützte Testumgebung muss
  die Sperre kurz herausgenommen und **danach sofort wieder gesetzt** werden.
  Die Konfigurationsdatei vorher sichern und hinterher gegen das Original
  diffen.
- Der Bericht steht oft hinter einem Formular mit Kontaktdaten. Das ist eine
  Entscheidung der Person, der die Daten gehören — vorher fragen.

Wenn ein externer Befund der eigenen Messung widerspricht: nachstellen. Ein
Sprunglink, den man mit der Tastatur betätigt und dessen Ziel danach den Fokus
hat, funktioniert — unabhängig davon, was ein Zähler sagt. Einen deutschen
Linktext ins Englische zu ändern, damit ein Werkzeug zufrieden ist, ist eine
Verschlechterung für die Menschen, für die die Seite gemacht ist.
