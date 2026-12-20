// A group's shared login: one token for the whole group (e.g. "Family": relatives without an
// account of their own, or Home Assistant). It sees only groups/<id>/ and schema/ (not family.md).
// Run with: node --test scripts/llmwiki-family-login.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const { setup, FAMILY, Bridge, ymd } = require("./family-harness.cjs");
const { normalizeRegistry, resolvePath, toVirtual, principalFor } = Bridge.helpers;

const famWith = (login) => ({
  ...FAMILY,
  groups: [
    { id: "family", name: "Family", members: ["wizard", "sam"], ...(login ? { login } : {}) },
    { id: "us", name: "Wizard & Sam", members: ["wizard", "sam"] },
  ],
});
const NOTES = {
  "groups/family/wiki/3-resources/Thanksgiving.md": "Thanksgiving at Grandma's, bring pie.\n",
  "groups/us/wiki/1-projects/Ring.md": "The ring is hidden in the sock drawer.\n",
  "household/parents/Gifts.md": "Bike for Robin.\n",
};

test("family login: a group token sees only its own folder and schema/", () => {
  const reg = normalizeRegistry(famWith());
  const p = principalFor({ kind: "group", id: "family" }, reg);
  assert.equal(p.kind, "group");
  assert.equal(p.write, false, "read only by default");
  assert.deepEqual(resolvePath("wiki/3-resources/Thanksgiving.md", p), { real: "groups/family/wiki/3-resources/Thanksgiving.md", write: false });
  assert.deepEqual(resolvePath("groups/family/wiki/x.md", p), { real: "groups/family/wiki/x.md", write: false });
  assert.deepEqual(resolvePath("schema/agents.md", p), { real: "schema/agents.md", write: false });
  for (const bad of ["household/wiki/3-resources/RaidLab.md", "household/parents/Gifts.md", "people/sam/profile.md", "groups/us/wiki/1-projects/Ring.md", "groups", "schema/family.md"]) {
    assert.ok(resolvePath(bad, p).error, `${bad} must be refused`);
  }
  assert.equal(toVirtual("groups/family/wiki/3-resources/Thanksgiving.md", p), "wiki/3-resources/Thanksgiving.md");
  for (const hidden of ["household/wiki/3-resources/RaidLab.md", "people/sam/profile.md", "groups/us/wiki/1-projects/Ring.md", "schema/family.md", "GRAPH.md"]) {
    assert.equal(toVirtual(hidden, p), null, hidden);
  }
  assert.equal(principalFor({ kind: "group", id: "nope" }, reg), null, "a token for a group that's gone opens nothing");
  assert.equal(principalFor({ kind: "group", id: "family" }, normalizeRegistry(famWith("write"))).write, true);
});

test("family login: read-only by default; its write tools are hidden and refused", async () => {
  const { call, rpc, vault } = setup(NOTES, famWith());
  const list = await rpc("t-family", { jsonrpc: "2.0", id: 1, method: "tools/list" });
  const names = list.result.tools.map((t) => t.name);
  assert.ok(names.includes("note_read") && names.includes("query_wiki"));
  assert.ok(!names.includes("memory_log") && !names.includes("note_write") && !names.includes("conversation_log"), names.join(","));
  assert.match((await call("t-family", "note_read", { path: "wiki/3-resources/Thanksgiving.md" })).text, /bring pie/);
  const w = await call("t-family", "memory_log", { text: "x" });
  assert.ok(w.error);
  assert.match(w.text, /only reads/);
  assert.ok(!vault.store.has(`groups/family/daily/${ymd(new Date())}.md`));
  const root = JSON.parse((await call("t-family", "notes_list", { path: "" })).text).files;
  assert.deepEqual(root.sort(), ["schema/", "wiki/"], "no household/, people/ or other groups at the root");
});

test("family login: search, whoami, context_for and family_members never show the Household or a person", async () => {
  const { call } = setup(NOTES, famWith());
  assert.match((await call("t-family", "notes_search", { query: "pie" })).text, /Thanksgiving/);
  for (const q of ["PETG", "sock drawer", "Bike", "Shared with the family", "Sews"]) {
    assert.match((await call("t-family", "notes_search", { query: q })).text, /Nothing you can see/, q);
  }
  const who = (await call("t-family", "whoami")).text;
  assert.match(who, /^You are acting for: Family \(group, id family\)\./);
  assert.match(who, /household\/ and every person's notes aren't in your view/);
  assert.doesNotMatch(who, /Wizard & Sam/);
  assert.ok((await call("t-family", "context_for", { person: "Sam" })).error, "can't look up a person");
  assert.doesNotMatch((await call("t-family", "context_for")).text, /Household today|Sews|homelab/);
  const fm = (await call("t-family", "family_members")).text;
  assert.doesNotMatch(fm, /Samantha|Sammy|Sews|omi/i, "no aliases, Omi names or profiles");
  assert.match((await call("t-family", "who_is", { name: "Sammy" })).text, /can't look people up/);
  const graph = await call("t-family", "graph_report");
  assert.doesNotMatch(graph.text, /RaidLab|Ring|Wedding/);
});

test("family login: with login: write it writes only its own folder (Home Assistant, relatives)", async () => {
  const { call, vault } = setup(NOTES, famWith("write"));
  const day = ymd(new Date());
  const r = await call("t-family", "memory_log", { text: "Mom asked for the pie recipe" });
  assert.ok(!r.error, r.text);
  assert.match(vault.store.get(`groups/family/daily/${day}.md`), /pie recipe/);
  assert.ok((await call("t-family", "memory_log", { text: "x", person: "household" })).error);
  assert.ok((await call("t-family", "memory_log", { text: "x", person: "Sam" })).error);
  assert.ok((await call("t-family", "memory_log", { text: "x", person: "us" })).error);
  assert.ok(!(await call("t-family", "note_write", { path: "wiki/3-resources/Recipes.md", content: "Pie." })).error);
  assert.ok(vault.store.has("groups/family/wiki/3-resources/Recipes.md"));
  assert.ok((await call("t-family", "note_write", { path: "household/wiki/x.md", content: "x" })).error);
  const c = await call("t-family", "conversation_log", { title: "Kitchen chat", shared: true, segments: [{ text: "Dinner at six", person: "Sam" }] });
  assert.ok(!c.error, c.text);
  const filed = [...vault.store.keys()].filter((k) => k.includes("Kitchen chat"));
  assert.equal(filed.length, 1, filed.join(","));
  assert.ok(filed[0].startsWith("groups/family/raw/sources/"), "never into people/ or household/");
  assert.ok((await call("t-family", "conversation_log", { title: "y", group: "us", segments: [{ text: "hi", person: "Sam" }] })).error);
});
