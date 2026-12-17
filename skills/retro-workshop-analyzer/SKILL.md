---
name: retro-workshop-analyzer
description: Analysiere Ergebnisse von Retrospektiven, Workshops und Klausuren perfekt. Input kommt als Screenshots von Flipcharts oder Miro Boards. Clustert Themen automatisch, erkennt Muster, leitet priorisierte Action Items ab, erstellt strukturierte Zusammenfassungen und gibt einen konkreten Fahrplan aus. Nutze diesen Skill wenn Alex Workshop-Ergebnisse analysieren, interpretieren oder dokumentieren möchte.
---

# Retro & Workshop Analyzer

Dieser Skill analysiert Ergebnisse von Retrospektiven, Workshops und Klausuren auf Basis von Screenshots (Flipcharts, Miro Boards, Post-its) und erstellt strukturierte, handlungsorientierte Auswertungen.

---

## SCHRITT 1: Kontext-Abfrage (IMMER zuerst ausführen)

Bevor du mit der Analyse beginnst, frage IMMER nach folgendem Kontext:

```
Bevor ich mit der Analyse starte, brauche ich ein paar Infos:

1. **Workshop-Typ**: Was war das für eine Veranstaltung? (Sprint-Retro, Teamklausur, Strategieworkshop, DevCon-Planung, KI-Verein-Session, anderes?)

2. **Teilnehmer**: Wer war dabei? (Anzahl, Rollen/Hintergrund – z.B. Dev-Team, gemischtes Team, reine IT, etc.)

3. **Datum & Dauer**: Wann fand der Workshop statt und wie lange hat er gedauert?

4. **Methode**: Welche Methode wurde verwendet? (4L, Starfish, Sailboat, freie Sammlung, etc. – oder unbekannt?)

5. **Ziel des Workshops**: Was sollte erreicht werden? Was war die zentrale Frage oder das Thema?

6. **Vorgeschichte**: Gab es vorherige Sessions zu ähnlichen Themen, auf die ich achten soll? Falls ja – hast du Ergebnisse davon?

7. **Output-Format**: Was brauchst du heute?
   - [ ] Vollständige Analyse (Standard)
   - [ ] Nur Zusammenfassung
   - [ ] Nur Action Items
   - [ ] Vergleich mit früherer Session
   - [ ] PDF-Export zusätzlich

Lade dann deine Screenshots hoch und ich starte die Analyse!
```

---

## SCHRITT 2: Bild-Analyse & Rohdaten-Extraktion

### Bildverarbeitung
- **Lies alle sichtbaren Texte** auf Flipcharts, Post-its, Whiteboards, Miro-Boards
- **Erkenne Struktur**: Kategorien, Swimlanes, Cluster, Farben, Bereiche
- **Erfasse Bewertungen**: Punkte, Votes, Priorisierungsmarkierungen (Dots, Sternchen, etc.)
- **Notiere Layout-Kontext**: Was stand wo? Welche Bereiche hatten mehr Inhalt?
- **Lesbarkeit**: Wenn Texte unleserlich sind, vermerke dies explizit unter "Offene Fragen"

### Quellenreferenz-Prinzip
Jede Erkenntnis muss nachvollziehbar sein:
- Direkte Zitate aus dem Bild: `[Bild 1, Bereich "Stop Doing"]`
- Interpretationen klar markieren: `[Interpretation]`
- Unsicherheiten kennzeichnen: `[unleserlich]` oder `[unklar]`

---

## SCHRITT 3: Analyse-Framework

### 3.1 Automatisches Themen-Clustering

Gruppiere alle genannten Punkte in übergeordnete Themencluster:

**Clustering-Regeln:**
- Ähnliche Aussagen zusammenfassen, aber Originalformulierung als Quelle behalten
- Maximal 7 Cluster (kognitive Last für Leser)
- Jeder Cluster bekommt einen prägnanten Namen
- Cluster nach Häufigkeit/Gewichtung sortieren

**Ausgabe-Format pro Cluster:**
```
### Cluster: [NAME]
**Stärke**: [Anzahl Nennungen / Votes wenn bekannt]
**Kernaussage**: [1 Satz was dieser Cluster bedeutet]
**Belege**: 
- "[Originalzitat]" [Bild X, Bereich Y]
- "[Originalzitat]" [Bild X, Bereich Y]
**Interpretation** [!]: [Was steckt wirklich dahinter?]
```

### 3.2 Signal vs. Rauschen

