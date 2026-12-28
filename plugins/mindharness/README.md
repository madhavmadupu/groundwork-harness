# Mindharness

A disciplined working harness for Claude Code. It makes Claude plan in proportion to the task, gather evidence before changing code, delegate noisy work to focused subagents, and verify before it claims success, reporting each check as passed, failed or not run.

Inspired by the working style of agent IDEs such as Google Antigravity. Mindharness is an independent project and is not affiliated with or endorsed by Google.

## What it does to your sessions
- **Adds a `Mindharness` output style; turn it on yourself.** The operating rules live in [`output-styles/mindharness.md`](output-styles/mindharness.md). Choose it with `/output-style` or `"outputStyle": "mindharness:Mindharness"` in `~/.claude/settings.json`. Claude Code's own coding instructions are kept while it is on. The skills, commands and agents work with any output style.
- No hooks, no scripts, no network access, no credentials, and nothing written outside your project unless you ask.

## What's inside
| Part | What it does |
|---|---|
| `output-styles/mindharness.md` | The operating rules: proportional planning, operating loop, autonomy limits, delegation, path rules for tests and UI |
| `skills/deliver` | `/mindharness:deliver`: acceptance checks → smallest change → evidence for each check |
| `skills/migration-map` | Maps Antigravity concepts to Claude Code equivalents; loads only when relevant |
| `skills/ui-artifacts` | Design rules and a light/dark token template for HTML pages and artifacts, plus a render-look-fix loop for decks and documents |
| `commands/` | `/goal`, `/boost`, `/teamwork`, `/browser` |
| `agents/` | `research`, `planner`, `executor`, `verifier`, `evidence-reviewer`, `browser` (the browser agent needs a Playwright MCP server) |
| `app/claude-app-instructions.md` | Equivalent instructions for regular claude.ai chats: paste into Settings → Profile or a Project's instructions |

## Optional add-ons
Available from the GitHub marketplace below, not from the plugin directory:
- `mindharness-verify-gate` adds a `Stop` hook that enforces the verify-before-stop rule.
- `mindharness-learn` adds `/learn`, which saves a correction to `~/.claude/CLAUDE.md` for future sessions.

## Install from GitHub
```
claude plugin marketplace add madhavmadupu/groundwork-harness
claude plugin install mindharness@mindharness
```
Agent teams (used by `/teamwork` for long-lived parallel work) need `"env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" }` in `~/.claude/settings.json`.

## License
MIT — see [LICENSE](../../LICENSE).
