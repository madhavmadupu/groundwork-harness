// Stop hook: block ending a turn once if code files were edited and no command ran after the last edit.
// Fails open: any error, missing transcript, or stop_hook_active -> allow stop (exit 0, no output).
const fs = require("fs");

const CODE = /\.(py|js|jsx|ts|tsx|mjs|cjs|go|rs|java|kt|swift|c|cc|cpp|h|hpp|cs|rb|php|vue|svelte|astro|css|scss|html|sql|sh|ps1|dart|lua)$/i;
const EDIT_TOOLS = new Set(["Edit", "Write", "MultiEdit", "NotebookEdit"]);
const RUN_TOOLS = new Set(["Bash", "PowerShell", "mcp__terminal__run_in_terminal"]);
const BROWSER = /^mcp__(Claude_Browser|playwright)__/; // browser checks count as verification (see rules/ui.md)

function decide(input) {
  if (!input || input.stop_hook_active) return null;
  const lines = fs.readFileSync(input.transcript_path, "utf8").split("\n");
  const entries = [];
  for (const l of lines) {
    if (!l) continue;
    try {
      const e = JSON.parse(l);
      if ((e.type === "user" || e.type === "assistant") && !e.isSidechain) entries.push(e);
    } catch {}
  }
  // The turn starts at the last real user prompt (not a tool_result carrier).
  let start = 0;
  for (let i = entries.length - 1; i >= 0; i--) {
    const e = entries[i];
    if (e.type !== "user" || e.isMeta) continue;
    const c = e.message && e.message.content;
    if (typeof c === "string" || (Array.isArray(c) && !c.some((b) => b.type === "tool_result"))) { start = i; break; }
  }
  let lastEdit = -1, lastRun = -1, n = 0, edited = "";
  for (const e of entries.slice(start)) {
    if (e.type !== "assistant") continue;
    for (const b of (e.message && e.message.content) || []) {
      if (b.type !== "tool_use") continue;
      n++;
      const inp = b.input || {};
      const file = inp.file_path || inp.notebook_path || "";
      if (EDIT_TOOLS.has(b.name) && CODE.test(file)) { lastEdit = n; edited = file; }
      if (RUN_TOOLS.has(b.name) || BROWSER.test(b.name) || (b.name === "Agent" && ["verifier", "browser"].includes(inp.subagent_type))) lastRun = n;
    }
  }
  if (lastEdit === -1 || lastRun > lastEdit) return null;
  return {
    decision: "block",
    reason: `Code was edited (${edited}) but no command ran afterwards. Run the most relevant check (test, typecheck, build, or a smoke run) and report it, or state plainly that verification was not run and why.`,
  };
}

function main() {
  let raw = "";
  process.stdin.on("data", (d) => (raw += d));
  process.stdin.on("end", () => {
    try {
      const out = decide(JSON.parse(raw));
      if (out) process.stdout.write(JSON.stringify(out));
    } catch {}
    process.exit(0);
  });
}
if (require.main === module) main();
module.exports = { decide, main };
