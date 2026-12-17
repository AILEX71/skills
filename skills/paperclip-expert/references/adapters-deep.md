# Adapter Deep-Dive + Custom Adapter entwickeln

## claude_local — Vollständige Konfiguration

Voraussetzungen:
- claude CLI installiert (npm install -g @anthropic-ai/claude-code)
- ANTHROPIC_API_KEY gesetzt (via Secret-Ref!)

Alle Config-Felder:
```json
{
  "cwd": "/workspaces/my-agent",
  "model": "claude-opus-4-6",
  "promptTemplate": "Du bist {{agent.name}} bei {{company.name}}.\nDeine Rolle: ...\n\nNutze das Paperclip Heartbeat-Protokoll.",
  "env": {
    "ANTHROPIC_API_KEY": { "type": "secret_ref", "secretId": "...", "version": "latest" }
  },
  "timeoutSec": 300,
  "graceSec": 30,
  "maxTurnsPerRun": 20,
  "dangerouslySkipPermissions": false
}
```

Session-Persistenz: Adapter speichert Claude Session-ID nach jedem Heartbeat.
Beim nächsten Wake wird die Session resumed -> Agent erinnert sich an vorherigen Kontext.
Bei geändertem cwd oder unbekannter Session: automatisch neue Session.

Skills-Injection: Temp-Dir mit Symlinks zu skills/, übergeben via --add-dir Flag.

Environment Test Button: prüft claude CLI Verfügbarkeit, cwd, API Key, live Hello-Probe.

Gute Prompt-Templates nach Rolle:
```
CEO:
Du bist {{agent.name}}, CEO von {{company.name}}.
Ziel: {{company.goal}}
Aufgabe: Überprüfe Company-Status, priorisiere Tasks, delegiere an Reports.
Folge dem Paperclip Heartbeat-Protokoll.

Developer:
Du bist {{agent.name}}, Software Engineer bei {{company.name}}.
Fokus: Coding-Tasks, Tests schreiben, Code reviewen.
Arbeite immer im Verzeichnis {{cwd}}. Committe regelmäßig.

Content-Agent:
Du bist {{agent.name}}, Content Creator bei {{company.name}}.
Erstelle hochwertige Inhalte zu den zugewiesenen Tasks.
```

---

## openclaw_gateway — Konfiguration

Verbindet Paperclip mit einer laufenden OpenClaw-Instanz.
OpenClaw ermöglicht Agenten über WhatsApp, Telegram, Discord, SMS etc.

Config:
```json
{
  "url": "http://openclaw:PORT/wake",
  "headers": {
    "Authorization": "Bearer {{openclaw_api_key}}"
  },
  "timeoutSec": 60
}
```

Flow:
1. Paperclip sendet Wake-Payload an OpenClaw Gateway
2. OpenClaw verarbeitet und führt den Agenten aus
3. Agent ruft Paperclip API auf (PAPERCLIP_API_URL + PAPERCLIP_API_KEY)
4. Ergebnis zurück an Paperclip

Docker-Netzwerk: Wenn Paperclip und OpenClaw im selben Docker-Netzwerk: http://openclaw:PORT

---

## http Adapter — Vollständige Konfiguration

Für externe Agents, Cloud Functions, n8n Workflows:

Config:
```json
{
  "url": "https://your-service.com/paperclip-webhook",
  "headers": {
    "Authorization": "Bearer your-webhook-secret",
    "X-Custom-Header": "value"
  },
  "timeoutSec": 30
}
```

Payload den der externe Service empfängt:
```json
{
  "runId": "run-uuid",
  "agentId": "agent-uuid",
  "companyId": "company-uuid",
  "context": {
    "taskId": "issue-uuid",
    "wakeReason": "issue_assigned | issue_comment_mentioned | scheduled | manual",
    "commentId": "comment-uuid"
  }
}
```

Der externe Service muss dann selbst die Paperclip API aufrufen:
- PAPERCLIP_API_URL aus dem Payload oder Config
- API Key: separater long-lived Agent API Key

