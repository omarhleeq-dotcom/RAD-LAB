import { driver, startPractice } from "./workspace.mjs";

// ResultPanel groups the translated verdict and the LTR "total / 100" in the same row.
export async function readResultScore(page) {
  const total = page.locator('[aria-labelledby="result-heading"] [role="status"] span[dir="ltr"]').first();
  const text = (await total.innerText()).trim();
  const match = /^(\d+(?:\.\d+)?)\s*\/\s*100$/.exec(text);
  if (!match || Number(match[1]) > 100) throw new Error(`Unexpected result score: ${text}`);
  return Number(match[1]);
}

// Ankle, knee and foot share the same console flow. Each caller owns its
// projection-specific values, marker side and expected outcomes.
export function lowerLimbAttempt(page, { base: BASE, exam: EXAM, config: C, out: OUT, loc, tag, msgs, opts, ok, forCase }) {
  const m = msgs;
  const dr = driver(page, msgs, { touch: opts.hasTouch }); // opens the phone tab / panel that holds a control before using it
  const setRange = dr.slider;
  const radio = (text) => page.locator("label", { hasText: text }).filter({ has: page.locator('input[type="radio"]') }).first();
  const click = dr.click;

  return async function attempt(name, u) {
    await page.goto(`${BASE}/${loc}/xray/${EXAM}/practice`, { waitUntil: "networkidle" });
    await startPractice(page, msgs);
    await click(radio(m.console.projections[C.projection]));
    await setRange(m[C.ns][C.rotKey], u.rotation);
    await setRange(m.console.tubeAngulation, u.tube ?? C.tube);
    await click(page.locator('label:has(input[name="side-marker"])').nth(u.marker === "L" ? 1 : u.marker === "R" ? 2 : 0));
    await setRange(m.positioning.centerX, C.cx);
    await setRange(m.positioning.centerY, C.cy);
    await setRange(m.positioning.collWidth, C.w);
    await setRange(m.positioning.collHeight, C.h);
    await setRange(m.console.sid, 105);
    await setRange(m.console.kvp, C.kvp);
    await setRange(m.console.mas, 7); // station index 7 = 2.5 mAs
    await click(radio(forCase(m.patient.motionOptions["remain-still"])));
    ok(`${tag} ${name}: nothing of the result is shown before Expose`, (await page.locator('[data-testid="radiograph"]').count()) === 0);
    ok(`${tag} ${name}: no breathing group, no chin / shoulder cues`, (await page.getByText(m.patient.breathingLegend).count()) === 0 && (await page.getByText(m.positioning.chinLegend).count()) === 0);
    await click(page.getByRole("button", { name: m.console.expose, exact: true }));
    await page.waitForSelector('[data-testid="radiograph"][data-status="ready"]', { timeout: 20000 });
    const score = await readResultScore(page);
    const critical = await page.locator("[data-critical]").evaluateAll((n) => n.map((x) => x.getAttribute("data-critical")));
    const alt = await page.locator('[data-testid="radiograph"] canvas').getAttribute("aria-label");
    ok(`${tag} ${name}: alt text is the exam one`, alt.startsWith(m.radiograph[C.projection].alt), alt);
    await page.screenshot({ path: `${OUT}/${tag.replace("/", "-")}-${name}.png`, fullPage: true });
    return { score, critical };
  };
}

// Shared byte-identical axe and overflow checks; callers retain sequence, messages and failure accounting.
export function pageChecks(page, axeSrc, ok, tag) {
  const axe = async (area) => {
    await page.evaluate(axeSrc);
    const r = await page.evaluate(() => axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } }));
    ok(`${tag} axe ${area}`, r.violations.length === 0, JSON.stringify(r.violations.map((v) => ({ id: v.id, n: v.nodes.slice(0, 3).map((x) => x.target.join(" ")) }))));
  };
  const noOverflow = async (area) => ok(`${tag} no horizontal overflow ${area}`, await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  return { axe, noOverflow };
}

export async function checkPracticeSetup(page, { base, locale, exam, out, tag, msgs, axe, noOverflow }) {
  await page.goto(`${base}/${locale}/xray/${exam}`, { waitUntil: "networkidle" });
  await axe("exam hub");
  await page.goto(`${base}/${locale}/xray/${exam}/practice`, { waitUntil: "networkidle" });
  await axe("setup");
  await startPractice(page, msgs);
  await noOverflow("setup");
  await page.screenshot({ path: `${out}/${tag.replace("/", "-")}-setup.png`, fullPage: true });
}
