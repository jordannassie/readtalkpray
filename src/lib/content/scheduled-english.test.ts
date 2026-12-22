import assert from "node:assert/strict";
import test from "node:test";
import { ENGLISH_BURST_TARGET, ENGLISH_STEADY_GAP_MS, planScheduledEnglishRun } from "./scheduled-english-plan";

test("burst mode runs 1 while under the English publish target", () => {
  const plan = planScheduledEnglishRun(ENGLISH_BURST_TARGET - 1, null, Date.now());
  assert.equal(plan.mode, "burst");
  assert.equal(plan.articlesToRun, 1);
  assert.match(plan.reason, /Burst/);
});

test("burst target is 10,000 English articles", () => {
  assert.equal(ENGLISH_BURST_TARGET, 10_000);
});

test("steady-state runs 1 when the last publish is at least 85 minutes old", () => {
  const now = Date.now();
  const last = new Date(now - ENGLISH_STEADY_GAP_MS).toISOString();
  const plan = planScheduledEnglishRun(ENGLISH_BURST_TARGET, last, now);
  assert.equal(plan.mode, "steady");
  assert.equal(plan.articlesToRun, 1);
});

test("steady-state is a noop when the last publish is recent", () => {
  const now = Date.now();
  const last = new Date(now - 30 * 60_000).toISOString();
  const plan = planScheduledEnglishRun(ENGLISH_BURST_TARGET + 5, last, now);
  assert.equal(plan.mode, "noop");
  assert.equal(plan.articlesToRun, 0);
});

test("steady-state runs 1 when published_at is missing after the burst target", () => {
  const plan = planScheduledEnglishRun(ENGLISH_BURST_TARGET, null, Date.now());
  assert.equal(plan.mode, "steady");
  assert.equal(plan.articlesToRun, 1);
});
