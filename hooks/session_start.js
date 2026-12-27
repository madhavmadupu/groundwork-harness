// SessionStart hook: inject the always-on harness (plugins cannot ship CLAUDE.md).
// Fails open: on any error, print nothing and exit 0.
const fs = require("fs");
const path = require("path");

try {
  const text = fs.readFileSync(path.join(__dirname, "..", "harness", "HARNESS.md"), "utf8");
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: text },
  }));
} catch {}
process.exit(0);
