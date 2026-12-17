# Usage guide — Copilot agent bundle

This bundle is a team of **GitHub Copilot custom agents** for the VS Code
Copilot harness, ported from the OpenCode agents of the same name. They are five
specialist roles plus the shared playbooks, slash-command skills, and safety
config that make them work.

You can use **any agent on its own**, or hand a whole task to
`delivery-lead`, which plans the work and routes it to the others.

- **Install / file map:** see [`README.md`](./README.md).
- **Where things live:** agents in `.github/agents/`, skills in `.github/skills/`,
  the guard hook in `.github/hooks/`, the Notion MCP server in `.mcp.json`.

---

## 1. The cast at a glance

| Agent | One-line role | Makes changes? | Tools | Skills loaded |
| --- | --- | --- | --- | --- |
| **delivery-lead** | Orchestrator — plans, routes, gates, reports | **No** (delegates) | read, search, agent, todo, web, `request_agent_handoff`, `Notion/*` | `delivery` |
| **senior-engineer** | Implements code changes | Yes | read, search, edit, execute, agent, web, todo | `secure-coding` |
| **security-lead** | Security review + docs, gates changes | Docs (and fixes via others) | read, search, edit, execute, agent, web, todo | `secure-coding`, `security-docs` |
| **qa-lead** | Finds bugs, edge cases; tests APIs/DB/UI | Tests + docs | read, search, edit, execute, agent, web, todo, `browser/*` | `testing-playbook`, `secure-coding` |
| **ui-lead** | Builds/audits UI to WCAG 2.1 AA | Front-end + docs | read, search, edit, execute, agent, web, todo, `browser/*` | `frontend-accessibility`, `secure-coding` |

> **"Makes changes?" matters.** `delivery-lead` has **no `edit` and no `execute`
> tools at all** — it structurally cannot change code, so it always delegates.
> That is a hard boundary, not just an instruction.

---

## 2. The agents in detail

Each section explains **what it is**, **what it does**, **when to pick it**, and
**how to drive it on its own**.

### 2.1 `delivery-lead` — the orchestrator

- **What it is.** An engineering delivery lead. It coordinates; it does not
  implement.
- **What it does.** Turns a goal into a plan, decomposes it into workstreams with
  owners and acceptance criteria, routes each to the right specialist, runs
  independent workstreams in parallel, enforces the quality gates, tracks the
  effort in Notion, and reports a consolidated result.
- **Use it when** a task spans more than one discipline (e.g. "add SSO": backend
  + security + tests + docs), or you want one accountable owner driving a change
  end to end.
- **Use it individually** by selecting it from the Agent dropdown and giving it a
  goal. It will ask a question only when a decision is genuinely ambiguous. When
  a stage is done it offers handoff buttons (see §5) to move to the next agent.
- **Example prompt:** *"Deliver dark-mode support across the app: plan the
  workstreams, route them, and gate on security, QA, accessibility, and docs."*
- **Routing table it follows:**

  | Workstream | Routed to |
  | --- | --- |
  | Code, logic, backend, data | `senior-engineer` |
  | Security review / risk | `security-lead` |
  | Testing, QA, edge cases | `qa-lead` |
  | UI / UX / accessibility | `ui-lead` |
  | Recon, architecture, narrative docs | default agent (until the supporting agents are added) |

- **Not included:** the OpenCode version also delegated to `security-reviewer`,
  `security-auditor`, `document-writer`, `solution-architect`, `code-commenting`,
  and `explore`. Those are **not** in this bundle yet; each agent carries a note
  describing the substitution to use.

### 2.2 `senior-engineer` — the implementer

- **What it is.** A staff-level software engineer trusted to make real changes
  and be right about them.
- **What it does.** Reads before editing, makes the smallest correct change,
  follows existing patterns, then verifies with the project's tests / linter /
  type checker / security tools and adds tests for new behaviour. It prioritises
  security → correctness → efficiency → maintainability/clarity, naming
  trade-offs when they conflict.
- **Use it when** you need code changed: a feature, a bug fix, a refactor, a
  migration.
- **Use it individually** for any scoped code change. It reports what changed,
  why, how it verified it, and open risks, citing `file:line`.
- **Example prompt:** *"Fix the N+1 query in `reports.py`; add a regression test."*
- **Hands off to** `security-lead` for an independent second pass on
  security-sensitive changes.

### 2.3 `security-lead` — the gatekeeper

- **What it is.** A senior application security lead who takes a hard line:
  insecure or undocumented code does not pass.
- **What it does.** Reviews changes and designs against **OWASP ASVS / Top 10**
  (citing CWE ids), threat-models with STRIDE, traces untrusted input to sinks,
  and drives findings to resolution. It also **owns the security documentation
  set** under `docs/security/` (threat model, risk register, control mapping, and
  more via the `security-docs` skill).
