---
description: Persist a correction to this machine's global memory (~/.claude/CLAUDE.md)
argument-hint: <correction or preference>
---

Persist this correction so it applies to all future work: $ARGUMENTS

Do this:
1. Read `~/.claude/CLAUDE.md` (this machine's user memory; it is not synced by the plugin).
2. Append the rule under a `## Learned corrections` section (create it if missing), as a single crisp bullet, with today's date.
3. Do not duplicate an existing rule; refine it instead.
4. Confirm in one line what was saved.
