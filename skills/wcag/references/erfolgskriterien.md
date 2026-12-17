# Erfolgskriterien

Nummern, Stufen und Titel der WCAG 2.0 stammen aus der **autorisierten
deutschen Übersetzung** des W3C (Veröffentlichung 29.10.2009,
<https://www.w3.org/Translations/WCAG20-de/>). Der normative Text steht dort;
hier steht, was das Kriterium in der Praxis verlangt und wie man es prüft.

Die Titel der Kriterien aus WCAG **2.1 und 2.2** sind eigene Übersetzungen —
für diese Fassungen gibt es keine autorisierte deutsche Übersetzung. In einer
Konformitätserklärung deshalb die englischen Originaltitel danebenstellen.

Prüfart:
**A** = ein Regelwerk wie axe findet es zuverlässig ·
**H** = halbautomatisch, Werkzeug findet Kandidaten, entscheiden muss ein Mensch ·
**M** = nur von Hand oder durch Messen

---

## Prinzip 1: Wahrnehmbar

> Informationen und Bestandteile der Benutzerschnittstelle müssen den Benutzern
> so präsentiert werden, dass diese sie wahrnehmen können.

### Richtlinie 1.1 Textalternativen

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 1.1.1 | A | Nicht-Text-Inhalt | Jedes Bild, Icon, Diagramm, Steuerelement hat eine Textalternative gleichen Zwecks. Rein dekoratives wird für assistierende Technik **ausgeblendet** (`alt=""`, `aria-hidden`), nicht beschrieben. | H — axe findet fehlendes `alt`, nicht ein falsches. Jeden Alternativtext lesen: „Grafik", „Bild1.png", der Dateiname oder eine Wiederholung der Bildunterschrift sind Fehler, die kein Werkzeug meldet. |

### Richtlinie 1.2 Zeitbasierte Medien

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 1.2.1 | A | Reine Audio- und Videoinhalte (aufgezeichnet) | Alternative für reines Audio (Transkript) bzw. reines Video (Transkript oder Tonspur). | M |
| 1.2.2 | A | Untertitel (aufgezeichnet) | Untertitel für alle aufgezeichneten Videos mit Ton. | M |
| 1.2.3 | A | Audiodeskription oder Medienalternative (aufgezeichnet) | Beschreibung des Bildinhalts oder Volltextalternative. | M |
| 1.2.4 | AA | Untertitel (Live) | Untertitel auch für Live-Übertragungen. | M |
| 1.2.5 | AA | Audiodeskription (aufgezeichnet) | Audiodeskription, nicht nur Transkript. | M |
| 1.2.6 | AAA | Gebärdensprache (aufgezeichnet) | | M |
| 1.2.7 | AAA | Erweiterte Audiodeskription (aufgezeichnet) | | M |
| 1.2.8 | AAA | Medienalternative (aufgezeichnet) | | M |
| 1.2.9 | AAA | Reiner Audioinhalt (Live) | | M |

Ohne Video auf der Seite fällt 1.2 weg — das dann in der Erklärung
festhalten, statt es unerwähnt zu lassen.

### Richtlinie 1.3 Anpassbar

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 1.3.1 | A | Info und Beziehungen | Was optisch Struktur ist, muss im Markup Struktur sein: Überschriften als `h1`–`h6` in lückenloser Rangfolge, Listen als Listen, Tabellen mit `th`/`scope`, Formularfelder mit `label`, Gruppen als `fieldset`/`legend`. Jeder Inhalt liegt in einem Landmark. | H — axe findet fehlende Labels, doppelte IDs, Rangsprünge. Ob eine fettgesetzte Zeile eigentlich eine Überschrift ist, entscheidet nur der Blick. |
| 1.3.2 | A | Bedeutungstragende Reihenfolge | Die DOM-Reihenfolge trägt denselben Sinn wie die optische. Vorsicht bei `order`, `row-reverse`, `position:absolute`. | M — Stylesheet abschalten und lesen. |
| 1.3.3 | A | Sensorische Eigenschaften | Keine Anweisung, die allein auf Form, Größe, Ort oder Ton verweist („der Knopf rechts", „das runde Symbol"). | M — Texte lesen. |
| 1.3.4 | AA (2.1) | Ausrichtung (*Orientation*) | Inhalt lässt sich in Hoch- **und** Querformat benutzen, sofern die Ausrichtung nicht wesentlich ist. | M |
| 1.3.5 | AA (2.1) | Eingabezweck bestimmen (*Identify Input Purpose*) | Felder, die Daten über die benutzende Person erfragen, tragen ein passendes `autocomplete`. | A |
| 1.3.6 | AAA (2.1) | Zweck bestimmen (*Identify Purpose*) | | M |

### Richtlinie 1.4 Unterscheidbar

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 1.4.1 | A | Benutzung von Farbe | Farbe ist nie der einzige Träger einer Information. Betrifft auch Sätze wie „prüfen Sie die rot markierten Felder" — das ist eine Anweisung, die nur mit Farbsehen ausführbar ist. | M |
| 1.4.2 | A | Audio-Steuerelement | Ton, der länger als 3 s automatisch spielt, ist abschaltbar. | M |
| 1.4.3 | AA | Kontrast (Minimum) | 4,5:1 für Text, 3:1 für großen Text (ab 18 pt bzw. 14 pt fett). | A/H — `kontrast.mjs`. Immer gegen die **tatsächliche** Fläche messen, nicht gegen Weiß. |
| 1.4.4 | AA | Textgröße ändern | 200 % Vergrößerung ohne Verlust von Inhalt oder Funktion. | M — `messen.mjs` |
| 1.4.5 | AA | Bilder eines Textes | Text ist Text, kein Bild — außer bei Logos. | H |
| 1.4.6 | AAA | Kontrast (erhöht) | 7:1 bzw. 4,5:1 für großen Text. | A/H |
| 1.4.7 | AAA | Leiser oder kein Hintergrund-Audioinhalt | | M |
| 1.4.8 | AAA | Visuelle Präsentation | Zeilenlänge ≤ 80 Zeichen, Zeilenabstand ≥ 1,5, kein Blocksatz, Farben wählbar. | M |
| 1.4.9 | AAA | Bilder eines Textes (keine Ausnahme) | | H |
| 1.4.10 | AA (2.1) | Reflow | Bei 320 px Breite kein Scrollen in zwei Richtungen. | M — `messen.mjs` |
| 1.4.11 | AA (2.1) | Nicht-Text-Kontrast | 3:1 für die Ränder von Bedienelementen und für bedeutungstragende Grafik. Der Rand eines Eingabefeldes ist das, was es als Feld ausweist. | H |
| 1.4.12 | AA (2.1) | Textabstand | Erzwungene Abstände (Zeilenhöhe 1,5; Absatz 2em; Buchstaben 0,12em; Wörter 0,16em) schneiden nichts ab. | M — `messen.mjs` |
| 1.4.13 | AA (2.1) | Inhalt bei Hover oder Fokus | Eingeblendetes ist wegdrückbar (Escape), mit dem Zeiger erreichbar und bleibt stehen. | M |

---

## Prinzip 2: Bedienbar

> Bestandteile der Benutzerschnittstelle und Navigation müssen bedienbar sein.

### Richtlinie 2.1 Per Tastatur zugänglich

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 2.1.1 | A | Tastatur | Jede Funktion ist per Tastatur erreichbar. `div` mit `onClick` ist der Standardfehler. | H — axe findet Rollen ohne Tastaturbindung; den Rest findet nur die Tab-Taste. |
| 2.1.2 | A | Keine Tastaturfalle | Aus jedem Bereich führt die Tastatur wieder heraus. Dialoge, Editoren, Videoplayer. | M |
| 2.1.3 | AAA | Tastatur (keine Ausnahme) | | M |
| 2.1.4 | A (2.1) | Tastenkurzbefehle mit einzelnen Zeichen | Einzeltasten-Kürzel abschaltbar oder auf Fokus beschränkt. | M |

### Richtlinie 2.2 Ausreichend Zeit

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 2.2.1 | A | Zeiteinteilung anpassbar | Zeitlimits abschaltbar, verlängerbar oder verstellbar. **Ausnahme:** wenn das Limit wesentlich ist — eine Prüfung mit Zeitvorgabe darf ein Limit haben. Dann gehört ein Nachteilsausgleich in die Prüfungsordnung. | M |
| 2.2.2 | A | Pausieren, beenden, ausblenden | Bewegtes oder automatisch Aktualisiertes über 5 s ist anhaltbar. | M |
| 2.2.3 | AAA | Keine Zeiteinteilung | | M |
| 2.2.4 | AAA | Unterbrechungen | | M |
| 2.2.5 | AAA | Erneute Authentifizierung | | M |

### Richtlinie 2.3 Anfälle

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 2.3.1 | A | Grenzwert von dreimaligem Blitzen oder weniger | | M |
| 2.3.2 | AAA | Drei Blitze | | M |

### Richtlinie 2.4 Navigierbar

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 2.4.1 | A | Blöcke umgehen | Ein Sprunglink zum Hauptinhalt oder eine Landmark-Struktur, die dasselbe leistet. Der Sprunglink muss **funktionieren**: Ziel mit `tabindex="-1"`, sonst bleibt der Fokus in Engines ohne „sequential focus navigation starting point" stehen. | M — betätigen, nicht ansehen. |
| 2.4.2 | A | Seite mit Titel versehen | Jede Seite hat einen eigenen, beschreibenden `title`. | A |
| 2.4.3 | A | Fokus-Reihenfolge | Die Tab-Reihenfolge trägt Sinn. Nach jeder Aktion, die Inhalt austauscht, muss der Fokus irgendwo Sinnvollem stehen — nicht auf `body`. | M — `zustaende.mjs` |
| 2.4.4 | A | Linkzweck (im Kontext) | Aus Linktext plus Umgebung geht das Ziel hervor. Zehnmal „mehr" ist ein Verstoß. | H |
| 2.4.5 | AA | Verschiedene Methoden | Mehr als ein Weg zu einer Seite (Navigation, Suche, Sitemap). Ausnahme: Schritte eines Prozesses. | M |
| 2.4.6 | AA | Überschriften und Beschriftungen (Labels) | Sie beschreiben Thema oder Zweck. | H |
| 2.4.7 | AA | Fokus sichtbar | Jedes fokussierte Bedienelement ist erkennbar. `outline: none` ohne Ersatz ist der Standardfehler. | H — `messen.mjs` |
| 2.4.8 | AAA | Position | | M |
| 2.4.9 | AAA | Linkzweck (reiner Link) | | H |
| 2.4.10 | AAA | Abschnittsüberschriften | | M |
| 2.4.11 | AA (2.2) | Fokus nicht verdeckt (Minimum) | Das fokussierte Element ist nicht **vollständig** von klebenden Leisten verdeckt. | M — `messen.mjs`; Gegenmittel ist `scroll-margin-top` auf allem Fokussierbaren. |
| 2.4.13 | AAA (2.2) | Fokus-Erscheinungsbild | | M |

### Richtlinie 2.5 Eingabemodalitäten *(neu in 2.1)*

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 2.5.1 | A | Zeigergesten | Mehrpunkt- oder Pfadgesten haben eine Einzeltipp-Alternative. | M |
| 2.5.2 | A | Zeiger-Abbruch | Die Aktion löst beim Loslassen aus, nicht beim Drücken, und ist abbrechbar. | M |
| 2.5.3 | A | Beschriftung (Label) im Namen | Der zugängliche Name **enthält** den sichtbaren Text. Ein `aria-label`, das den sichtbaren Text ersetzt statt ihn aufzunehmen, bricht die Sprachsteuerung: gesagt wird, was zu sehen ist. | H |
| 2.5.4 | A | Bewegungsaktivierung | Was durch Schütteln/Neigen ausgelöst wird, geht auch anders und ist abschaltbar. | M |
| 2.5.7 | AA (2.2) | Ziehbewegungen | Alles, was gezogen wird, geht auch mit einem einzelnen Zeiger ohne Ziehen. | M |
| 2.5.8 | AA (2.2) | Zielgröße (Minimum) | 24 × 24 CSS-Pixel, mit Ausnahmen (Abstand, Fließtextlink, Vorgabe des Browsers). **44 × 44 ist AAA (2.5.5), nicht AA** — eine häufige Überzusage in Erklärungen. | H — `messen.mjs` |

---

## Prinzip 3: Verständlich

> Informationen und Bedienung der Benutzerschnittstelle müssen verständlich sein.

### Richtlinie 3.1 Lesbar

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 3.1.1 | A | Sprache der Seite | `<html lang="de">`, für Österreich `de-AT`. | A |
| 3.1.2 | AA | Sprache von Teilen | Fremdsprachige Passagen mit `lang` ausgezeichnet. | H |
| 3.1.3 | AAA | Ungewöhnliche Wörter | | M |
| 3.1.4 | AAA | Abkürzungen | | M |
| 3.1.5 | AAA | Leseniveau | | M |
| 3.1.6 | AAA | Aussprache | | M |

### Richtlinie 3.2 Vorhersehbar

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 3.2.1 | A | Bei Fokus | Fokus allein ändert den Kontext nicht. | M |
| 3.2.2 | A | Bei Eingabe | Eine Eingabe allein schickt kein Formular ab und springt nicht weg. | M |
| 3.2.3 | AA | Konsistente Navigation | Wiederkehrende Navigation steht überall in gleicher Reihenfolge. | M |
| 3.2.4 | AA | Konsistente Erkennung | Gleiche Funktion, gleiche Benennung. | M |
| 3.2.5 | AAA | Änderung auf Anfrage | | M |
| 3.2.6 | A (2.2) | Konsistente Hilfe | Hilfe/Kontakt steht auf jeder Seite an derselben Stelle. | M |

### Richtlinie 3.3 Hilfestellung bei der Eingabe

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 3.3.1 | A | Fehlererkennung | Fehlerhafte Felder werden **in Text** benannt, nicht nur markiert. | H — der Test ist, das Formular leer abzuschicken. |
| 3.3.2 | A | Beschriftungen (Labels) oder Anweisungen | Jedes Feld hat ein Label; Pflichtfelder und Formate sind angesagt. Ein Platzhalter ist kein Label. | H |
| 3.3.3 | AA | Fehlerempfehlung | Die Meldung sagt, was zu tun ist, nicht nur, dass etwas falsch ist. | M |
| 3.3.4 | AA | Fehlervermeidung (rechtliche, finanzielle, Daten) | Bei Bestellungen, Verträgen und Löschungen: rückgängig machbar, geprüft oder bestätigt. | M |
| 3.3.5 | AAA | Hilfe | | M |
| 3.3.6 | AAA | Fehlervermeidung (alle) | | M |
| 3.3.7 | A (2.2) | Redundante Eingabe | Bereits Eingegebenes wird im selben Vorgang nicht noch einmal verlangt. | M |
| 3.3.8 | AA (2.2) | Barrierefreie Authentifizierung (Minimum) | Kein Rätsel als Anmeldehürde; Einfügen aus der Zwischenablage bleibt möglich. | M |

---

## Prinzip 4: Robust

> Inhalte müssen robust genug sein, damit sie zuverlässig von einer großen
> Auswahl an Benutzeragenten einschließlich assistierender Techniken
> interpretiert werden können.

| Nr | Stufe | Titel | Verlangt | Prüfung |
|---|---|---|---|---|
| 4.1.1 | A | Syntaxanalyse | Vollständige Tags, eindeutige IDs, korrekte Verschachtelung. **In WCAG 2.2 zurückgezogen** (von Browsern überholt); in 2.0/2.1-Erklärungen bleibt es. | A |
| 4.1.2 | A | Name, Rolle, Wert | Jedes Bedienelement hat Name, Rolle und Zustand. Bei Eigenbauten aus `div` ist das Handarbeit. | A/H |
| 4.1.3 | AA (2.1) | Statusmeldungen | Was sich ohne Fokuswechsel ändert, wird angesagt — `role="status"`, `role="alert"`, `aria-live`. **Gegenrichtung mitprüfen:** ein `aria-live` an etwas, das im Sekundentakt neu rendert (eine laufende Uhr), macht die Seite unbenutzbar. Nur an sinnvollen Schwellen ansagen. | M |

---

## Zählung

WCAG 2.0: 61 Erfolgskriterien — 25 × A, 13 × AA, 23 × AAA.
Für **AA-Konformität** sind A **und** AA zu erfüllen: 38 Kriterien in 2.0,
mit den Ergänzungen aus 2.1 und 2.2 rund 55.

EN 301 549 und das österreichische Web-Zugänglichkeits-Gesetz bzw. das
Barrierefreiheitsstärkungsgesetz (Deutschland: BFSG) verweisen auf
**WCAG 2.1 Stufe AA**. Prüfe gegen 2.1 AA als Grundlinie und nimm die
2.2-Ergänzungen mit — sie sind billig und kommen ohnehin.
