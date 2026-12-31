import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const url = new URL(process.argv[2] ?? "http://127.0.0.1:3105");
assert.ok(["localhost", "127.0.0.1"].includes(url.hostname), "Use a local preview.");
const session = `cv-mobile-motion-${process.pid}`;
const directory = mkdtempSync(join(tmpdir(), "cv-mobile-motion-"));
const probePath = join(directory, "probe.js");
function probe() {
  window.__mobileMotion = { styleWrites: 0 };
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "attributes" && record.target.matches(".certificate-fan-card, .section-intro, .education-list > article, .contact-list > a > div")) {
        window.__mobileMotion.styleWrites++;
      }
    }
  }).observe(document, { subtree: true, attributes: true, attributeFilter: ["style"] });
}
writeFileSync(probePath, `(${probe.toString()})();`);
function browser(args, input) {
  return execFileSync("agent-browser", ["--session", session, ...args], { encoding: "utf8", input, timeout: 30000 }).trim();
}
function evaluate(fn) { return JSON.parse(browser(["eval", "--stdin"], `(${fn.toString()})()`)); }
function checkCoverMotion(enabled) {
  const motion = evaluate(() => {
    const row = document.querySelector("#tracks details");
    const title = getComputedStyle(document.querySelector(".portfolio-home h1"));
    const bio = getComputedStyle(document.querySelector(".portfolio-home main p"));
    row.open = true;
    const result = {
      stagger: title.animationName !== "none" && parseFloat(bio.animationDelay) > parseFloat(title.animationDelay),
      reveal: getComputedStyle(row.querySelector("summary + div")).animationDuration === "0.2s",
      press: getComputedStyle(row.querySelector("summary")).transitionProperty.includes("scale"),
    };
    row.open = false;
    return result;
  });
  assert.deepEqual(motion, { stagger: enabled, reveal: enabled, press: enabled });
}
function assertDecorativeMotionOff(label) {
  const state = evaluate(() => ({
    effects: [...document.querySelectorAll(".portfolio-home details, .certificate-fan-card, .lanyard-static .welcome-badge")]
      .filter(element => getComputedStyle(element).animationName !== "none" || getComputedStyle(element).transitionDuration.split(",").some(value => parseFloat(value) > 0)).length,
    styleWrites: window.__mobileMotion.styleWrites,
  }));
  assert.deepEqual(state, { effects: 0, styleWrites: 0 }, `${label} must have no decorative motion: ${JSON.stringify(state)}`);
}
try {
  browser(["--init-script", probePath, "open", "about:blank"]);
  browser(["set", "viewport", "390", "844"]);
  browser(["open", url.href]);
  browser(["wait", "--fn", "!!document.querySelector('.portfolio-home button[aria-pressed]')"]);
  assertDecorativeMotionOff("Mobile homepage");
  browser(["wait", "--load", "networkidle"]);
  checkCoverMotion(true);
  browser(["set", "media", "light", "reduced-motion"]);
  checkCoverMotion(false);
  browser(["set", "media", "light"]);
  evaluate(() => document.querySelector('a[href="/certificates"]').click());
  browser(["wait", "--fn", "!!document.querySelector('.route-drawer')"]);
  assert.equal(evaluate(() => document.querySelectorAll(".certificate-fan-card").length), 5);
  assert.equal(evaluate(() => getComputedStyle(document.querySelector(".route-drawer")).animationName), "drawer-in");
  assertDecorativeMotionOff("Mobile certificate drawer");
  browser(["click", '.certificate-fan-card[aria-label*="Introduction to Model Context Protocol"]']);
  browser(["wait", "--fn", "document.querySelector('.certificate-viewer img')?.naturalWidth > 0"]);
  assert.equal(evaluate(() => getComputedStyle(document.querySelector(".certificate-viewer")).animationName), "certificate-up");
  assertDecorativeMotionOff("Mobile certificate preview");
  browser(["press", "Escape"]);
  browser(["wait", "--fn", "!document.querySelector('.certificate-viewer')"]);
  browser(["press", "Escape"]);
  browser(["wait", "--fn", "!document.querySelector('.route-drawer')"]);
  browser(["open", new URL("/about", url).href]);
  browser(["wait", "--fn", "!!document.querySelector('.lanyard-static')"]);
  assert.equal(evaluate(() => !!document.querySelector(".lanyard-stage canvas")), false);
  assert.equal(evaluate(() => performance.getEntriesByType("resource").some(entry => /\.glb|\.wasm/.test(entry.name))), false);
  assert.equal(evaluate(() => getComputedStyle(document.querySelector(".section-page")).animationName), "rise-in");
  assertDecorativeMotionOff("Mobile About and static badge");
  browser(["set", "viewport", "844", "390"]);
  browser(["open", new URL("/contact", url).href]);
  assert.equal(evaluate(() => getComputedStyle(document.querySelector(".section-page")).animationName), "rise-in");
  assertDecorativeMotionOff("Landscape mobile contact page");
  browser(["set", "viewport", "899", "900"]);
  browser(["open", url.href]);
  assertDecorativeMotionOff("Mobile breakpoint");
  browser(["set", "viewport", "1280", "900"]);
  checkCoverMotion(false);
  evaluate(() => document.querySelector('a[href="/certificates"]').click());
  browser(["wait", "--fn", "window.__mobileMotion.styleWrites > 0"]);
  console.log("Mobile section, certificate, badge and desktop motion checks passed.");
} finally {
  try { browser(["close"]); } catch {}
  rmSync(directory, { recursive: true, force: true });
}
