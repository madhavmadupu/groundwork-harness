# Groundwork Harness marketplace

A disciplined working harness for Claude Code: proportional planning, evidence before action, subagent delegation, and verify-before-claiming-done. Inspired by the working style of agent IDEs such as Google Antigravity; independent and not affiliated with or endorsed by Google.

| Plugin | What it is |
|---|---|
| [`groundwork-harness`](plugins/groundwork-harness/) | The core: operating rules as an opt-in output style, plus `/deliver`, `/goal`, `/teamwork`, `/boost`, `/browser` and six agents. No hooks or scripts. |
| [`groundwork-verify-gate`](plugins/verify-gate/) | Optional `Stop` hook that enforces verify-before-stop after code edits. |
| [`groundwork-learn`](plugins/learn/) | Optional `/learn` command that saves a correction to `~/.claude/CLAUDE.md` for future sessions. |

## Install
```
claude plugin marketplace add madhavmadupu/groundwork-harness
claude plugin install groundwork-harness@groundwork-harness
claude plugin install groundwork-verify-gate@groundwork-harness   # optional
claude plugin install groundwork-learn@groundwork-harness         # optional
```
For cloud sessions (claude.ai/code), add the marketplace at claude.ai/customize/plugins.

## Development
- Try without installing: `claude --plugin-dir plugins/groundwork-harness --plugin-dir plugins/verify-gate --plugin-dir plugins/learn`
- Validate: `claude plugin validate plugins/groundwork-harness --profile directory`
- Hook tests: `node plugins/verify-gate/hooks/verify_gate.test.js`

## License
MIT — see [LICENSE](LICENSE).
