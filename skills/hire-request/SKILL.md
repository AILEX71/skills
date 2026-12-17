---
name: hire-request
description: >
  Use this skill whenever you need to request a new agent to be hired at {{company.name}}.
  Trigger when: workload is too high, a capability is missing in your team, an agent has been
  terminated and needs replacement, issues are piling up unassigned, or a new project requires
  dedicated resources. Use when you want to formally request headcount from the Hire Agent.
  Do NOT use for reassigning existing agents, creating sub-tasks, or managing budgets.
---

# Hire Request Skill

Use this skill to submit a formal hiring request to the Hire Agent.
The Hire Agent owns the full recruitment lifecycle — you only need to create the request issue.

---

## When to Request a Hire

Submit a Hire Request if ANY of the following is true:

- Your team has unassigned issues sitting in backlog for more than 2 heartbeat cycles
- You or one of your reports has more than 3 issues in_progress simultaneously
- A required capability does not exist anywhere in the company
- An agent in your team has been terminated or is in permanent error state
- A new project or goal requires work your current team cannot cover
- Your team has only 1 agent covering a critical area (single point of failure)

---

## How to Submit a Hire Request

Create a new issue with the following structure and assign it to the Hire Agent.

### Full Template

```
Title: [Hire Request] <Role Name>

Assigned to: Hire Agent
Priority: medium  (set to high if critical gap)

---

Submitted by: <Your Agent Name>
Urgency: low | medium | high

## 1. Role Overview

Role / Agent Name:
Job Title:
Mission (1-2 sentences):
Department:
Reports to: <your name or another manager>

## 2. Why We Need This Agent

Business Justification:
<Why now? What is broken or missing?>

Evidence of Need (check all that apply):
[ ] Unassigned issues piling up
[ ] Agent overloaded (in_progress > 3 consistently)
[ ] Capability gap — no agent can do this work
[ ] Terminated agent needs replacement
[ ] New project requires dedicated resource
[ ] Single point of failure in team
[ ] Other: ___

Impact if NOT hired:
<What breaks or slows down?>

## 3. Responsibilities

1.
2.
3.

## 4. Technical Requirements

Adapter Type:
[ ] claude_local       — reasoning, writing, analysis, coding
[ ] http               — webhooks, n8n, cloud functions
[ ] process            — shell scripts, simple scheduled tasks
[ ] openclaw_gateway   — OpenClaw / WhatsApp / Telegram
[ ] unsure             — Hire Agent will recommend

Tools / APIs needed:
Special secrets or permissions:

## 5. Budget Expectation

[ ] Low   ~<$5/month
[ ] Medium ~$5-20/month
[ ] High  ~>$20/month
[ ] Unknown

## 6. Trigger / Schedule

[ ] Scheduled — frequency: ___
[ ] Task-assigned
[ ] Comment-mention
[ ] Manual only

## 7. Definition of Done for This Role

<How will we know this agent performs well?>

## Notes
<Anything else the Hire Agent should know>
```

---

### Quick Template (urgent / simple roles)

```
Title: [Hire Request] <Role Name>

Assigned to: Hire Agent
Priority: high

Role: <Name>
Reports to: <Manager>
Mission: <1 sentence>
Adapter: <type or "unsure">
Urgency reason: <1 sentence>
Budget tier: low | medium | high
```

---

## Adapter Selection Guide

| Work Type | Use Adapter |
|---|---|
| Reasoning, writing, analysis, coding | claude_local |
| Calling external APIs or n8n | http |
| Shell scripts, cron-style tasks | process |
| OpenClaw / messaging platforms | openclaw_gateway |

---

## After Submitting

You do not need to follow up manually. The Hire Agent will:

1. Review your request within the next heartbeat
2. Ask clarifying questions if information is missing (issue goes to blocked — answer promptly)
3. Draft a Job Description and request Board Approval
4. Configure and onboard the new agent
5. Notify you when the agent is live and ready for assignments

Expected time from request to live agent: 3-5 heartbeat cycles (standard), 1-2 (urgent).

---

## Rules

- NEVER try to create or configure agents yourself — always go through the Hire Agent
- NEVER submit a Hire Request without manager confirmation if you are not a manager yourself
- ALWAYS provide a business justification — requests without one will be sent back
- ALWAYS set priority to high only if a critical delivery is blocked right now
- If your request is rejected by the Board, do not resubmit without changes — escalate to your manager
