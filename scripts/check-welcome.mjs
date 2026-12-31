import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const url = new URL(process.argv[2] ?? "http://127.0.0.1:3105");
assert.ok(["localhost", "127.0.0.1"].includes(url.hostname), "Use a local preview.");
const session = `record-home-${process.pid}`;
const run = (...args) => execFileSync("agent-browser", ["--session", session, ...args], {
  encoding: "utf8", timeout: 30000,
}).trim();
const disc = ".portfolio-home button[aria-pressed]";
try {
  run("--headed", "false", "open", url.href);
  run("wait", "--load", "networkidle");
  assert.equal(run("get", "count", "#tracks details"), "8");
  run("click", 'nav a[href="#tracks"]');
  run("click", "#tracks details:first-of-type summary");
  run("wait", "--fn", "!!document.querySelector('#tracks details[open] a')");
  run("eval", "window.scrollTo(0, 0)");
  run("click", disc);
  run("wait", "--fn", "!!document.querySelector('#tracks a[href=\"/lab#music\"]')");
  run("wait", "--fn", "!document.querySelector('button[aria-pressed]').getAnimations().some(a=>a.id==='flip')");
  run("press", "Enter");
  run("wait", "--fn", "!!document.querySelector('#tracks details summary')");
  run("set", "viewport", "390", "844");
  run("set", "media", "light", "reduced-motion");
  run("click", "nav button");
  run("wait", "--fn", "document.documentElement.lang === 'id'");
  run("click", disc);
  run("wait", 'button[aria-pressed="true"]');
  assert.equal(run("eval", "document.querySelector('button[aria-pressed]').getAnimations().length"), "0");
  console.log("Record sides, project list, keyboard, language and reduced motion passed.");
} finally {
  run("close");
}
