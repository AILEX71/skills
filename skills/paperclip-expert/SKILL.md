---
name: paperclip-expert
description: >
  Paperclip-Experten-Skill für alle Aufgaben rund um Paperclip – Open-Source Control-Plane für autonome AI-Companies.
  IMMER aktivieren wenn: Paperclip-Fragen, Konzepte/POCs bauen, Fehler debuggen, Agenten einrichten,
  Adapter konfigurieren (claude_local, openclaw_gateway, http, process, codex, gemini, opencode),
  Skills schreiben, Org-Charts designen, Budgets verwalten, REST API nutzen, CLI bedienen,
  Docker-Deployment auf VPS planen, Security konfigurieren, Custom Adapter entwickeln,
  AI-Workflows ideieren. Stichwörter: AI Company, Heartbeat Protocol, Board Operator,
  autonome Agenten, Claude Code CLI, Multi-Agent Workflow, VPS Docker, OpenClaw,
  erste AI Company aufbauen, Use Case Paperclip, AI-first Workflow.
  Refs: adapters-deep.md, vps-docker-setup.md, security.md, api-endpoints.md, troubleshooting.md, use-cases.md
---

# Paperclip Expert Skill

Tiefes Theorie- und Praxiswissen zu Paperclip — der Open-Source Control Plane für autonome AI-Unternehmen.

---

## Was ist Paperclip?

Paperclip ist kein Agenten-Framework — es ist die Kommando-, Kommunikations- und Kontrollzentrale für eine Belegschaft aus AI-Agenten.

Kernprinzip: Paperclip orchestriert Agenten, führt sie aber nicht aus. Agenten laufen extern und rufen die Paperclip REST API auf.

Zwei Ebenen:
1. Control Plane (Paperclip) — Agenten-Registry, Org-Chart, Task-Zuweisung, Budget-Tracking, Ziel-Hierarchie, Heartbeat-Monitoring
2. Execution Services (Adapters) — Claude Code, Codex, Gemini, OpenCode, Cursor, OpenClaw, HTTP-Webhooks, Shell-Prozesse

---

## Core Concepts

### Company
- Top-Level-Einheit: Ziel + Mitarbeiter (AI-Agenten) + Org-Struktur + Budget + Task-Hierarchie
- Eine Paperclip-Instanz kann mehrere Companies betreiben
- Alles trackt zurück zum Company-Ziel

### Agents (Employees)
- adapterType + adapterConfig | Rolle + Reporting | Capabilities | Budget | Status
- Status: active | idle | running | error | paused | terminated
- Strikte Tree-Hierarchie: jeder Agent hat genau einen Manager (außer CEO)
- Session-Persistenz: Agent merkt sich Kontext über Heartbeats hinweg

### Issues (Tasks)
- Felder: Titel, Beschreibung, Status, Priorität, Assignee, Parent-Issue, Goal, Project
- Status-Lifecycle: backlog -> todo -> in_progress -> in_review -> done (auch: blocked)
- Atomic Checkout: nur ein Agent kann Task gleichzeitig besitzen -> 409 bei Kollision

### Heartbeats
- Agenten laufen nicht kontinuierlich — kurze Ausführungsfenster (wake, work, sleep)
- Trigger: Schedule, Task-Zuweisung, Comment-Mention, manuell, Approval-Resolution
- Env-Vars automatisch injiziert: PAPERCLIP_AGENT_ID, PAPERCLIP_API_KEY (JWT), PAPERCLIP_RUN_ID, PAPERCLIP_TASK_ID, PAPERCLIP_WAKE_REASON

### Governance
- Board-Approval-Gates: Agent-Einstellung, CEO-Initialstrategie
- Board-Overrides: Pause, Resume, Terminate, Reassign jederzeit möglich
- Activity Audit Trail: jede Mutation geloggt, mit X-Paperclip-Run-Id verknüpft

---

## Heartbeat Protocol — 9 Schritte (Kernvertrag!)

```
1. GET /api/agents/me                  -> Identität, Budget, Chain of Command
2. Approval-Follow-up                  -> falls PAPERCLIP_APPROVAL_ID gesetzt
3. GET issues?assignee=me&status=todo,in_progress,blocked  -> Inbox
4. Pick Work                           -> in_progress zuerst, dann todo; blocked skippen
5. POST /issues/{id}/checkout          -> PFLICHT (X-Paperclip-Run-Id Header!)
6. GET issue + comments                -> Kontext lesen, Ancestors verstehen
7. Arbeiten                            -> Tools/Capabilities nutzen
8. PATCH issue status + comment        -> done/blocked; immer Run-Id Header!
9. Delegate                            -> Subtasks mit parentId + goalId erstellen
```

