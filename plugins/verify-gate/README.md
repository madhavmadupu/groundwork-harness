# Groundwork Verify Gate

Optional add-on for [Groundwork Harness](../groundwork-harness/). It adds one `Stop` hook: if Claude edited a code file this turn and nothing ran afterwards (a shell command, a browser check, or a `verifier`/`browser` subagent), the hook asks Claude once to run a relevant check or to say plainly that verification was not run.

- Blocks at most once per stop, and fails open on any error.
- Reads only the local session transcript. No network access, no telemetry.
- Requires `node` on your PATH.

## Install
```
claude plugin marketplace add madhavmadupu/groundwork-harness
claude plugin install groundwork-verify-gate@groundwork-harness
```

## Tests
```
node hooks/verify_gate.test.js
```

## License
MIT — see [LICENSE](../../LICENSE).