- **Use it when** you need a security review, a threat model, security docs, or a
  sign-off gate before shipping.
- **Use it individually** to review a diff or named files, or to produce/refresh
  security documentation. It reports findings by severity with `file:line`, the
  fix, the required test, and the required doc update, then a verdict
  (block / approve with conditions / approve).
- **Example prompt:** *"Review the new file-upload endpoint and tell me what must
  change before it ships."*
- **Non-negotiables:** no Critical/High finding ships without a documented risk
  acceptance; no secrets anywhere; authorization on every entry point.

### 2.4 `qa-lead` — the tester

- **What it is.** A senior testing & QA engineer who produces reproducible
  evidence, not opinions.
- **What it does.** Recons the system under test, runs the existing suite as a
  baseline, designs cases (happy path, boundaries, negative, edge, concurrency,
  error handling, permissions), executes them, minimises failures, classifies by
  severity, and documents everything under `docs/testing/` — a test report, a
  failure/bug register, and an edge-case register. For UI surfaces it **drives a
  browser** and runs accessibility checks.
- **Use it when** you want a change tested, edge cases probed, or a bug
  reproduced and documented.
- **Use it individually** against a change or a named target. It gives exact
  commands and inputs so anyone can reproduce each finding.
- **Example prompt:** *"Test the new checkout flow across API, DB, and UI; log
  every failure with reproduction steps."*
- **Hands off to** `senior-engineer` for fixes (then re-verifies with a
  regression test) and to `security-lead` for security-class findings.

### 2.5 `ui-lead` — the front-end & accessibility engineer

- **What it is.** A senior UI/UX and accessibility engineer who holds a hard line
  on **WCAG 2.1 Level AA**.
- **What it does.** Audits the current UI in a real browser (Lighthouse, axe,
  keyboard, screen-reader semantics), catalogues issues by WCAG criterion and
  severity with `file:line`, implements fixes (delegating non-UI logic), and
  produces a UI/UX review, an accessibility audit, an ACR/VPAT-style statement,
  component/design-token guidance, an i18n/RTL checklist, and a performance
  budget — under `docs/ui/` and `docs/accessibility/`. Stack-agnostic: React,
  Vue, Svelte, Angular, templates, or plain HTML/CSS/JS.
- **Use it when** you build or change UI, or need an accessibility audit or
  conformance statement.
- **Use it individually** against a page or component. It cites the WCAG success
  criterion and gives a concrete fix with an example.
- **Example prompt:** *"Audit the settings page for WCAG 2.1 AA and fix the
  contrast and focus-order problems."*
- **Hands off to** `senior-engineer` (non-UI logic), `qa-lead` (UI/a11y test
  regression), and `security-lead` (CSP, XSS, client-side auth).

---

## 3. Skills — the shared playbooks

Skills are reusable instruction sets that load **on demand**, keeping context
small. Two kinds ship here:

**Playbook skills (auto-loaded by description).** Referenced by agents via the
`skills:` frontmatter; also invocable by name.

| Skill | Contains | Used by |
| --- | --- | --- |
| `delivery` | routing matrix, workstream plan, handoff contract, gate checklist, status-report template, Notion schema | `delivery-lead` |
| `secure-coding` | security / efficiency / maintainability checklists + review protocol | everyone |
| `security-docs` | the standard security documentation set templates | `security-lead` |
| `testing-playbook` | test plan, test cases, bug report, edge-case register, API/DB/UI/a11y checklists | `qa-lead` |
| `frontend-accessibility` | WCAG 2.1 AA checklist, ARIA patterns, UX heuristics, design tokens, audit/ACR templates | `ui-lead` |

**Slash-command skills (on-demand, `disable-model-invocation: true`).** These
were the OpenCode `/commands`. Type `/` in chat and pick one — each runs its
workflow as the matching agent.

| Command | Runs as | Does |
| --- | --- | --- |
| `/deliver` | `delivery-lead` | Full coordinated delivery: plan → route → gate → report |
| `/qa-run` | `qa-lead` | Test the current change; produce a failure log |
| `/ui-review` | `ui-lead` | Review the current UI change for UX + WCAG 2.1 AA |
| `/security-review` | `security-lead` | Hard-line security review of the current changes |

> Because they set `disable-model-invocation: true`, these four **never fire on
> their own** — you always invoke them explicitly.

---

## 4. How the agents interconnect

The agents share a common protocol so they can be composed in any order.

