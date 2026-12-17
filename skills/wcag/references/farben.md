# Farben wählen

Wie man eine Palette aufsetzt, die von vornherein trägt — statt hinterher
Töne nachzudunkeln, weil ein Prüfwerkzeug meckert.

Grundlage ist der Artikel „Wie du barrierefreie Farben wählst" von Tobias
Roppelt, Gehirngerecht Digital, 22.10.2025
(<https://gehirngerecht.digital/wie-du-barrierefreie-farben-waehlst/>).
Alle Zahlenangaben hier sind **nachgerechnet**; wo meine Messung von der
Quelle abweicht oder eine Einschränkung nötig macht, steht das dabei.

---

## Der eine Satz, auf den es ankommt

**Keine Farbe ist für sich barrierefrei.** Farben sind erst im Paar
beurteilbar. Dasselbe Gelb ist auf Weiß unbrauchbar und auf Schwarz
hervorragend:

| Gelbton | auf Weiß | auf Schwarz |
|---|---|---|
| `#ffff00` | 1,07 | 19,6 |
| `#ffcc00` | 1,51 | 13,9 |
| `#fde725` | 1,26 | 16,6 |

Daraus folgt für die Arbeit: **die Basisfarbe zuerst festlegen.** Sie
entscheidet, welche Sekundär- und Akzentfarben überhaupt noch in Frage kommen.
Wer die Markenfarbe zuerst wählt und den Hintergrund später, hat die
Reihenfolge umgedreht und wird nachbessern müssen.

## 60-30-10

Eine Faustregel für den Aufbau, keine WCAG-Vorgabe:

- **60 %** Basisfarbe — meist Weiß, Grau oder Schwarz
- **30 %** Sekundärfarbe — für Nicht-Designer der einfachste Griff: **die
  Textfarbe**. In einem ordentlichen Layout deckt Text ohnehin 20–30 % ab.
- **10 %** Akzentfarbe — Call-to-Action und Marke, sparsam und bedeutungstragend

## Farben, die auf Weiß Ärger machen

Gelb, Orange, Hellblau, Hellgrün, Türkis, alle Pastelltöne. Auf dunklem Grund
dreht sich das um.

Die Zahlen der Quelle („Orange auf Schwarz 5,8:1", „Hellblau auf Schwarz
8,5:1") gelten je für **einen bestimmten** Ton. Nachgerechnet liegt Orange
zwischen 7,3 (`#e67e00`) und 10,6 (`#ffa500`), Hellblau zwischen 8,9
(`#7fa8ff`) und 13,7 (`#add8e6`). Also: die Richtung stimmt, die Zahl gilt
nur für den Ton, den man tatsächlich nimmt. Immer den eigenen messen.

```
node kontrast.mjs --paar "#ffcc00,#000000"
```

## Reines Weiß ermüdet — aber es kostet etwas

Weiß hat viel Strahlkraft und strengt bei langen Texten an. Die Empfehlung der
Quelle, dem Hintergrund einen grauen Ton zu geben (etwa `#E9E9E9`), ist gut —
**mit einem Vorbehalt, den die Quelle nicht nennt:**

| Textton | auf `#ffffff` | auf `#e9e9e9` |
|---|---|---|
| `#12203a` | 16,24 | 13,37 |
| `#3b4a63` | 8,95 | 7,37 |
| `#5e6b80` | **5,40** | **4,45 ×** |

Ein weicherer Hintergrund zieht **jedes** Verhältnis nach unten. Ein leiser Ton,
der auf Weiß knapp bestand, fällt auf dem grauen Grund durch. Wer den
Hintergrund abdunkelt, muss die ganze Palette neu messen — nicht nur den
Fließtext.

## Die zwei Ebenen, die man vergisst

Bei jedem Bedienelement sind es **zwei** Kontraste, und beide müssen stimmen:

1. **Text auf dem Bedienelement** — 4,5:1 (1.4.3)
2. **Bedienelement gegen den Seitenhintergrund** — 3:1 (1.4.11)

Ein blauer Knopf mit weißer Schrift auf weißer Seite kann Ebene 1 mühelos
bestehen und an Ebene 2 scheitern: der Knopf ist dann als Fläche kaum vom
Hintergrund zu trennen.

**Der Rettungsgriff für eine zu helle Markenfarbe:** einen dunklen Rahmen
setzen. Die Fläche darf hell bleiben, wenn ihre Kante die 3:1 trägt — die
Kante ist das, was den Knopf als Knopf ausweist. So behält man sein Sonnengelb,
ohne die Bedienbarkeit zu verlieren.

## Große Schrift: die Ausnahme lieber nicht nutzen

WCAG erlaubt 3:1 für großen Text (ab 18 pt bzw. 14 pt fett). Der Rat der Quelle
ist praktisch: **einfach immer 4,5:1 anstreben.** Zwei Schwellen im
Designsystem zu führen macht es unnötig kompliziert, und jede
Schriftgrößen-Änderung im Nachhinein wird zur Kontrastfrage.

Ausnahme, wo es sich lohnt: der eine große Anzeigetext, bei dem 4,5 die
gewünschte Farbe unmöglich macht.

## Zustandsfarben: Rot und Grün allein reichen nie

Warnung, Erfolg, Fehler werden meist orange, grün und rot gezeigt. Zwei
Probleme:

- **1.4.1 verlangt ausdrücklich**, dass Fehler nicht allein über Farbe
  mitgeteilt werden — es braucht Text.
- **Rund 10 % der Männer** haben eine Rot-Grün-Schwäche und können die beiden
  Zustände nicht auseinanderhalten.

Also: Text und/oder ein Sinnbild dazu, und beide Farben gegen Hintergrund
**und** gegen das Bedienelement messen. Der Klassiker, der daran scheitert:
„Bitte prüfen Sie die rot markierten Felder."

## Farbsehschwäche und Datenvisualisierung: Viridis, mit Einschränkung

Für Diagramme, in denen sich Kategorien nur farblich unterscheiden lassen, wird
die Viridis-Palette empfohlen — `#fde725`, `#5ec962`, `#21918c`, `#3b528b`,
`#440154`. Sie ist so gebaut, dass die Helligkeit gleichmäßig ansteigt, was sie
bei jeder Art von Farbsehschwäche brauchbar macht.

**Nachgemessen, und hier weiche ich von der Quelle ab:**

| Farbe | auf Weiß | auf Schwarz |
|---|---|---|
| `#fde725` | 1,26 | 16,63 |
| `#5ec962` | 2,10 | 10,01 |
| `#21918c` | 3,82 | 5,49 |
| `#3b528b` | 7,59 | 2,77 |
| `#440154` | 15,24 | 1,38 |

Und die Nachbarn untereinander: 1,66 · 1,82 · 1,99 · 2,01.

Daraus folgt zweierlei, das man wissen muss, bevor man sie einsetzt:

- **Viridis ist eine Palette für Flächen, nicht für Text.** Nur zwei der fünf
  Töne tragen Text auf Weiß. Beschriftungen brauchen eine eigene Farbe.
- **Benachbarte Stufen sind mit rund 2:1 nicht sicher unterscheidbar.** Die
  Palette hilft bei einem Verlauf; für unterscheidbare *Kategorien* braucht es
  entweder weit auseinanderliegende Stufen oder ein zweites Merkmal — Muster,
  Form, Beschriftung direkt an der Reihe. Das ist ohnehin, was 1.4.1 verlangt.

## Logo

Die WCAG fordert **keinen** Mindestkontrast für ein Logo (1.4.3 nimmt Logotypen
aus). Es einzuhalten ist trotzdem ein Zeichen dafür, dass die Marke es ernst
meint.

## Dokumentieren

Je mehr Farben ein System hat, desto schneller entstehen Kombinationen, die
niemand geprüft hat. Deshalb die zulässigen Paare festhalten, nicht nur die
Farben. `kontrast.mjs --tokens` erzeugt genau diese Matrix:

```
node kontrast.mjs --tokens tokens.json                 # Text, 4,5
node kontrast.mjs --tokens tokens.json --schwelle 3    # Bedienelement-Kanten
```

Und die Zahl in den Kommentar schreiben — mit der Fläche, gegen die gemessen
wurde. Eine Zahl ohne ihren Hintergrund ist die häufigste Ursache für einen
Kontrastfehler, der jahrelang niemandem auffällt (siehe `befunde.md`, Punkt 1).
