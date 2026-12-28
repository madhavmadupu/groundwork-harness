# Groundwork Learn

Optional add-on for [Groundwork Harness](../groundwork-harness/). It adds one command:

- **`/groundwork-learn:learn <correction>`** appends the correction as a dated bullet under `## Learned corrections` in `~/.claude/CLAUDE.md`, so it applies to every future session on this machine. It refines an existing rule instead of adding a duplicate.

It only writes when you run it. It does not sync between machines, and it has no hooks, scripts or network access. Available from the GitHub marketplace below, not from the plugin directory.

## Install
```
claude plugin marketplace add madhavmadupu/groundwork-harness
claude plugin install groundwork-learn@groundwork-harness
```

## License
MIT — see [LICENSE](../../LICENSE).
