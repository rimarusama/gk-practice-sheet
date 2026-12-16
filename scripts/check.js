#!/usr/bin/env node
// Validates the questions in index.html. Usage: node scripts/check.js [path/to/index.html]
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = process.argv[2] || path.join(__dirname, "..", "index.html");
const html = fs.readFileSync(file, "utf8");
const problems = [];
const TOPICS = new Set(["his", "pol", "geo", "eco", "sci", "biz", "art", "book", "days", "award", "sport", "org", "gk"]);
const CATS = new Set(["eco", "gov", "intl", "rep", "def", "sci", "sport", "award", "appt", "state", "env"]);

const block = id => {
  const marker = `<script type="application/json" id="${id}">[`;
  const count = html.split(marker).length - 1;
  if (count !== 1) problems.push(`Marker for "${id}" found ${count} times (must be exactly 1): ${marker}`);
  const m = html.match(new RegExp(`<script type="application/json" id="${id}">([\\s\\S]*?)</script>`));
  if (!m) return [];
  try { return JSON.parse(m[1]); } catch (e) { problems.push(`"${id}" is not valid JSON: ${e.message}`); return []; }
};

const bank = block("bank");
const days = block("ca-data");
const ids = new Map();

const checkQ = (q, where) => {
  const tag = q && q.id ? q.id : `(no id) in ${where}`;
  if (!q || !q.id) problems.push(`Missing id in ${where}`);
  else if (ids.has(q.id)) problems.push(`Duplicate id ${q.id}`);
  else ids.set(q.id, true);
  if (!q.q) problems.push(`${tag}: missing question text`);
  if (!Array.isArray(q.o) || q.o.length !== 4) problems.push(`${tag}: needs exactly 4 options`);
  else if (new Set(q.o).size !== 4) problems.push(`${tag}: options must all be different`);
  if (!(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3)) problems.push(`${tag}: "a" must be 0, 1, 2 or 3`);
  if (!/^[SBRM]+$/.test(q.x || "")) problems.push(`${tag}: "x" must use only S, B, R, M`);
  if (JSON.stringify(q).includes("</")) problems.push(`${tag}: text must not contain "</"`);
};

const seenQ = new Map();
bank.forEach(q => {
  checkQ(q, "bank");
  if (!TOPICS.has(q.t)) problems.push(`${q.id}: unknown topic "${q.t}"`);
  if (![1, 2, 3].includes(q.l)) problems.push(`${q.id}: level "l" must be 1 (easy), 2 (medium) or 3 (hard)`);
  const key = String(q.q).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (seenQ.has(key)) problems.push(`${q.id}: same question text as ${seenQ.get(key)}`); else seenQ.set(key, q.id);
});
days.forEach(d => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.id || "")) problems.push(`Current affairs entry has a bad date id: ${d.id}`);
  if (!d.label) problems.push(`Entry ${d.id}: missing label`);
  if (!Array.isArray(d.qs)) { problems.push(`Entry ${d.id}: "qs" must be a list`); return; }
  d.qs.forEach(q => {
    checkQ(q, `entry ${d.id}`);
    if (q.s && !/^https?:\/\//.test(q.s)) problems.push(`${q.id}: source must be a web link`);
    if (q.l !== undefined && ![1, 2, 3].includes(q.l)) problems.push(`${q.id}: level "l" must be 1, 2 or 3 if given`);
    if (!CATS.has(q.c)) problems.push(`${q.id}: current affairs category "c" must be one of ${[...CATS].join(", ")}`);
  });
});
for (let i = 1; i < days.length; i++) if (days[i - 1].id < days[i].id) problems.push(`Entries are not newest first near ${days[i].id}`);

const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((code, i) => { try { new vm.Script(code); } catch (e) { problems.push(`Page script ${i + 1} has a syntax error: ${e.message}`); } });

const perTopic = {};
bank.forEach(q => { perTopic[q.t] = (perTopic[q.t] || 0) + 1; });
const caCount = days.reduce((n, d) => n + (Array.isArray(d.qs) ? d.qs.length : 0), 0);
const perLevel = {};
bank.forEach(q => { perLevel[q.l] = (perLevel[q.l] || 0) + 1; });
console.log(`Static questions: ${bank.length}`, perTopic, "by level", perLevel);
console.log(`Current affairs: ${caCount} questions in ${days.length} entries (newest: ${days[0] ? days[0].label : "none"})`);

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  problems.forEach(p => console.error(" - " + p));
  process.exit(1);
}
console.log("All checks passed.");
