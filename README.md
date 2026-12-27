# Groundwork Harness

A disciplined working harness for Claude Code. It makes Claude plan in proportion to the task, gather evidence before changing code, delegate noisy work to focused subagents, and verify before it claims success. A small `Stop` hook enforces the last part: if Claude edited code and ran nothing afterwards, it must either run a check or say plainly that verification was not run.

Inspired by the working style of agent IDEs such as Google Antigravity. Groundwork Harness is an independent project and is not affiliated with or endorsed by Google.

## What it does to your sessions
Please read this before installing — the plugin changes every session while it is enabled:

- **Injects instructions at session start.** A `SessionStart` hook adds the operating rules in [`harness/HARNESS.md`](harness/HARNESS.md) (about 8 KB) on startup, resume, `/clear` and compaction.
- **Can block stopping once.** A `Stop` hook reads the session transcript. If a code file was edited this turn and no command, browser check, or `verifier`/`browser` subagent ran afterwards, it asks Claude to verify or report "not run". It blocks at most once per stop and fails open on any error.
- **`/learn` writes to `~/.claude/CLAUDE.md`** on the current machine when you run it.
- **No network access, no telemetry, no credentials.** The hooks only read local files. Requires `node` on your PATH.

## What's inside
| Part | What it does |
|---|---|
| `harness/HARNESS.md` | Operating rules: proportional planning, operating loop, autonomy limits, delegation, path rules for tests and UI |
| `hooks/verify_gate.js` | The verify-before-stop gate described above, with tests in `hooks/verify_gate.test.js` |
| `skills/deliver` | `/groundwork-harness:deliver` — acceptance checks → smallest change → evidence for each check |
| `skills/migration-map` | Maps Antigravity concepts to Claude Code equivalents; loads only when relevant |
| `commands/` | `/goal`, `/boost`, `/teamwork`, `/learn`, `/browser` |
| `agents/` | `research`, `planner`, `executor`, `verifier`, `evidence-reviewer`, `browser` (the browser agent needs a Playwright MCP server) |
| `output-styles/groundwork.md` | Optional terse, verification-first style. Turn it on with `/output-style` |
| `app/claude-app-instructions.md` | Equivalent instructions for regular claude.ai chats: paste into Settings → Profile or a Project's instructions |

## Install
```
claude plugin marketplace add madhavmadupu/groundwork-harness
claude plugin install groundwork-harness@groundwork-harness
```
Or inside a session: `/plugin marketplace add madhavmadupu/groundwork-harness`, then `/plugin install groundwork-harness@groundwork-harness`.

- **Cloud sessions (claude.ai/code):** add the marketplace at claude.ai/customize/plugins.
- **Agent teams** (used by `/teamwork` for long-lived parallel work): set `"env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" }` in `~/.claude/settings.json`. Plugins can't set it for you.

## Development
- Try it without installing: `claude --plugin-dir ./groundwork-harness`
- Validate: `claude plugin validate . --profile directory`
- Hook tests: `node hooks/verify_gate.test.js`

## License
MIT — see [LICENSE](LICENSE).
