---
description: Delegate web UI work to the browser subagent (Antigravity /browser)
argument-hint: <what to do in the browser>
---

Use the browser subagent for: $ARGUMENTS

1. Delegate to the `browser` subagent via the `Agent` tool, with a precise brief (URL, actions, expected result).
2. The subagent uses Playwright MCP tools to navigate and interact.
3. Return what was done, evidence (screenshots/console), and any blockers.
