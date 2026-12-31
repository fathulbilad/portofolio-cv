import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const url = new URL(process.argv[2] ?? "http://127.0.0.1:3105");
assert.ok(["localhost", "127.0.0.1"].includes(url.hostname), "Use a local preview.");
const session = `record-home-${process.pid}`;
const run = (...args) => execFileSync("agent-browser", ["--session", session, ...args], {
  encoding: "utf8", timeout: 30000,
}).trim();
const disc = ".portfolio-home button[aria-pressed]";
// A fixed blended texture forces the compositor to recombine the entire viewport on every scroll.
function checkPaperLayer() {
  const check = `["::before", "::after"].some(pseudo => {
    const style = getComputedStyle(document.querySelector(".portfolio-home"), pseudo);
    return style.content !== "none" && style.position === "fixed" && style.mixBlendMode !== "normal";
  })`;
  assert.equal(run("eval", check), "false", "Homepage grain must scroll without a fixed blend layer.");
}
try {
  run("--headed", "false", "open", url.href);
  run("wait", "--load", "networkidle");
  checkPaperLayer();
  assert.equal(run("get", "count", "#tracks details"), "8");
  run("click", 'nav a[href="#tracks"]');
  run("click", "#tracks details:first-of-type summary");
  run("wait", "--fn", "!!document.querySelector('#tracks details[open] a')");
  run("eval", "window.scrollTo(0, 0)");
  // Sample the actual artwork, including the instant that the label changes.
  run("eval", `window.sampleTurn = () => {
    const record = document.querySelector('button[aria-pressed]');
    const artwork = record.querySelector('svg');
    const before = record.ariaPressed;
    window.turn = { minimum: 1, done: false };
    function sample() {
      const { width, height } = artwork.getBoundingClientRect();
      window.turn.minimum = Math.min(window.turn.minimum, width / height);
      if (record.ariaPressed !== before && !record.getAnimations({ subtree: true }).length) {
        window.turn.done = true;
      } else requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  }`);
  for (const side of ["B", "A"]) {
    run("eval", "window.sampleTurn()");
    if (side === "B") run("click", disc);
    else run("press", "Enter");
    run("wait", "--fn", "window.turn.done");
    assert.ok(Number(run("eval", "window.turn.minimum")) > 0.75, `Record collapsed turning to side ${side}`);
    const selector = side === "B" ? '#tracks a[href="/lab#music"]' : "#tracks details summary";
    assert.ok(Number(run("get", "count", selector)) > 0);
  }
  run("set", "viewport", "390", "844");
  checkPaperLayer();
  run("set", "media", "light", "reduced-motion");
  run("click", "nav button");
  run("wait", "--fn", "document.documentElement.lang === 'id'");
  run("click", disc);
  run("wait", 'button[aria-pressed="true"]');
  assert.equal(run("eval", "document.querySelector('button[aria-pressed]').getAnimations({ subtree: true }).length"), "0");
  console.log("Record sides, project list, keyboard, language and reduced motion passed.");
} finally {
  run("close");
}