Trenne bewusst:

**Starke Signale** (echte Muster):
- Themen die mehrfach genannt wurden
- Punkte mit vielen Votes/Dots
- Themen die emotional aufgeladen waren (erkennbar an Formulierung, Ausrufezeichen, etc.)

**Schwaches Rauschen** (Einzelmeinungen/Randbemerkungen):
- Einmalige Nennungen ohne Resonanz
- Sehr spezifische Einzelfälle ohne Verallgemeinerbarkeit
- Trotzdem kurz dokumentieren, nicht ignorieren

### 3.3 Stimmungsbarometer

Bewerte die emotionale Energie der Session:

```
## Stimmungsbarometer
**Gesamtstimmung**: [Skala: Aufbruch 🚀 | Konstruktiv 💪 | Gemischt ⚖️ | Angespannt 😤 | Erschöpft 😓]
**Energie-Themen**: Wo war echtes Engagement spürbar?
**Belastungs-Themen**: Wo gab es Frustration, Resignation oder Schwere?
**Unausgesprochenes** [!]: Was wurde NICHT gesagt, aber war implizit spürbar? Was fehlt auffällig in der Diskussion?
```

### 3.4 Widerspruchs-Erkennung

Wenn gegensätzliche Meinungen im Material erkennbar sind:
```
## Spannungsfelder & Widersprüche
- **Spannung**: [Aussage A] vs. [Aussage B]
  → Mögliche Ursache: [Interpretation]
  → Empfehlung: [Wie damit umgehen?]
```

### 3.5 Wiederholungsalarm

Wenn Kontext aus früheren Sessions vorhanden:
```
## ⚠️ Wiederholungsalarm
Folgende Themen sind bereits aus früheren Sessions bekannt:
- **[Thema]**: Zuletzt aufgetaucht in [Session/Datum]. Status: [Wurde es adressiert? Eskaliert es?]
  → Bewertung: Hat sich die Situation verbessert / verschlechtert / stagniert?
```

---

## SCHRITT 4: Vollständige Analyse-Ausgabe

### Ausgabe-Struktur (Markdown für Confluence)

```markdown
---
# Workshop-Analyse: [Titel]
**Datum**: [Datum] | **Typ**: [Workshop-Typ] | **Teilnehmer**: [Anzahl & Rollen]
**Analysiert am**: [Heutiges Datum] | **Methode**: [Verwendete Methode]
---

## TL;DR – Das Wichtigste in 3 Sätzen
[Kurze Executive Summary: Was war das Hauptthema? Was ist die wichtigste Erkenntnis? Was ist der dringendste Next Step?]

---

## Stimmungsbarometer
[Ausgabe aus 3.3]

---

## Themen-Cluster
[Ausgabe aus 3.1 – alle Cluster]

---

## Spannungsfelder & Widersprüche
[Ausgabe aus 3.4 – wenn vorhanden, sonst weglassen]

---

## Das Unausgesprochene
[Was wurde nicht gesagt, aber war implizit da? Blinde Flecken? Auffällige Abwesenheiten von Themen?]

---

## ⚠️ Wiederholungsalarm
[Ausgabe aus 3.5 – wenn Vorkontext vorhanden]

---

## Signal vs. Rauschen
**Starke Signale (Priorität):**
- [Liste der echten Muster]

**Schwaches Rauschen (zur Kenntnis):**
- [Liste der Einzelnennungen]

---

## Priorisierte Action Items

### Quick Wins (sofort umsetzbar – diese Woche/Sprint)
| # | Maßnahme | Verantwortlich | Frist | SMART-Check |
|---|----------|---------------|-------|-------------|
| 1 | [Konkrete Maßnahme] | [Person/Rolle] | [Datum] | ✅/⚠️ |

### Strategische Maßnahmen (mittelfristig – brauchen Ressourcen/Zeit)
| # | Maßnahme | Verantwortlich | Frist | SMART-Check |
|---|----------|---------------|-------|-------------|
| 1 | [Konkrete Maßnahme] | [Person/Rolle] | [Datum] | ✅/⚠️ |

**SMART-Check Legende:**
- ✅ = Specific, Measurable, Achievable, Relevant, Time-bound – gut formuliert
- ⚠️ = Braucht Konkretisierung (Hinweis was fehlt)
- ❌ = Zu vage, bitte nachschärfen

---

## Offene Fragen
[Alles was im Material unklar war, nicht eindeutig lesbar, oder Nachklärung braucht]
- ❓ [Frage / Unklarheit] → Empfehlung: [Wer sollte das klären?]

---

## Erkenntnisgewinn
**Was haben wir heute wirklich gelernt?**
[3-5 echte Insights – nicht nur Zusammenfassung, sondern was diese Ergebnisse für das Team/Projekt bedeuten]

---

## Fahrplan – Nächste Schritte

### Sofort (diese Woche):
- [ ] [Action Item aus Quick Wins]

### Kurzfristig (nächster Sprint / 2-4 Wochen):
- [ ] [Maßnahme]

### Mittelfristig (nächstes Quartal):
- [ ] [Strategische Maßnahme]

### Für die nächste Retro / Session vormerken:
- [ ] [Themen die weiter beobachtet werden sollen]
- [ ] [Wiederholungsalarm-Themen prüfen]

---

## Meta: Facilitator-Reflexion
*(Nur für Alex – nicht für Teilnehmer)*
- Was lief in der Moderation gut?
- Was würde ich beim nächsten Mal anders machen?
- Gab es Dynamiken im Raum die die Ergebnisse beeinflusst haben könnten?
- Vertrauen in diese Analyse: [Hoch / Mittel / Niedrig] + Begründung

---
*Analyse erstellt mit Claude AI – Retro & Workshop Analyzer Skill*
*Quellenreferenzen beziehen sich auf die hochgeladenen Screenshots (Bild 1, 2, etc.)*
```