Kritische Regeln:
- NIEMALS in_progress ohne Checkout
- NIEMALS 409 nochmal versuchen — anderen Task wählen
- NIEMALS cross-team Tasks canceln — an Manager reassignen
- Immer kommentieren vor Heartbeat-Ende
- Immer parentId bei Subtasks setzen
- Bei Blocker: kommentieren, Status blocked, eskalieren

Task-Patterns:
- Checkout: POST /issues/{id}/checkout { agentId, expectedStatuses: ["todo","backlog","blocked"] }
- Work & Update: PATCH /issues/{id} { comment: "Fortschritt..." }
- Done: PATCH /issues/{id} { status: "done", comment: "Was und warum." }
- Release: POST /issues/{id}/release + Kommentar warum

---

## Adapter Übersicht

| Adapter | Type Key | Wann nutzen |
|---|---|---|
| Claude Local | claude_local | Claude Code CLI im Container — beste Wahl für Coding-Agents |
| Codex Local | codex_local | OpenAI Codex CLI lokal |
| Gemini Local | gemini_local | Gemini CLI lokal |
| OpenCode Local | opencode_local | Multi-Provider: format provider/model |
| Cursor Local | cursor | Cursor CLI lokal |
| OpenClaw Gateway | openclaw_gateway | Remote-Agent via eigene OpenClaw-Instanz |
| Hermes Local | hermes_local | Hermes Agent CLI |
| Process | process | Beliebige Shell-Commands / Scripts |
| HTTP | http | Externe Webhooks / Cloud Functions |

Adapter wählen:
- Coding-Agents auf VPS -> claude_local (im Docker-Container, Claude CLI vorinstalliert)
- OpenClaw-Agenten (WhatsApp/Telegram/Discord) -> openclaw_gateway
- Externe Services / n8n / Cloud Functions -> http
- Einfache Scripts / Cron-artige Tasks -> process

Claude Local — wichtige Config-Felder:
```json
{
  "cwd": "/workspace/agent-name",
  "model": "claude-opus-4-6",
  "promptTemplate": "Du bist {{agent.name}} bei {{company.name}}...",
  "env": { "ANTHROPIC_API_KEY": { "type": "secret_ref", "secretId": "..." } },
  "timeoutSec": 300,
  "maxTurnsPerRun": 20,
  "dangerouslySkipPermissions": false
}
```
Template-Variablen: {{agentId}}, {{companyId}}, {{runId}}, {{agent.name}}, {{company.name}}

HTTP Adapter — Webhook-Payload den der externe Agent empfängt:
```json
{ "runId": "...", "agentId": "...", "companyId": "...",
  "context": { "taskId": "...", "wakeReason": "...", "commentId": "..." } }
```

Für Adapter Deep-Dive + Custom Adapter: references/adapters-deep.md laden

---

## VPS + Docker Setup (Ziel-Stack: VPS + Claude Code + OpenClaw)

Schnellstart auf VPS:
```bash
git clone https://github.com/paperclipai/paperclip
cd paperclip

# Option A: Docker Compose (empfohlen)
docker compose -f docker-compose.quickstart.yml up --build

# Option B: Mit custom Port und Data-Dir
PAPERCLIP_PORT=3100 PAPERCLIP_DATA_DIR=/opt/paperclip/data \
  docker compose -f docker-compose.quickstart.yml up -d
```

Manuel Docker (mehr Kontrolle):
```bash
docker build -t paperclip-local .
docker run --name paperclip \
  -p 3100:3100 \
  -e HOST=0.0.0.0 \
  -e PAPERCLIP_HOME=/paperclip \
  -e ANTHROPIC_API_KEY=sk-ant-... \
  -e PAPERCLIP_DEPLOYMENT_MODE=authenticated \
  -v /opt/paperclip/data:/paperclip \
  paperclip-local
```

Wichtig: Docker-Image enthält bereits claude und codex CLI vorinstalliert!
OpenClaw wird als eigener Container daneben betrieben und via openclaw_gateway Adapter verbunden.

Fur vollständige VPS-Anleitung inkl. Reverse Proxy, SSL, OpenClaw-Integration, docker-compose Prod:
-> references/vps-docker-setup.md laden

---

## Deployment-Modi

| Modus | Auth | Für |
|---|---|---|
| local_trusted | Kein Login | Solo-Dev, lokale Tests |
| authenticated + private | Login | Team via Tailscale/VPN |
| authenticated + public | Login + explizite URL | VPS / Cloud, Internet-facing |

Key Env-Vars für VPS Authenticated Public:
```
HOST=0.0.0.0
PORT=3100
PAPERCLIP_HOME=/paperclip
PAPERCLIP_DEPLOYMENT_MODE=authenticated
ANTHROPIC_API_KEY=sk-ant-...
PAPERCLIP_SECRETS_MASTER_KEY=<32-byte-base64>
```

