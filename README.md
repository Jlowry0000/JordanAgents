# Copilot agent bundle

A portable set of **GitHub Copilot custom agents** (VS Code Copilot harness)
ported from the OpenCode agents of the same name. Everything here is plain
Markdown (plus two small JSON config files and one Node hook script) — copy it
where you need it.

## What's in here

```
.github/
├── agents/
│   ├── delivery-lead.agent.md      # orchestrator — plans, routes, gates; does not implement
│   ├── senior-engineer.agent.md    # implements code changes
│   ├── security-lead.agent.md      # security review + docs, gates changes
│   ├── qa-lead.agent.md            # testing, edge cases, browser + a11y checks
│   └── ui-lead.agent.md            # UI/UX + WCAG 2.1 AA
├── skills/
│   ├── delivery/                   # routing matrix, handoff, gates, status report, Notion schema
│   ├── secure-coding/              # security/efficiency/maintainability checklists
│   ├── security-docs/              # standard security documentation set
│   ├── testing-playbook/           # test plans, cases, bug reports, edge cases
│   ├── frontend-accessibility/     # WCAG 2.1 AA checklist, ARIA, ACR templates
│   ├── deliver/                    # /deliver      (on-demand)
│   ├── qa-run/                     # /qa-run       (on-demand)
│   ├── ui-review/                  # /ui-review    (on-demand)
│   └── security-review/            # /security-review (on-demand)
├── hooks/
│   ├── pre-tool-guard.json         # preToolUse hook config
│   └── scripts/guard.cjs           # denies .env reads/edits + dangerous shell commands
└── (repo root)
    └── .mcp.json                   # Notion MCP server
```

## Install

Pick one (or both). The files do not sync — keep one copy active per location.

### A. Per-repository (shared with your team)

Copy the whole `.github/` folder and `.mcp.json` to the root of the repository:

```
<repo>/.github/agents/*.agent.md
<repo>/.github/skills/**
<repo>/.github/hooks/**
<repo>/.mcp.json
```

Commit them. Teammates using the VS Code Copilot harness get the agents in the
**Agent** dropdown.

### B. User-level (available in every repo, not shared)

```
~/.copilot/agents/    ← copy .github/agents/*.agent.md here
~/.copilot/skills/    ← copy .github/skills/* here
~/.copilot/mcp-config.json  ← adapt .mcp.json for user scope
```

Note: Copilot's user skill/agent folders take the **contents**, not a `.github`
prefix. Hooks at user scope go in `~/.copilot/hooks/`.

## Use

1. Open a folder in VS Code and select the **Copilot** harness.
2. **Chat: Open Customizations → Agents** — confirm the five agents list with no
   file errors.
3. Choose an agent from the **Agent** dropdown, or invoke a skill with `/`:
   `/deliver`, `/qa-run`, `/ui-review`, `/security-review`.

## Notes & caveats

- **Permissions.** Copilot has no `ask`/`deny`/path-glob permissions. Boundaries
  are enforced by (a) each agent's `tools` list — notably `delivery-lead` has no
  `edit` or `execute` — and (b) the `preToolUse` guard hook. Instructions alone
  are guidance, not a boundary.
- **Agent handoffs.** `delivery-lead` uses the `request_agent_handoff` tool. This
  requires `chat.agentHost.handoffs.enabled` to be on in VS Code settings.
- **Skills.** The five playbook skills load automatically (by description); the
  four command-skills are on-demand (`disable-model-invocation: true`).
- **MCP / Notion.** `.mcp.json` uses the `mcpServers` key (portable Copilot
  format). If your VS Code expects `servers` (the `.vscode/mcp.json` format),
  adjust the key. The Notion server is remote HTTP and will prompt for OAuth
  sign-in on first use. If you don't use Notion, drop the `Notion/*` entries from
  `delivery-lead.agent.md`'s `tools` and delete `.mcp.json`.
- **Hook format.** The guard uses the documented Copilot command-hook contract
  (`version: 1`, `preToolUse`, JSON on stdin). It fails open on malformed input.
- **Missing supporting agents.** The OpenCode versions also referenced
  `security-reviewer`, `security-auditor`, `document-writer`,
  `solution-architect`, `code-commenting`, and `explore`. Those are not included
  here; each agent carries a note describing the substitution to use until you
  port them.
- **Target.** Files set `target: github-copilot` so VS Code validates them
  against the Copilot schema (this is what enables the `skills:` field).
