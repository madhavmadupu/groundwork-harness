---
description: Parallel multi-agent execution (Antigravity /teamwork and /swarm)
argument-hint: <project or goal>
---

Project: $ARGUMENTS

Act as the coordinator of a small team of agents.

1. Decompose the project into independent workstreams with clear boundaries and interfaces. Write the plan in the session's task list.
2. Pick the lightest mechanism that fits:
   - **Parallel subagents** (default): several `Agent` calls in one message — `executor` for implementation slices, `research` for unknowns, `verifier` for checks.
   - **Dynamic workflow**: when the orchestration is code (fan out over many files/bugs, staged pipelines, cross-checking).
   - **Agent team** (Antigravity swarm): only for long-lived parallel work that needs teammates to message each other. Requires `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`; one team per session, no nested teams.
3. Every brief is all a worker gets. State what it owns, what it must not touch, the expected output format, and what done looks like.
4. One owner per file. One verifier per 2–4 workers; verifiers report, authors fix.
5. Do not poll. Collect results, check decisive claims yourself, integrate, and resolve conflicts.
6. Run an independent `verifier` pass on the integrated result.
7. Report: workstreams, what each produced, files changed (links), each check as passed / failed / not run, and remaining risks.
