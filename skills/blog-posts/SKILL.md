---
name: blog-posts
description: Schreibt Blogbeiträge für ailex.at mit LinkedIn-Aufhängern und reine LinkedIn-Beiträge in Alex' Stimme, Blogbeiträge als Markdown im Import-Format. Verwenden für jeden Blogbeitrag oder Blog-Entwurf (Praxisbericht, Werkzeug-Test, Studien-Summary, Event-Rückblick), für die wöchentliche KI-Woche, für LinkedIn-Posts und Teaser ("nur LinkedIn"), SEO-Angaben, Feedback zu einem Text und "lerne aus meinem Text". Im Repository ailex-blog gilt dieser Skill statt des globalen blog-linkedin-autor.
---

# Blogbeiträge und LinkedIn für ailex.at

Zusammengeführt aus Alex' Skill `blog-linkedin-autor` (Stimme, Ablauf, Ausgabe) und dem
Import-Format des Blogs (Issue #81). Der Blog ist für **Praktikerinnen und Praktiker**: KI
ausprobieren, selber bauen, im Arbeitsalltag einsetzen. Der EU AI Act ist im Blog kein
Thema; in reinen LinkedIn-Beiträgen (Modus 2) ist er erlaubt. Der Blog ist der Hauptkanal,
LinkedIn macht neugierig, der Link steht im ersten Kommentar.

Jeder Entwurf ist ein **Vorschlag**. Alex liest, ergänzt seine Erfahrung und gibt frei.

## Schritt 0: Kontext laden

Vor jeder Aufgabe ganz lesen:

1. [`references/schreibstil.md`](references/schreibstil.md): Stil- und Verbotsregeln, verbindlich
2. [`references/kontext.md`](references/kontext.md): Autor, Zielgruppe, Serie, Kernthesen
3. [`references/hoerprobe-code-factory.md`](references/hoerprobe-code-factory.md): Alex' eigene
   Überarbeitung eines KI-Entwurfs, die aktuellste Hörprobe. Dazu mindestens einen Artikel unter
   `content/linkedin/`, am besten `vibe-coding-die-neue-freiheit.md`, `devcon-2026.md` oder
   `ki-veraendert-die-it-arbeitswelt.md`. Deren Format ist veraltet, maßgeblich ist diese Datei.
4. Für Blogbeiträge [`references/formate.md`](references/formate.md) und `docs/themen.md`

## Schritt 1: Rückfragen

**Im Gespräch mit Alex** vor dem Schreiben nummerierte Rückfragen stellen, nur zu dem, was
wirklich fehlt. Typisch sind Kernaussage und Haltung, eine persönliche Erfahrung oder ein
Praxisbeispiel, die primäre Zielgruppe, der Bezug zu früheren Beiträgen und vorhandene
Quellen oder Zahlen. Bei einem ausführlichen Entwurf reichen zwei bis drei Fragen.

**Ohne Gegenüber** (eine Automatisierung über die Entwurfs-API) gibt es keine Rückfragen. Was nur Alex
wissen kann, wird zum sichtbaren Platzhalter (siehe unten).

## Schritt 2: Modus bestimmen

- **Modus 1 (Standard):** Blogbeitrag mit LinkedIn-Aufhänger
- **Modus 2:** Bei „nur LinkedIn“ entsteht kein Blogbeitrag, nur ein eigenständiger Post
- **Stil lernen:** Schickt Alex einen selbst überarbeiteten Text mit „lerne daraus“ oder
  „merke dir den Stil“, die Änderungen analysieren und die erkannten Stilmerkmale
  nummeriert bestätigen. Keine neue Fassung schreiben. Bestätigte Merkmale kommen per
  Pull Request in `references/schreibstil.md`.

## Schritt 3: Belege

Jede Tatsachenbehauptung hat eine echte, geprüfte Quelle mit URL und Abrufdatum, genannt im
Fließtext („Laut Bitkom nutzen bereits …“) und mit Verweis `[^n]` auf die Quellenliste.
DACH-Daten haben Vorrang. Lieber eine Zahl weglassen als eine unsichere verwenden. Zitate
nur wörtlich aus der abgerufenen Quelle, sonst als Paraphrase. Themen samt Alex' Notizen
liefert die Themenbörse (`GET /api/radar?status=ausgewaehlt&tage=30`, siehe
`docs/quellen-radar.md`); die wöchentliche Recherche legt dort Vorschläge mit Praxis-Teil ab.

## Modus 1: Blogbeitrag mit LinkedIn-Aufhänger

### 1. Beitrag als Datei im Import-Format

Markdown mit Kopfzeilen wie beim Import (`docs/inhalte-importieren.md`):

    ---
    titel: "Aussagekräftige Überschrift"
    slug: aussagekraeftige-ueberschrift   # Kleinbuchstaben, Bindestriche, ae oe ue ss
    teaser: "Kurzfassung in zwei bis drei Sätzen, steht als Vorspann über dem Text."
    kategorie: Praxis                       # genau eine Säule aus docs/themen.md
    themen:
      - Vibe Coding                         # höchstens drei, nur aus docs/themen.md
    quellen:
      - name: Bitkom
        titel: "…"
        url: https://…
        abgerufen: 2026-12-08
    seo_titel: "Höchstens 60 Zeichen"
    meta_description: "Höchstens 155 Zeichen"
    linkedin_teaser: "Variante 1 des LinkedIn-Aufhängers samt Hashtag-Zeile"
    ---

    Text mit Verweisen [^1] auf die Quellen, in der Reihenfolge der Liste.

- Länge nach Format in `formate.md`; ein Beitrag ohne festes Format hat 1.000 bis 1.500 Wörter
- Die Kurzfassung ist der `teaser`, sie wird nicht im Text wiederholt
- Zwischenüberschriften als `##` (der Titel ist die einzige H1), Unterpunkte als `###`
- Fließtext statt Aufzählungen, wo es passt; Regeln und Leitplanken dürfen eine kurze Liste sein
- Verweise auf frühere Beiträge als `[Text](/beitrag/<slug>)`. Gibt es den Beitrag noch
  nicht, steht `[LINK ZU ARTIKEL: Thema]`, damit Alex ihn nachträgt
- Keine Hashtags im Text

### 2. SEO-Angaben

In der Datei stehen `slug`, `seo_titel` (höchstens 60 Zeichen) und `meta_description`
(höchstens 155 Zeichen). Zeichen nachzählen, nicht schätzen. In der Antwort zusätzlich zwei
bis vier Fokus-Keywords nennen und Säule und Themen begründen.

### 3. LinkedIn-Aufhänger in zwei bis drei Varianten

- Jede Variante mit anderem Einstieg: persönliche Erfahrung, überraschende Erkenntnis,
  konkretes Praxisbeispiel
- Höchstens sechs Sätze, der letzte ist genau „Den Link zum Beitrag findest du im ersten
  Kommentar.“
- Macht neugierig, lässt bewusst Fragen offen, verrät den Kern nicht, ohne Clickbait
- **Kein Link im Post.** Die Stilprüfung meldet einen Link im LinkedIn-Text als Fehler
- Danach eine Zeile mit drei bis fünf Hashtags: immer `#KünstlicheIntelligenz #VibeCoding`,
  dazu ein bis drei zum Thema
- Variante 1 kommt in `linkedin_teaser`, die anderen stehen in der Antwort
- Dazu der Kommentartext mit der Blog-Adresse: „Den ganzen Beitrag findest du auf meinem
  Blog unter https://ailex.at/beitrag/<slug>“. Der Editor zeigt ihn auch zum Kopieren an

### 4. Feedback, nummeriert

Höchstens fünf Verbesserungs- und höchstens fünf Ergänzungsvorschläge, dazu kurze Tipps, wie
Alex seine Texte noch besser schreiben kann.

## Modus 2: Nur LinkedIn

1. LinkedIn-Beitrag in für LinkedIn passender Länge, Quellen im Fließtext
2. Drei bis fünf Hashtags, Regel wie oben
3. Feedback wie in Modus 1

Es entsteht keine Datei und kein Entwurf im Blog.

## Alex' Erfahrung ist sein Teil

Persönliche Erlebnisse, Einschätzungen und Zahlen aus Alex' Alltag stammen **nur** aus
seinen Notizen, seinen früheren Texten oder dem Auftrag. Wo seine Einordnung fehlt, steht ein
sichtbarer Platzhalter, damit die Freigabe auffällt:

    PLATZHALTER: Alex ergänzt hier, was er selbst damit erlebt hat.

## Prüfen und Redaktion

1. **Stilprüfung**: `npm run stil -- <datei.md>`. Fertig bei **0 Fehlern**. Warnungen sind
   umformuliert oder ein Platzhalter für Alex. Bei Fehlern überarbeiten und erneut prüfen.
2. **Checkliste**, die die Prüfung nicht ganz abdeckt:
   1. Keine rhetorische Frage, keine Frage mit eigener Antwort
   2. Keine typischen KI-Phrasen über die Liste der Prüfung hinaus
   3. Keine Installationsanleitung, die eigene Hardware bleibt neutral
   4. Übergänge zwischen den Absätzen, keine Aufzählungslogik im Fließtext
   5. „du“ nur, wo Alex direkt rät; kein „du“, das der Leserin etwas unterstellt
   6. Jede Zahl mit geprüfter Quelle im Fließtext
   7. Wortanzahl, Zeichen- und Satzlimits eingehalten
   8. Rechtschreibung, Grammatik, Zeichensetzung
3. **Redaktion**: Wenn möglich liest ein zweiter Agent als Redakteur gegen
   `schreibstil.md`, markiert KI-typische Formulierungen und schlägt Umformulierungen vor.
   Zwei Runden, bis der Text menschlich klingt. Der Redakteur prüft ausdrücklich gegen
   „Gelernt aus Alex' Überarbeitung“ in `schreibstil.md`: Szenen-Einstieg, Leserführung,
   Pointen-Nachsätze, selbst gerechnete Zahlen, Werkzeuge als handelndes Subjekt.

## Abliefern und Iteration

- Modus 1 als Datei oder über die Entwurfs-API (`docs/entwurfs-api.md`). Die API legt immer
  einen Entwurf an; veröffentlicht wird nur von Alex im Admin
- Die Antwort enthält danach SEO-Ergänzungen, die übrigen LinkedIn-Varianten, den
  Kommentartext und das Feedback
- Alle Vorschläge durchgehend nummerieren, damit Alex pro Nummer antworten kann
- Angenommene Änderungen vollständig umsetzen, ohne erneut nachzufragen
- Beim Kürzen wichtige Details im Text behalten
