# Konformität und Erklärung zur Barrierefreiheit

## Die fünf Konformitätsbedingungen der WCAG

Damit eine Seite konform ist, müssen **alle fünf** erfüllt sein:

1. **Konformitätsstufe.** Eine Stufe vollständig — A, AA oder AAA. AA heißt: A
   und AA. Für ganze Websites wird AAA ausdrücklich **nicht** empfohlen, weil
   manche Inhalte AAA-Kriterien nicht erfüllen können.
2. **Ganze Seiten.** Kein Teil darf ausgenommen werden.
3. **Vollständiger Prozess.** Gehört eine Seite zu einer Abfolge, müssen alle
   Seiten der Abfolge auf der Stufe konform sein.
4. **Ausschließliche Benutzung von Techniken auf eine die Barrierefreiheit
   unterstützende Art.**
5. **Keine Beeinträchtigung.** Was die Kriterien nicht erfüllt, darf die
   Benutzung der übrigen Seite nicht behindern.

Bedingung 2 und 3 sind der Grund, warum der Zustandslauf kein Extra ist.

## Rechtlicher Rahmen (DACH)

| | |
|---|---|
| Technische Norm | **EN 301 549**, verweist auf **WCAG 2.1 Stufe AA** |
| Österreich, öffentlich | Web-Zugänglichkeits-Gesetz (WZG) |
| Österreich, privat | Barrierefreiheitsgesetz (BaFG), gilt seit 28.06.2025 |
| Deutschland, öffentlich | BITV 2.0 |
| Deutschland, privat | Barrierefreiheitsstärkungsgesetz (BFSG), seit 28.06.2025 |
| Schlichtung AT | Sozialministeriumservice, Verfahren kostenlos |

Prüfe deshalb gegen **WCAG 2.1 AA**, nicht 2.0. Die deutsche autorisierte
Übersetzung gibt es nur für 2.0 — für die zwölf zusätzlichen Kriterien aus 2.1
und 2.2 den englischen Titel danebenstellen.

Rechtsauskunft ist das hier nicht. Bei Fristen, Geltungsbereich und Ausnahmen
(Kleinstunternehmen, unverhältnismäßige Belastung) gehört eine Rechtsberatung
dazu.

## Die Erklärung zur Barrierefreiheit

Ein eigenes Dokument, von jeder Seite aus verlinkt. Es gehört hinein:

1. **Angestrebter Standard** — Fassung und Stufe, ausgeschrieben („WCAG 2.1,
   Konformitätsstufe AA").
2. **Stand der Umsetzung** — konform, teilweise konform oder nicht konform, mit
   **Datum**.
3. **Nicht barrierefreie Inhalte**, benannt, mit Begründung und, wenn möglich,
   Frist.
4. **Verfahren der Bewertung** — Selbstbewertung oder externe Prüfung, und
   womit geprüft wurde.
5. **Rückmeldung** — Kontakt für Barrieremeldungen, mit Reaktionsfrist.
6. **Durchsetzungsverfahren** — die zuständige Schlichtungsstelle.

### Die Regel für diesen Text

**Jede messbare Zusage wird vorher gemessen.** Eine Erklärung ist die Stelle,
an der eine ungeprüfte Behauptung zur Rechtsaussage wird.

Die Fehler, die dabei regelmäßig passieren:

| Behauptung | Warum sie meist falsch ist |
|---|---|
| „Zielfläche von mindestens 44 × 44 Pixel" | 44 × 44 ist **AAA** (2.5.5). AA verlangt 24 × 24 (2.5.8). Fast keine Seite hält 44 durchgehend — Kopfleisten-Knöpfe, Untermenü-Schalter und Fußzeilenlinks liegen darunter. |
| „Kontrast von mindestens 4,5:1" | Stimmt selten für Nebentext, Platzhalter und Fußzeile, und noch seltener auf getönten Flächen. |
| „vollständig über die Tastatur bedienbar" | Erst nach einem echten Tab-Durchgang durch alle Zustände behaupten. |
| „Vergrößerung bis 200 %" | Nachmessen (`messen.mjs`), nicht annehmen. |
| „WCAG 2.2 AA" | Dann auch gegen 2.2 prüfen — die sechs zusätzlichen A/AA-Kriterien inbegriffen. |

Wenn eine Zusage nicht hält, gibt es zwei ehrliche Wege: die Seite auf die
Zusage bringen, oder die Zusage auf die Seite. Welcher richtig ist, hängt vom
Aufwand ab — aber die Erklärung stehen zu lassen, während sie nicht stimmt,
ist keiner von beiden.

Beim Bearbeiten einer bestehenden Erklärung: es ist ein Rechtsdokument. Ändere,
was nachweislich falsch ist, sag genau, was du geändert hast, und lass es
gegenlesen.

### Was hineingehört, wenn nachgebessert wurde

Ein Absatz, der benennt, was behoben wurde, macht die Erklärung überprüfbar und
datiert den Stand:

> Bei dieser Bewertung behoben: zu geringe Kontraste in Nebentexten und
> Platzhaltern; Inhalte außerhalb der Landmarks; übersprungene
> Überschriftenebenen; eine Zeitanzeige, die sich im Sekundentakt selbst
> vorlas; Formularfehler, die nur farblich markiert statt benannt waren.

### Nachteilsausgleich

Wo eine Anwendung ein **wesentliches** Zeitlimit hat (2.2.1 lässt das zu, etwa
bei einer Prüfung), gehört der Ausgleich geregelt und in der Erklärung genannt:
wer ihn beantragen kann, wie, bis wann, und um welchen Faktor verlängert wird.
Ohne diese Regelung ist die Ausnahme von 2.2.1 nicht gedeckt.
