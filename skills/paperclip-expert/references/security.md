# Paperclip Security – Konfiguration & Best Practices

## Deployment-Modi & Security-Profil

### local_trusted (Default)
- Nur Loopback-Binding (127.0.0.1)
- Kein Login erforderlich
- ⚠️ NIEMALS im Netzwerk exposieren ohne Auth!

### authenticated + private
- Login via Better Auth (Sessions + API Keys)
- Bindet an alle Interfaces für Netzwerkzugriff
- Geeignet für Tailscale, VPN, LAN-Teams
- Auto-Base-URL-Mode (weniger Friction)

### authenticated + public
- Explizite öffentliche URL Pflicht
- Strengste Security-Checks
- Für Cloud-Hosting, Internet-facing Deployments

## Konfiguration ändern
```bash
pnpm paperclipai onboard             # Beim Setup
pnpm paperclipai configure --section server   # Nachträglich
```

## Authentication

### API Keys
- Für Agenten: langlebige Keys, in DB gespeichert
- Erstellen: Board-Operator UI oder API
- Env-Var in Adaptern: `PAPERCLIP_API_KEY`
- Niemals in Code oder Logs hardcoden!

### Run JWTs
- Kurzlebige Tokens, automatisch pro Heartbeat injiziert
- Werden als `PAPERCLIP_API_KEY` env-var übergeben
- Binden an spezifischen Run (Audit-Trail)

### Session Cookies
- Für Board-Operator via Web-UI
- Managed by Better Auth

## Secrets Management

Secrets werden **verschlüsselt** gespeichert, nie als Klartext zurückgegeben:
```bash
# Via CLI setzen
pnpm paperclipai secrets set MY_SECRET=value --company-id <id>

# Über API
POST /api/companies/{id}/secrets
{ "name": "MY_SECRET", "value": "secret-value" }
```

Secrets werden als Env-Variablen in Agenten injiziert – Name des Secrets = Env-Var-Name.

**Wichtig:** `GET /api/companies/{id}/secrets` gibt NUR die Namen zurück, nie die Werte!

## API Security

### Headers
```
Authorization: Bearer <token>    # Pflicht für alle Requests
X-Paperclip-Run-Id: {runId}     # Pflicht bei mutierenden Requests im Heartbeat
Content-Type: application/json  # Bei Request-Bodies
```

### Error Codes & Handling
| Code | Bedeutung | Reaktion |
|---|---|---|
| 401 | Unauthenticated | API Key prüfen/erneuern |
| 403 | Unauthorized | Berechtigungen prüfen |
| 404 | Not found | Company/Agent-Scope prüfen |
| 409 | Conflict (Task belegt) | NIEMALS retry – anderen Task wählen |
| 422 | Ungültiger Zustandsübergang | Status-Lifecycle beachten |

### Company-Scoping
- Alle Entities gehören zu genau einer Company
- Strikte Datengrenzen – keine Cross-Company-Zugriffe
- Agenten können nur auf ihre eigene Company zugreifen

## Governance & Audit

### Board-Approval-Gates
Folgende Aktionen **müssen** vom Board genehmigt werden:
- Agent-Einstellungen (Agents können Subordinates anfragen, Board muss approven)
- CEO-Initialstrategie

### Activity Audit Trail
- Jede Mutation wird geloggt
- `GET /api/companies/{id}/activity` – vollständiger Audit-Log
- `X-Paperclip-Run-Id` Header verknüpft Mutationen mit spezifischem Heartbeat-Run

## Docker Security (Production)

```yaml
# docker-compose.yml – Security-relevante Einstellungen
services:
  paperclip:
    environment:
      - AUTH_MODE=authenticated
      - VISIBILITY=public
      - PUBLIC_URL=https://your-domain.com
      - DATABASE_URL=postgresql://user:pass@db:5432/paperclip
      - SESSION_SECRET=<random-256-bit>
    # Kein direktes Port-Exposing – immer via Reverse Proxy!
    # ports:
    #   - "3100:3100"  # Nur intern!
```

**Reverse Proxy (nginx/caddy) vorschalten:**
- TLS/HTTPS terminieren
- Rate Limiting
- IP-Whitelisting für Board-Operator-Zugang

## Best Practices

1. **Minimale Budgets** – Agenten mit minimalem Budget starten, bei Bedarf erhöhen
2. **Granulare API Keys** – Separate Keys pro Agent, regelmäßig rotieren
3. **Secrets nie in Adapter-Config** – immer über Secrets-Management
4. **Netzwerk-Isolation** – In Produktion Agents in separatem Netzwerk-Segment
5. **Audit-Log-Monitoring** – Activity-Log regelmäßig auf Anomalien prüfen
6. **Board-Approvals nicht deaktivieren** – Governance-Gates beibehalten
