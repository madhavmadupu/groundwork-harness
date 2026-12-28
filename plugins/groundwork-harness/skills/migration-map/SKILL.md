---
name: migration-map
description: For users coming from Google Antigravity. Maps Antigravity tools, workflows and customizations (update_steps, invoke_subagent, run_workflow, swarm, schedule, sidecars, generative_ui, GEMINI.md rules, hooks.json) to their Claude Code equivalents. Use when a request, doc or habit refers to an Antigravity concept. Don't use for general Claude Code questions.
---
# Antigravity → Claude Code mapping

Groundwork Harness is independent and not affiliated with or endorsed by Google.
Tool names differ between the CLI and the desktop app; use whichever the session offers.
| Antigravity | Claude equivalent |
|---|---|
| `read_file`, `list_resources` | `Read`, `Glob`, `Grep` |
| `write_file`, `edit_file` | `Write`, `Edit` |
| `run_command`, `manage_task` | `Bash` / `PowerShell` (with `run_in_background`) |
| `search_web` | `WebSearch` / `WebFetch` |
| `ask_question` | `AskUserQuestion` |
| `update_steps` | the session's task list (`TodoWrite` in the CLI; the plan list in the desktop app) |
| `update_focus` | not needed — the UI shows activity |
| `invoke_subagent`, `define_subagent` | the `Agent` tool with `subagent_type`; custom types in `~/.claude/agents/*.md` |
| `send_message` to an agent | `SendMessage` to a running agent/teammate |
| `run_workflow` | Claude dynamic workflows (JavaScript: `agent()`, `parallel()`, `pipeline()`, `phase()`); saved scripts in `~/.claude/workflows/`, manage with `/workflows` |
| `swarm` | Agent teams (enabled via `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS`); see `/teamwork` |
| `schedule` (timer/cron) | `/loop`, `/schedule` (cloud), or the desktop app's scheduled tasks |
| Automations (sidecars) | `/schedule` or desktop scheduled tasks — new ones must be confirmed by the user before they run |
| `generative_ui` / `<agent-embed>` | inline widgets (visualize tool) or a published Artifact; design rules and tokens in the `ui-artifacts` skill |
| App theme tokens, Docs/Slides style guides | `ui-artifacts` skill (ships its own light/dark token block) |
| `call_mcp_tool` | MCP tools exposed as `mcp__<server>__<tool>` |
| Rules (`GEMINI.md`, `.agents/rules`) | `CLAUDE.md` hierarchy + `~/.claude/rules/*.md` (`paths:` frontmatter) |
| Hooks (`hooks.json`) | `hooks` in `~/.claude/settings.json` |
| Marketplace / plugins | `/plugin` |
