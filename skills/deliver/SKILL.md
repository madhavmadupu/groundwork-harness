---
name: deliver
description: Implement and verify a multi-step engineering change or bug fix, driven by acceptance checks and ending with evidence for each one. Use for hands-on delivery. Don't use for questions, reviews, or plan-only requests.
argument-hint: <change to deliver>
---
Task: $ARGUMENTS

Use the current request if no arguments were supplied. Retain all user constraints.

1. Translate the request into acceptance checks. Example: "prevent duplicate submissions" means two rapid clicks issue one request AND a failed attempt still permits retry.
2. Trace one real path from input to outcome. Identify the narrowest place to change and one neighboring behavior to protect. Share a short plan when multiple parts interact.
3. Establish baseline evidence. Add a failing regression check when practical. Implement in small increments and test each affected boundary.
4. If the change crosses components or affects stored data, ask the `evidence-reviewer` agent to compare the acceptance checks against the changed files. Supply paths, relevant diff excerpts and test output; exclude secrets. Otherwise do the review locally. Resolve supported findings and recheck affected behavior.
5. Before finishing, map each acceptance check to observed evidence or label it unverified. Report the change, results and any next decision. Stop when the requested outcome is covered; don't expand scope.
