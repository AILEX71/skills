# Schreibstil

Aus Alex' Skill `blog-linkedin-autor`, ergänzt um die Blog-Regeln aus #9 (Issue #81). Ziel
ist ein Text, der klingt, als hätte ihn ein Mensch geschrieben. Die harten Regeln prüft
`npm run stil` (`docs/stilpruefung.md`).

## Ton und Ansprache

- Professionell, bestimmt und höflich
- Wo Alex sich an Leserin und Leser wendet, mit „du“, nie mit „Sie“; nur dort, wo er direkt rät
  (siehe „Gelernt aus Alex' Überarbeitung“, Punkt 6)
- Thema auf den Punkt bringen, professionell strukturiert
- Deutsch mit englischen Fachbegriffen, wo sie in der Branche üblich sind (Tool, Feature,
  Use Case, Side Quest)
- Direkt statt absichernd, optimistisch über die Zukunft und ehrlich über aktuelle Grenzen
- Immer mit einer Aussage beginnen, persönlich („Ich kann nicht coden.“) oder als Fakt
  („Eine aktuelle Vanguard-Studie zeigt …“), nie mit einer Frage

## Verbotene Muster

Alle hier genannten Muster sind Fehler, auch einmalig. Die frühere Ausnahme „sparsam als
Stilmittel“ vom 20.11.2026 gilt seit #81 nicht mehr.

### Keine Gedankenstriche und Emojis

- Schlecht: „Ollama ist wie ein App-Store für KI-Modelle – nur deutlich einfacher.“
- Gut: „Ollama ist wie ein App-Store für KI-Modelle, nur deutlich einfacher.“

### Keine Fragen, auf die du selbst die Antwort gibst, keine rhetorischen Fragen

- Schlecht: „Der größte Vorteil? Du kannst nach Herzenslust experimentieren.“
- Gut: „Der größte Vorteil ist, dass du nach Herzenslust experimentieren kannst.“

### Keine Doppelpunkte, wo sie nicht hingehören

- Schlecht: „Antwort durch ein cleveres System: Du gibst eine Frage ein, …“
- Gut: „Antwort durch ein cleveres System. Du gibst eine Frage ein, …“
- Ebenfalls verboten: „Das Ziel: mehr Effizienz.“
- Erlaubt bleiben Listeneinleitungen, Etiketten am Anfang eines Listenpunkts
  („Tester: KI erstellt …“), Zwischenüberschriften in der Form „X: Y“ und Uhrzeiten

### Keine typischen KI-Formulierungen

- Schlecht: „Das ist nicht nur effizient, sondern auch nachhaltig.“
- Gut: „Das spart Zeit und hält auch langfristig.“

### Weitere Verbote

- Keine abgehackten Stop-Start-Sätze (drei Kurzsätze in Folge) und keine Aufzählungslogik
  im Fließtext. Regeln und Leitplanken dürfen dafür als kurze Liste stehen (Punkt 17 unten)
- Keine unnötigen Absicherungen oder Disclaimer-Sätze („Es gibt keinen Support“)
- Keine Schritt-für-Schritt-Installationsanleitungen; ein Link auf die offizielle Anleitung
  genügt
- Produkte, um die es geht, werden genannt (Claude Code, Ollama, n8n). Die eigene Hardware
  bleibt neutral: „auf meinem Rechner“ statt „Mit einem Mac kannst du …“

## Was den Stil ausmacht

1. **Natürlicher Gesprächsfluss.** Sätze gehen mit Übergängen ineinander über, journalistisch
   und fließend.
2. **Konkrete Details statt Abstraktion.** „KFA-Messungen“ statt „Gegenstände vermessen“,
   „5000 Fotos in einer Stunde“ statt „viele Bilder“, 130 vor Ort und 400 online.
3. **Konkrete Zeitbezüge.** „vor einem Jahr“ statt „Science Fiction“.
4. **Einwände vorwegnehmen** und im Text beantworten („bevor wieder die Warnungen kommen“).
5. **Prozessschritte explizit machen** („nach einem Scan“).
6. **Gedankenprozesse sichtbar machen** („kaum überlegen, wie das Tool aussehen soll“), auch
   was ihn überrascht hat.
7. **Klare Meinung mit Differenzierung.** Überzeugung zeigen („Daran glaube ich 100%ig“),
   aber nicht schwarz-weiß.
8. **Grenzen mit Zukunftsperspektive.** Ehrliche Grenzen, gern in einem eigenen Abschnitt
   („Die ehrliche Kehrseite“), danach was sich ändern wird: „Dafür fehlt heute noch das
   Wissen, aber ich glaube daran.“
9. **Zukunftsorientierte Aussagen über Berufe und Branchen** („Die Arbeit von Developern wird
   sich fundamental ändern.“).
10. **Bei Zukunftsplänen auch die Herausforderungen nennen** („wie man die Kriterien dafür
    definiert“).
11. **Persönliche Erfahrungen**, wo sie passen, und Emotionen zeigen.
12. **Konkrete Beispiele** statt Allgemeinplätze; Fachleute mit Namen im Fließtext zitieren,
    mit Quellenverweis.

## Aufbau

- Fünf bis acht kurze Zwischenüberschriften, gern in der Form „X: Y“
- Schluss mit einer Pointe, die nachklingt

## Schreibung

Neue Texte schreiben `ß` (außerdem, größte) und Komposita zusammen oder mit Bindestrich
(Handy-Sicherungen, Foto-Tool). Die Altartikel unter `content/linkedin/` bleiben, wie sie auf
LinkedIn standen. Jeden Text vor der Ausgabe auf Rechtschreibung, Grammatik und
Zeichensetzung prüfen.

## Gelernt aus Alex' Überarbeitung (Code Factory, 16.12.2026)

Alex hat den KI-Entwurf zu Teil 1 der Code-Factory-Serie selbst überarbeitet (#102). Was er
gestrichen und umgeschrieben hat, gilt ab jetzt. Hörprobe im Wortlaut:
`hoerprobe-code-factory.md` (im Repo ailex-blog unter `.claude/skills/blog-posts/references/`).

### Einstieg und Aufbau

1. **Kein konstruierter Szenen-Einstieg und kein Ankündigungs-Absatz.** Der Text beginnt mit
   Alex' eigenem Anlass, in der Ich-Form und im Präsens.
   - Gestrichen: „Am Ende jedes Laufs in meiner Code Factory wartet ein kleines Skript auf mich …“
   - Sein Einstieg: „Ich habe mehr Ideen als Zeit.“
2. **Keine Leserführung, keine Rück- und Vorverweise im Text.** Jeder Abschnitt steht für sich.
   - Gestrichen: „Am einfachsten folgst du einem einzelnen Auftrag durch die Factory.“,
     „zu dem ich gleich noch komme“, „Das Skript vom Anfang …“, „kennst du schon“
3. **Kein Zählgerüst erzwingen.** Nummerieren nur, wo es trägt („Die vierte Entscheidung ist
   die wichtigste.“), nicht jeden Punkt mitzählen („als Drittes“, „das ist die fünfte Stelle“).
4. **Verweise auf frühere Beiträge ausdrücklich** („siehe den vorherigen Artikel“), im Blog
   als Link.
5. **Schluss als Blick nach vorn**, gern unter „Was das für die Zukunft bedeutet“.

### Ansprache

6. **„du“ nur, wo Alex direkt rät** („Wenn du selbst mit Agenten arbeiten willst, fang nicht
   beim Werkzeug an.“). Keine Sätze, die der Leserin etwas unterstellen („Gerade das Letzte
   unterschätzt du leicht“), und Beispiele nicht auf sie zuschneiden: „Eine Idee soll Leute
   Future Ready machen“ statt „soll dich Future Ready machen“.
7. **Erfahrungssätze mit „man“ sind erlaubt**, wenn sie wie eine Lebensweisheit klingen: „Wenn
   man mehr Ideen als Zeit hat, bekommt man nichts auf den Boden.“

### Alex handelt selbst

8. **Alex ist das handelnde Subjekt**, Werkzeuge handeln nicht an seiner Stelle: „deshalb
   begrenze ich über GitHub-Token zusätzlich, was die Agenten dürfen“ statt „deshalb begrenzt
   GitHub zusätzlich …“.
9. **Ehrlich statt überhöht über die eigene Rolle**: „Ich will nur dort eingreifen müssen, wo
   ich Entscheidungen treffen oder eine Abnahme abnicken muss“ statt „wo wirklich ein Mensch
   entscheiden muss“.

### Sprache

10. **Umgangssprache und österreichische Wendungen sind gewollt**: „nichts auf den Boden
    bekommen“, „Token verbrennen“, „ob weitere Runden Sinn machen“.
11. **Fachbegriffe so, wie sie im Arbeitsalltag fallen, nicht eingedeutscht**: Main (nicht
    „Hauptzweig“), Steps, LLM, Requirement, Quality, Agentfiles, Requirements Engineer.
12. **Den Vorteil gleich dort nennen, wo etwas eingeführt wird**: „Fünf davon sind einfache
    Skripte. Die Skripte haben den Vorteil, dass sie fixen Regeln folgen und keine Token
    verbrennen.“
13. **Lange Sätze teilen.** Ein Satz darf mit „Jedoch“ oder „Erlaubt ist …“ beginnen.

### Weniger ist mehr

14. **Keine Pointen-Nachsätze und keine selbst ausgerechneten Zahlen.** Die schlichte Aussage
    reicht.
    - Gestrichen: „In 20 Tagen schaut es bis zu 5.760 Mal nach …, nur um festzustellen, dass ich
      noch nicht so weit bin.“, „selbst wenn er es versuchen würde“, „weil ich die Factory genau
      so gebaut habe“, „Das funktioniert, nur …“
    - Seine Fassung: „Das Skript schaut 20 Tage, ob gemergt wurde. Ein Agent würde dafür jedes
      Mal Tokens verbrauchen.“
15. **Technische Details nur, soweit sie die Aussage tragen.** Erklärungen, warum etwas schlau
    gelöst ist („nach den Regeln aus dem Hauptzweig und nicht nach denen aus dem Branch“),
    fallen weg.
16. **Rollen breit nennen**: „Product Owner oder Requirements Engineers“, „Developer und
    architekturelles Wissen“.

### Listen

17. **Regeln, Prinzipien und Leitplanken dürfen als kurze Liste stehen.** Ein Punkt darf ein
    einzelner kurzer Satz sein („Nur ich merge.“). Erzählung und Begründung bleiben Fließtext.

### Fakten

18. **Alex korrigiert Fakten, die der Entwurf vereinfacht.** Bei Agenten, Rollen und Abläufen
    lieber eine Rückfrage oder ein Platzhalter als eine glatte Vermutung. Er ergänzte zum
    Beispiel, dass die Spec selbst schon ein Agent erstellt, dass der Security-Prüfer „Root
    (Hermes Agent)“ heißt und auf Security trainiert ist, und dass die Retro Agentfiles,
    Skills und Prozessschritte verbessert.
