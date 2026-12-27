# agy-harness

Google Antigravity's way of working, packaged as a Claude Code plugin: proportional planning, evidence-based verification, subagent delegation, and a gate that stops Claude from ending a turn with unverified code edits.

## What's inside
| Part | What it does |
|---|---|
| `harness/HARNESS.md` | Always-on operating rules, injected at every session start, resume, clear and compact by a `SessionStart` hook |
| `hooks/verify_gate.js` | `Stop` hook: if code was edited and nothing ran afterwards (command, browser check, or `verifier`/`browser` subagent), Claude must verify or say "not run" once before stopping. Fails open. |
| `output-styles/antigravity.md` | Terse, plan-proportional, verification-first style. Forced on while the plugin is enabled. |
| `skills/deliver` | `/agy-harness:deliver` — acceptance checks → smallest change → evidence per check |
| `skills/agy-mapping` | Antigravity → Claude tool/workflow mapping, loaded only when needed |
| `commands/` | `/goal`, `/boost`, `/teamwork` (also covers swarm/agent teams), `/learn`, `/browser` |
| `agents/` | `research`, `planner`, `executor`, `verifier`, `evidence-reviewer`, `browser` (`browser` needs a Playwright MCP server) |
| `app/claude-app-instructions.md` | Text for claude.ai chats; paste it into Settings → Profile preferences or a Project's instructions |

## Install
On any machine with Claude Code:
```
claude plugin marketplace add madhavmadupu/agy-harness
claude plugin install agy-harness@agy-harness
```
or inside a session: `/plugin marketplace add madhavmadupu/agy-harness`, then `/plugin install agy-harness@agy-harness`. Requires `node` on PATH for the hooks.

**Cloud sessions (claude.ai/code):** add the marketplace at claude.ai/customize/plugins. Plugins installed on your computer don't reach cloud sessions.

**Agent teams:** set `"env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" }` in `~/.claude/settings.json` on each machine. Plugins can't set it.

## Notes
- `/learn` writes to that machine's `~/.claude/CLAUDE.md`; learned corrections don't sync between machines.
- Plugin items are namespaced (`agy-harness:deliver`, agent `agy-harness:verifier`).
- Test locally without installing: `claude --plugin-dir ./agy-harness`.
- Hook tests: `node hooks/verify_gate.test.js`.
