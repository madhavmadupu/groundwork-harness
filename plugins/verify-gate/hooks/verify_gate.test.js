const fs = require("fs"), path = require("path"), assert = require("assert");
const { decide } = require(process.argv[2] || "./verify_gate.js");
const dir = require("os").tmpdir();
const u = (content, extra = {}) => ({ type: "user", isSidechain: false, message: { role: "user", content }, ...extra });
const a = (...tools) => ({ type: "assistant", isSidechain: false, message: { role: "assistant", content: tools.map(([name, input]) => ({ type: "tool_use", name, input })) } });
const tr = u([{ type: "tool_result", tool_use_id: "x", content: "ok" }]);
function run(entries, extra = {}) {
  const f = path.join(dir, "t.jsonl");
  fs.writeFileSync(f, entries.map((e) => JSON.stringify(e)).join("\n") + "\n{bad json\n");
  return decide({ transcript_path: f, ...extra });
}
const edit = ["Edit", { file_path: "C:/p/app.ts" }];
// 1. edit, no run -> block
assert.equal(run([u("fix it"), a(edit), tr]).decision, "block");
// 2. edit then Bash -> allow
assert.equal(run([u("fix it"), a(edit), tr, a(["Bash", { command: "npm test" }]), tr]), null);
// 3. run then edit -> block (run must come after last edit)
assert.equal(run([u("fix it"), a(["Bash", { command: "ls" }]), tr, a(edit), tr]).decision, "block");
// 4. loop guard
assert.equal(run([u("fix it"), a(edit), tr], { stop_hook_active: true }), null);
// 5. question-only turn -> allow
assert.equal(run([u("what is X?"), a(["Read", { file_path: "C:/p/a.ts" }]), tr]), null);
// 6. markdown-only edit -> allow
assert.equal(run([u("doc"), a(["Write", { file_path: "C:/p/README.md" }]), tr]), null);
// 7. edit in previous turn only -> allow (new prompt resets)
assert.equal(run([u("fix"), a(edit), tr, u([{ type: "text", text: "thanks, explain" }])]), null);
// 8. verifier subagent counts as a run
assert.equal(run([u("fix"), a(edit), tr, a(["Agent", { subagent_type: "verifier", prompt: "check" }]), tr]), null);
// 9. sidechain edits ignored
assert.equal(run([u("fix"), { ...a(edit), isSidechain: true }]), null);
// 10. missing transcript throws (CLI wrapper catches -> exit 0)
assert.throws(() => decide({ transcript_path: path.join(dir, "nope.jsonl") }));
// 11. browser tool after edit counts as a run
assert.equal(run([u("fix"), a(edit), tr, a(["mcp__Claude_Browser__computer", { action: "screenshot" }]), tr]), null);
// 12. browser subagent counts as a run
assert.equal(run([u("fix"), a(edit), tr, a(["Agent", { subagent_type: "browser", prompt: "check" }]), tr]), null);
console.log("all 12 cases pass");
