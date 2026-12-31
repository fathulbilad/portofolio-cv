import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3105");
assert.ok(["localhost", "127.0.0.1"].includes(origin.hostname), "Use a local production preview.");
const session = `lab-motion-${process.pid}`;
const browser = (args, input) => execFileSync("agent-browser", ["--session", session, ...args], {
  input, encoding: "utf8", timeout: 30000,
}).trim();

async function measure() {
  await document.fonts.ready;
  const links = [...document.querySelectorAll('nav[aria-label="Explore the Lab"] a')];
  const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
  async function sample(ms, sweep) {
    const times = [];
    const start = await nextFrame();
    let last = start;
    let index = 0;
    while (last - start < ms) {
      // Focus runs the same preview as pointer entry, without CLI delays between items.
      if (sweep && last - start >= index * 100) links[index++ % links.length].focus();
      const now = await nextFrame();
      times.push(now - last);
      last = now;
    }
    times.sort((a, b) => a - b);
    return Number(times[Math.ceil(times.length * 0.95) - 1].toFixed(1));
  }
  const idle = await sample(500, false);
  const sweeps = [];
  for (let pass = 0; pass < 3; pass++) sweeps.push(await sample(1000, true));
  return { scale: devicePixelRatio, idle, sweeps, mood: document.querySelector("[data-lab-mood]").dataset.labMood };
}

try {
  browser(["--headed", "false", "open", new URL("/lab", origin).href]);
  browser(["set", "viewport", "2208", "900", "2"]);
  browser(["wait", "--load", "networkidle"]);
  browser(["wait", "--fn", "document.visibilityState === 'visible' && !!document.querySelector('[data-menu-label]')"]);
  const { scale, idle, sweeps, mood } = JSON.parse(browser(["eval", "--stdin"], `(${measure.toString()})()`));
  console.log(`Frame intervals at ${scale}x (p95) — idle ${idle} ms, menu sweeps ${sweeps.join(", ")} ms`);
  assert.equal(mood, "odds", "The last preview must win.");
  // Allow for 60 Hz displays and an isolated slow run on a busy host.
  assert.ok(sweeps.sort((a, b) => a - b)[1] <= Math.max(25, idle * 1.6), "Menu animation repeatedly missed its frame budget.");
} finally {
  browser(["close"]);
}
