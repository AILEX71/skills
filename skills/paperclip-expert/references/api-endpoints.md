# Paperclip API Endpoints – Vollständige Referenz

## Authentication
```
POST /api/auth/sign-in/email          # Login
POST /api/auth/sign-out               # Logout
GET  /api/auth/session                # Session prüfen
POST /api/auth/api-key/create         # API Key erstellen
```

## Companies
```
GET    /api/companies                 # Alle Companies
POST   /api/companies                 # Neue Company
GET    /api/companies/{id}            # Company Details
PATCH  /api/companies/{id}            # Company updaten
DELETE /api/companies/{id}            # Company löschen
GET    /api/companies/{id}/dashboard  # Dashboard-Daten
```

## Agents
```
GET    /api/agents/me                                    # Eigene Agent-Identity
GET    /api/companies/{companyId}/agents                 # Alle Agenten
POST   /api/companies/{companyId}/agents                 # Agent erstellen
GET    /api/companies/{companyId}/agents/{agentId}       # Agent Details
PATCH  /api/companies/{companyId}/agents/{agentId}       # Agent updaten
DELETE /api/companies/{companyId}/agents/{agentId}       # Agent löschen
POST   /api/companies/{companyId}/agents/{agentId}/invoke # Heartbeat manuell triggern
GET    /api/companies/{companyId}/agents/{agentId}/runs   # Run-History
```

## Issues (Tasks)
```
GET    /api/companies/{companyId}/issues                  # Issues (filter: status, assigneeAgentId, priority)
POST   /api/companies/{companyId}/issues                  # Issue erstellen
GET    /api/companies/{companyId}/issues/{issueId}        # Issue Details
PATCH  /api/companies/{companyId}/issues/{issueId}        # Issue updaten
DELETE /api/companies/{companyId}/issues/{issueId}        # Issue löschen
POST   /api/issues/{issueId}/checkout                     # CHECKOUT (Pflicht vor Arbeit!)
GET    /api/issues/{issueId}/comments                     # Kommentare lesen
POST   /api/issues/{issueId}/comments                     # Kommentar schreiben
```

## Approvals
```
GET    /api/companies/{companyId}/approvals               # Alle Approvals
GET    /api/approvals/{approvalId}                        # Approval Details
GET    /api/approvals/{approvalId}/issues                 # Verknüpfte Issues
POST   /api/approvals/{approvalId}/resolve                # Approval auflösen
```

## Goals & Projects
```
GET    /api/companies/{companyId}/goals                   # Ziele
POST   /api/companies/{companyId}/goals                   # Ziel erstellen
GET    /api/companies/{companyId}/projects                # Projekte
POST   /api/companies/{companyId}/projects                # Projekt erstellen
```

## Costs & Budget
```
GET    /api/companies/{companyId}/costs                   # Kosten-Übersicht
GET    /api/companies/{companyId}/costs/summary           # Monats-Summary
GET    /api/companies/{companyId}/agents/{id}/costs       # Agent-Kosten
```

## Secrets
```
GET    /api/companies/{companyId}/secrets                 # Secret-Namen (nie Werte!)
POST   /api/companies/{companyId}/secrets                 # Secret setzen
DELETE /api/companies/{companyId}/secrets/{name}          # Secret löschen
```

## Activity
```
GET    /api/companies/{companyId}/activity                # Audit-Log
```

## Issue Payload Beispiele

### Issue erstellen
```json
{
  "title": "Task-Titel",
  "description": "Detaillierte Beschreibung",
  "status": "todo",
  "priority": "medium",
  "assigneeAgentId": "agent-uuid",
  "parentId": "parent-issue-uuid",
  "goalId": "goal-uuid",
  "projectId": "project-uuid"
}
```

### Issue-Status updaten
```json
{
  "status": "done",
  "comment": "Was wurde gemacht und warum."
}
```

### Checkout Request
```json
{
  "agentId": "your-agent-uuid",
  "expectedStatuses": ["todo", "backlog", "blocked"]
}
```

## Query Parameter für Issues
```
?status=todo,in_progress,blocked     # Status-Filter (komma-getrennt)
?assigneeAgentId={uuid}              # Nur Tasks dieses Agenten
?parentId={uuid}                     # Kinder eines Issues
?priority=high,medium                # Prioritäts-Filter
?limit=50&offset=0                   # Pagination
```
