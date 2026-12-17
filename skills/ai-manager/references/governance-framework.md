# AI Governance Framework

## Was ist AI Governance?

AI Governance umfasst alle Regeln, Prozesse, Rollen und Kontrollmechanismen, die sicherstellen, dass KI in einem Unternehmen verantwortungsvoll, sicher und compliant eingesetzt wird.

---

## Governance-Ebenen

### 1. Strategische Ebene (Management/Board)
- AI-Strategie und Risikoappetit festlegen
- Budget und Ressourcen genehmigen
- KI-Ethik-Grundsätze verabschieden

### 2. Operative Ebene (AI CoE / AI Manager)
- Use-Case-Review und Genehmigungsprozess
- AI-Inventar führen (welche KI-Systeme laufen wo?)
- Compliance-Monitoring
- Incident Response für KI-Fehler

### 3. Team-Ebene (Entwickler / Fachbereiche)
- Modell-Dokumentation
- Testing und Validierung
- Monitoring von Modell-Performance

---

## RACI-Matrix für KI-Projekte

| Aktivität | AI Manager | IT | Business | Legal/Compliance | Management |
|-----------|-----------|-----|----------|-----------------|------------|
| Use-Case-Bewertung | R | C | A | C | I |
| Datenschutz-Prüfung | C | C | I | R/A | I |
| Modell-Deployment | C | R | I | I | I |
| Monitoring & Review | A | R | C | C | I |
| AI-Strategie | R | C | C | C | A |

R = Responsible, A = Accountable, C = Consulted, I = Informed

---

## AI Policy – Mindestinhalte

Eine AI Policy sollte abdecken:
1. **Geltungsbereich**: Welche KI-Systeme fallen darunter?
2. **Zulässige Verwendungszwecke**: Was darf KI tun?
3. **Verbotene Verwendungen**: Was ist explizit ausgeschlossen?
4. **Datenschutz**: Welche Daten dürfen für KI genutzt werden?
5. **Transparenzpflichten**: Wann müssen Nutzer über KI-Einsatz informiert werden?
6. **Human-in-the-Loop**: Wann braucht es menschliche Kontrolle?
7. **Rollen & Verantwortlichkeiten**: Wer ist für was zuständig?
8. **Review-Prozess**: Wie oft wird die Policy überprüft?

---

## AI-Inventar (Mindestfelder)

| Feld | Beschreibung |
|------|-------------|
| System-ID | Eindeutige Kennung |
| Name & Beschreibung | Was macht das System? |
| Anbieter / Technologie | Vendor oder intern |
| Fachbereich | Wer nutzt es? |
| Datenquellen | Welche Daten werden verarbeitet? |
| EU AI Act Risikoklasse | Minimal / Begrenzt / Hoch / Inakzeptabel |
| DSGVO-relevant | Ja / Nein |
| Verantwortliche Person | Interner Owner |
| Review-Datum | Nächste Überprüfung |
| Status | Pilot / Produktiv / Abgekündigt |

---

## Monitoring & Audit

### Was sollte überwacht werden?
- **Modell-Performance**: Genauigkeit, Drift, Fehlerrate
- **Nutzungsmetriken**: Adoption, User-Feedback
- **Datenschutz**: Unzulässige Datenverarbeitung
- **Bias & Fairness**: Diskriminierende Outputs
- **Compliance**: Regulatorische Änderungen

### Review-Rhythmus
- Wöchentlich: Automatisierte Performance-Metriken
- Monatlich: Business-KPI-Review
- Quartalsweise: Governance-Review, AI-Inventar
- Jährlich: AI-Strategie-Update, Policy-Review