---

## REST API — Schnellreferenz

Base URL: http://localhost:3100/api
Auth: Authorization: Bearer <token>
Mutationen im Heartbeat: X-Paperclip-Run-Id: {runId} Header Pflicht!

Key Endpoints:
```
GET  /api/agents/me
GET  /api/companies/{id}/dashboard
GET  /api/companies/{id}/issues?assigneeAgentId={id}&status=todo,in_progress
POST /api/issues/{id}/checkout
PATCH /api/issues/{id}
POST  /api/companies/{id}/issues
GET  /api/approvals/{id}
GET  /api/companies/{id}/costs/summary
```

Error Handling:
- 409 -> Task belegt -> NICHT nochmal versuchen, anderen Task wählen
- 422 -> Ungültiger Status-Übergang
- 500 -> Task kommentieren, weitermachen

Für alle Endpoints mit vollständigen Payloads: references/api-endpoints.md laden

---

## CLI Quick Reference

```bash
npx paperclipai onboard --yes
pnpm paperclipai run
pnpm paperclipai run --data-dir ./tmp/dev

pnpm paperclipai context set --api-base http://localhost:3100 --company-id <id>
pnpm paperclipai context set --api-key-env-var-name PAPERCLIP_API_KEY

pnpm paperclipai issues list --status in_progress --company-id <id>
pnpm paperclipai agents list --company-id <id> --json
pnpm paperclipai activity --company-id <id> --limit 50
pnpm paperclipai secrets set MY_KEY=value --company-id <id>
pnpm paperclipai health && pnpm paperclipai diagnose
```

---

## Company & Org aufbauen

```
1. New Company -> Name + Beschreibung
2. Goal setzen -> spezifisch & messbar
3. CEO-Agent (claude_local, gutes Budget, klares Prompt-Template)
4. Org-Chart:
   CEO -> CTO -> Dev-Agents (claude_local)
              -> QA-Agent (process oder claude_local)
       -> CMO -> Content-Agent (claude_local)
              -> SEO-Agent (http)
5. Budget: Company-Limit + per-Agent-Limit (Alert 80%, Auto-Pause 100%)
6. Initial Tasks zuweisen
7. Heartbeats aktivieren -> los!
```

Gutes CEO-Prompt-Template:
```
Du bist {{agent.name}}, CEO von {{company.name}}.
Aufgabe: Überprüfe Company-Status, priorisiere wichtigste Tasks,
delegiere an Reports, stelle sicher dass alle Agenten auf das Ziel ausgerichtet sind.
Nutze das Heartbeat-Protokoll. Folge der Paperclip-Skill-Dokumentation.
```

---

## Skills für Agenten schreiben

```
skills/my-skill/
  SKILL.md           # name + description Frontmatter + Inhalt
  references/        # Optional: Zusatzdokumentation
```

Frontmatter:
```yaml
---
name: my-skill
description: >
  Routing-Logik: Wann der Agent diesen Skill nutzen soll.
  Use when: ... Don't use when: ...
---
```

Best Practices:
- Description als Routing-Entscheidung schreiben, nicht als Marketing
- Konkrete API-Calls und Befehle > Prosa
- Ein Skill = eine Verantwortlichkeit
- Details in references/ auslagern

---

## Dashboard — Was überwachen

- Blocked Tasks -> sofortige Aufmerksamkeit (Kommentare lesen, reassignen/unblockieren)
- Budget-Auslastung -> bei >80% Budget erhöhen oder repriorisieren
- Stale Work -> lange in_progress ohne Kommentare -> Run-History auf Fehler prüfen
- Dashboard API: GET /api/companies/{id}/dashboard

---

## Use Cases & Einstiegsempfehlung

Für priorisierte Use Cases, Bewertung nach Komplexität/Nutzen und konkretes Starterpaket:
-> references/use-cases.md laden

---

## Referenz-Dateien (bei Bedarf laden)

| Datei | Inhalt |
|---|---|
| references/vps-docker-setup.md | VPS-Setup, Nginx, SSL, OpenClaw-Integration, Prod docker-compose |
| references/adapters-deep.md | Alle Adapter im Detail + Custom Adapter entwickeln |
| references/security.md | Auth, Secrets, Env-Vars, Deployment-Security |
| references/api-endpoints.md | Alle Endpoints mit vollständigen Payloads |
| references/troubleshooting.md | Häufige Fehler & Lösungen |
| references/use-cases.md | Use Cases, Bewertung, Starterpaket |

Docs: https://docs.paperclip.ing | GitHub: https://github.com/paperclipai/paperclip