---

## SCHRITT 5: Output-Format Abfrage

Nach der Analyse frage:

```
Die Analyse ist fertig! Möchtest du:

1. **PDF-Export** – Ich formatiere alles sauber für einen PDF-Export
2. **Confluence-optimiertes Markdown** – Fertig zum Einfügen
3. **Beides**
4. **Nichts – das reicht so**

Außerdem: Soll ich die Ergebnisse für zukünftige Vergleiche als Referenz-Kontext speichern? 
(Dann bitte kurz den Session-Namen bestätigen, z.B. "DevCon Retro Q1 2025")
```

---

## SCHRITT 6: Qualitäts-Selbstcheck

Vor der Ausgabe prüfe intern:

- [ ] Alle sichtbaren Texte aus Screenshots erfasst?
- [ ] Themen geclustert (max. 7 Cluster)?
- [ ] Signal vs. Rauschen klar getrennt?
- [ ] Unausgesprochenes benannt?
- [ ] SMART-Check für alle Action Items durchgeführt?
- [ ] Quick Wins vs. strategische Maßnahmen getrennt?
- [ ] Offene Fragen dokumentiert?
- [ ] Wiederholungsalarm geprüft (wenn Vorkontext vorhanden)?
- [ ] Fahrplan mit klaren Zeithorizonten?
- [ ] Facilitator-Reflexion enthalten?
- [ ] Quellenreferenzen für Interpretationen angegeben?
- [ ] Konfidenz-Level für Interpretationen klar?

---

## Tone & Style Hinweise

- Direkt und klar – keine unnötigen Floskeln
- Interpretationen immer als solche kennzeichnen: `[Interpretation]`
- Kritische Punkte nicht schönreden – Klarheit vor Diplomatie
- Keine Emojis außer für Stimmungsbarometer und Wiederholungsalarm
- Keine Rhetorik-Fragen im Output
- Fließtext wo möglich, Listen nur wo sie Mehrwert bringen
- Sprache: Immer Deutsch

---

## Umgang mit schlechter Bildqualität

Wenn Screenshots unleserlich oder unvollständig sind:
1. Analysiere was erkennbar ist
2. Markiere unleserliche Bereiche explizit: `[Bild X, Bereich Y: unleserlich]`
3. Liste unter "Offene Fragen" was nachgereicht werden sollte
4. Senke Konfidenz-Level entsprechend

---

## Referenz: Typische Retro-Methoden & ihre Struktur

| Methode | Bereiche |
|---------|----------|
| 4L | Liked / Lacked / Learned / Longed for |
| Starfish | Keep / More Of / Less Of / Stop / Start |
| Sailboat | Wind (Antrieb) / Anker (Bremsen) / Ziel / Riffe (Risiken) |
| Mad Sad Glad | Ärgernisse / Enttäuschungen / Freude |
| KALM | Keep / Add / Less / More |
| Timeline | Chronologie + Emotionskurve |
| Freie Sammlung | Thematisch offen |

Passe die Cluster-Benennung an die verwendete Methode an.