```
                         ┌───────────────────────┐
        your goal ─────▶ │     delivery-lead     │  plans • routes • gates • reports
                         │  (no edit / execute)  │  tracks in Notion
                         └───────────┬───────────┘
             ┌───────────────┬───────┼───────────────┬───────────────┐
             ▼               ▼       ▼               ▼               ▼
      ┌────────────┐  ┌────────────┐ ┌────────────┐ ┌───────────┐ ┌──────────┐
      │ senior-    │  │ security-  │ │  qa-lead   │ │  ui-lead  │ │ default  │
      │ engineer   │  │ lead       │ │            │ │           │ │ agent *  │
      │ implement  │  │ review/gate│ │ test/verify│ │ UI + a11y │ │ recon/doc│
      └─────┬──────┘  └─────┬──────┘ └─────┬──────┘ └─────┬─────┘ └──────────┘
            │               │              │              │
            └───────────────┴──────────────┴──────────────┘
                     hand off fixes / findings / re-verification
                (* recon, architecture, and narrative docs — pending agents)
```

**The shared protocol**

- **Handoff contract** — every delegation states the goal, scope (and non-goals),
  acceptance criteria, required evidence, and return format.
- **Quality gates (definition of done)** — security, QA, accessibility, build,
  and docs. A change is not "done" until every applicable gate passes; a failing
  gate is routed back and re-verified, never bypassed.
- **Evidence, not opinions** — `file:line`, exact commands, and reproducible
  steps. Findings are ordered by severity and separated from suspicions.

**Typical flow for a feature**

1. `delivery-lead` plans and routes.
2. `senior-engineer` implements and self-verifies.
3. In parallel: `security-lead` reviews, `qa-lead` tests, and (if UI) `ui-lead`
   audits — independent workstreams run concurrently.
4. Fixes loop back to `senior-engineer`; findings are re-verified.
5. `delivery-lead` checks the gates and reports.

**Cross-references to know**

- `senior-engineer` ⇄ `security-lead`: sensitive changes get an independent
  second pass.
- `qa-lead` → `senior-engineer`: bug report in, regression test out; `qa-lead`
  owns re-verification.
- `ui-lead` → `senior-engineer` (non-UI logic), `qa-lead` (a11y regression),
  `security-lead` (CSP/XSS/client-side auth).
- Everyone → `delivery-lead` when a task should be coordinated end to end.

---

## 5. Using agents individually

You don't need `delivery-lead`. Any agent works standalone:

1. Open a folder in VS Code and select the **Copilot** harness.
2. Choose the agent from the **Agent** dropdown (or type `/` for a command-skill).
3. Describe your task. The agent applies its own instructions and tools; you can
   add context with **Add Context**.

**Pick the agent by what you want:**

| You want… | Use |
| --- | --- |
| Code changed / a bug fixed | `senior-engineer` |
| A security review, threat model, or security docs | `security-lead` |
| A change tested, edge cases probed | `qa-lead` |
| UI built or audited for accessibility | `ui-lead` |
| A multi-discipline change driven end to end | `delivery-lead` |

**Handoffs (from `delivery-lead`).** When a stage completes, `delivery-lead` can
call the `request_agent_handoff` tool to offer buttons like *Start
implementation*, *Run QA*, *Security review*, or *Review UI/a11y*. Selecting one
switches the active agent and continues in the same chat. This needs
`chat.agentHost.handoffs.enabled` enabled in VS Code settings.

---

## 6. Safety & configuration

- **Guard hook** (`.github/hooks/pre-tool-guard.json` + `scripts/guard.cjs`) — a
  `preToolUse` hook that **denies reads/edits of real `.env` files** (allowing
  `.env.example`) and **blocks dangerous shell commands** (`rm -rf`, `sudo`,
  force-push, `git reset --hard`, `chmod 777`, `curl | sh`). It reproduces the
  OpenCode permission rules that Copilot can't express with tool lists alone.
- **Tool allow-lists** — each agent's `tools:` line is the primary capability
  boundary. `delivery-lead`'s lack of `edit`/`execute` is the clearest example.
- **Notion MCP** (`.mcp.json`) — powers `delivery-lead`'s task tracking; prompts
  for OAuth on first use. Remove it (and the `Notion/*` entry in
  `delivery-lead.agent.md`) if you don't use Notion.
- **Limits to remember** — Copilot has no `ask`/path-glob permissions; the hook +
  tool lists are the closest equivalent, and instructions are guidance, not a
  boundary. The guard matches `.env` at a path boundary only.

---

## 7. Quick reference

| Task | Agent | Or command |
| --- | --- | --- |
| Coordinate a multi-part change | `delivery-lead` | `/deliver` |
| Implement / fix code | `senior-engineer` | — |
| Security review + docs | `security-lead` | `/security-review` |
| Test / find edge cases | `qa-lead` | `/qa-run` |
| UI + accessibility | `ui-lead` | `/ui-review` |

See [`README.md`](./README.md) for install, file locations, and caveats.
