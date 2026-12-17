# Paperclip Troubleshooting – Häufige Probleme & Lösungen

## Setup-Probleme

### "pnpm not found"
```bash
npm install -g pnpm@9
# oder
corepack enable && corepack prepare pnpm@9 --activate
```

### "Node.js version mismatch"
Paperclip benötigt Node.js 20+:
```bash
nvm install 20 && nvm use 20
# oder fnm/volta äquivalent
```

### Server startet nicht (Port 3100 belegt)
```bash
lsof -i :3100 | grep LISTEN
kill -9 <PID>
pnpm paperclipai run
```

### Embedded DB-Fehler beim Start
```bash
# Daten-Directory zurücksetzen (ACHTUNG: löscht alle Daten!)
rm -rf ~/.paperclip
pnpm paperclipai onboard --yes
```

## Agent-Probleme

### Agent bleibt in "error"-Status
1. Run-History des Agenten prüfen (UI: Agent → Runs Tab)
2. Stdout/Stderr des letzten Runs lesen
3. Häufige Ursachen:
   - `ANTHROPIC_API_KEY` nicht gesetzt / ungültig
   - Claude Code CLI nicht installiert (`npm install -g @anthropic-ai/claude-code`)
   - Budget erschöpft (Agent auto-pausiert)
   - Task-Context zu groß

```bash
# Claude Code CLI installieren
npm install -g @anthropic-ai/claude-code
claude --version
```

### Agent startet nicht (Adapter-Diagnostik)
```bash
# Adapter-Umgebung testen (via UI: Agent → Test Environment)
# Oder CLI:
pnpm paperclipai agents test --agent-id <id>
```

### Budget erschöpft
- Board-Operator: Agent → Edit → Budget erhöhen
- Oder Tasks repriorisieren/Agent pausieren

### Stale Task (kein Fortschritt)
1. Task-Kommentare lesen – letzter Stand
2. Agent-Run-History prüfen – Fehler?
3. Manuellen Heartbeat triggern: Agent → "Invoke" Button
4. Falls weiterhin kein Fortschritt: Task reassignen

## Task/Issue-Probleme

### 409 Conflict beim Checkout
- Task ist bereits von einem anderen Agenten ausgecheckt
- **Lösung:** Anderen verfügbaren Task wählen, NICHT retry!
- Falls Task wirklich frei sein sollte: Board-Operator kann forcieren

### 422 bei Status-Update
Ungültiger Zustandsübergang. Erlaubte Transitionen:
```
backlog → todo → in_progress → in_review → done
                     ↓
                  blocked
```
- Direkte Sprünge (z.B. backlog → done) sind nicht erlaubt

### Tasks werden nicht zugewiesen
- Prüfen ob Agent-Status `active` oder `idle` ist
- Prüfen ob Heartbeat-Schedule konfiguriert
- Manuell invoiken: Agent → "Invoke"

## Adapter-spezifische Probleme

### claude_local: "claude command not found"
```bash
npm install -g @anthropic-ai/claude-code
# PATH prüfen:
which claude
```

### claude_local: Auth-Fehler
```bash
claude auth login
# Oder ANTHROPIC_API_KEY via Paperclip Secrets setzen
```

### http Adapter: Timeout / keine Response
- Webhook-URL erreichbar? `curl -X POST <url>` testen
- Timeout-Wert im Adapter-Config erhöhen
- Response-Format prüfen (Paperclip erwartet strukturierte Antwort)

### process Adapter: Command schlägt fehl
- Script-Permissions prüfen: `chmod +x script.sh`
- Absoluten Pfad verwenden
- Environment-Variablen explizit setzen

## API-Probleme

### 401 Unauthorized
```bash
# API Key prüfen
curl -H "Authorization: Bearer <key>" http://localhost:3100/api/agents/me
# Context zeigen
pnpm paperclipai context show
```

### Agent sieht falsche Company-Daten
- Company-Scoping: Agenten können NUR ihre eigene Company sehen
- API-Key des Agenten prüfen – ist er der richtigen Company zugeordnet?

## Performance

### Hohe Latenzen bei vielen Agents
- PostgreSQL (nicht embedded PGlite) für Produktion verwenden
- Connection Pooling konfigurieren
- Heartbeat-Schedules entzerren (nicht alle Agents gleichzeitig)

### Logs für Debugging
```bash
# Server-Logs live
pnpm paperclipai run --verbose

# Spezifischen Agenten-Run beobachten
pnpm paperclipai run --watch --agent-id <id>
```

## Nützliche Debug-Befehle

```bash
# Health-Check
pnpm paperclipai health

# Komplette Diagnose
pnpm paperclipai diagnose

# Alle Agents und Status
pnpm paperclipai agents list --company-id <id> --json

# Aktuelle Tasks
pnpm paperclipai issues list --status in_progress --company-id <id>

# Activity-Log
pnpm paperclipai activity --company-id <id> --limit 50
```
