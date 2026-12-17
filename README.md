# Skills von Alex

Skills für KI-Agenten wie Claude Code, Cursor oder Codex. Beschreibungen und Einsatz
stehen auf [ailex.at/skills](https://ailex.at/skills).

| Skill | Wofür |
|---|---|
| `ai-manager` | KI-Strategie, Roadmaps, Use Cases, Business Cases und Change Management für KI-Initiativen |
| `blog-posts` | Blogbeiträge und LinkedIn-Beiträge für ailex.at in Alex' Stimme |
| `hire-request` | Vorlage für Agenten in Paperclip, die einen neuen Agenten anfordern |
| `paperclip-expert` | Paperclip einrichten, betreiben und erweitern |
| `retro-workshop-analyzer` | Ergebnisse von Retrospektiven und Workshops auswerten |
| `wcag` | Barrierefreiheit nach WCAG 2.2 prüfen, mit Skripten für Audit, Kontrast und Messung |
| `workshop-facilitator` | Workshops, Retrospektiven und Klausuren planen und moderieren |

## Installieren

Einen Skill:

    npx skills@latest add AILEX71/skills --skill <name>

Alle auf einmal:

    npx skills@latest add AILEX71/skills --all

Ohne Werkzeug: den Ordner `skills/<name>` nach `~/.claude/skills/<name>` kopieren.
`wcag` bringt eigene Skripte mit. Vor dem ersten Lauf im Ordner des Skills
`npm ci` ausführen.

## Pflege

Dieses Repo ist die einzige Quelle für die Skills darin. Änderungen kommen als
Pull Request hierher.

Ausnahme ist `blog-posts`. Seine Quelle liegt im privaten Repository des Blogs.
Nach jedem Merge dort wird der Ordner automatisch hierher kopiert. Änderungen an
`skills/blog-posts` in diesem Repo werden dabei überschrieben.

## Lizenz

[MIT](LICENSE). Ausgenommen sind die Liberating Structures in
`skills/workshop-facilitator/references/liberating-structures.md`. Sie stammen von
Henri Lipmanowicz und Keith McCandless und stehen unter
[CC BY-NC 3.0](https://creativecommons.org/licenses/by-nc/3.0/).