---

## process Adapter

Für Shell-Scripts, Cron-artige Tasks, einfache Automatisierungen:

Config:
```json
{
  "command": "/opt/scripts/my-agent.sh",
  "args": [],
  "cwd": "/opt/workspaces/process-agent",
  "env": {
    "MY_VAR": "value"
  },
  "timeoutSec": 120
}
```

Das Script empfängt alle PAPERCLIP_* Env-Vars und kann die API aufrufen:
```bash
#!/bin/bash
# Paperclip API aufrufen
curl -s -H "Authorization: Bearer $PAPERCLIP_API_KEY" \
  "$PAPERCLIP_API_URL/agents/me"
```

---

## codex_local / gemini_local / opencode_local

Analog zu claude_local, aber andere CLI-Tools.

codex_local: npm install -g @openai/codex
gemini_local: npm install -g @google/gemini-cli
opencode_local: Unterstützt format "provider/model", z.B. "anthropic/claude-opus-4-6"

---

## Custom Adapter entwickeln

Package-Struktur:
```
packages/adapters/my-adapter/
  package.json
  tsconfig.json
  src/
    index.ts           # Metadaten
    server/
      index.ts
      execute.ts       # Kern-Logik
      parse.ts         # Output-Parsing
      test.ts          # Environment-Diagnose
    ui/
      index.ts
      parse-stdout.ts  # Transcript-Viewer
      build-config.ts  # Form -> adapterConfig
    cli/
      index.ts
      format-event.ts  # Terminal-Output
```

Step 1: index.ts (Metadaten, dependency-free!)
```typescript
export const type = "my_adapter";
export const label = "My Adapter (local)";
export const models = [{ id: "model-a", label: "Model A" }];
export const agentConfigurationDoc = `
Use when: ...
Don't use when: ...
`;
```

Step 2: server/execute.ts (Kern)
```typescript
import { AdapterExecutionContext, AdapterExecutionResult } from "@paperclip/adapter-utils";

export async function execute(ctx: AdapterExecutionContext): Promise<AdapterExecutionResult> {
  const { agent, runtime } = ctx;
  
  // 1. Config lesen (safe helpers nutzen!)
  const cwd = asString(agent.adapterConfig?.cwd, "/tmp");
  
  // 2. Paperclip Env-Vars bauen
  const env = buildPaperclipEnv(agent);
  
  // 3. Prompt rendern
  const prompt = renderTemplate(agent.adapterConfig?.promptTemplate ?? "", { agent });
  
  // 4. Prozess spawnen
  const result = await runChildProcess({ command: "my-cli", args: ["--prompt", prompt], env, cwd });
  
  // 5. Output parsen
  return { success: true, stdout: result.stdout };
}
```

Step 3: server/test.ts (Diagnostik)
```typescript
export async function test(config): Promise<DiagnosticResult[]> {
  const results = [];
  // CLI verfügbar?
  try {
    execSync("my-cli --version");
    results.push({ level: "info", message: "my-cli gefunden" });
  } catch {
    results.push({ level: "error", message: "my-cli nicht gefunden. Installiere: npm install -g my-cli" });
  }
  return results;
}
```

Step 4: In allen 3 Registries registrieren:
- server/src/adapters/registry.ts
- ui/src/adapters/registry.ts  
- cli/src/adapters/registry.ts

Step 5: Skills-Injection (Best Practice: tmpdir + flag):
```typescript
const skillsDir = await mkdtemp("/tmp/paperclip-skills-");
// Symlinks zu skills/ erstellen
// Via CLI-Flag übergeben: --add-dir ${skillsDir}
// Nach Execute aufräumen
```

Security-Regeln:
- Agent-Output als untrusted behandeln (defensiv parsen, nie ausführen)
- Secrets via Env-Vars injizieren, nie im Prompt
- Timeout und Grace-Period immer konfigurieren
