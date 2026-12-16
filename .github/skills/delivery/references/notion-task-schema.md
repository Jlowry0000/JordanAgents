# Notion Task Schema

Structure for the tracking page the delivery lead maintains via the Notion MCP
tools (`Notion_*`). One page per effort.

## Page
- **Title:** <goal> — <project/repo>
- **Status:** Not started / In progress / Blocked / Done
- **Owner:** delivery-lead
- **Started / Updated:** dates

## Sections

### Goal
<one or two sentences>

### Workstreams (table)
| # | Objective | Owner | Status | Evidence | Blockers |
| --- | --- | --- | --- | --- | --- |

### Gates (table)
| Gate | Owner | Result | Evidence |
| --- | --- | --- | --- |
| Security | security-lead | | |
| QA | qa-lead | | |
| Accessibility | ui-lead | | |
| Docs | document-writer | | |

### Decisions
<dated list of decisions and rationale>

### Risks
| Risk | Impact | Owner | Mitigation |
| --- | --- | --- | --- |

### Next actions
<checklist with owners>

## Conventions
- Update on every status change (not just at the end).
- Link artifacts (reports, PRs, files) rather than pasting large content.
- Never store secrets, tokens, or PII on the page.
