import assert from "node:assert/strict";
import test from "node:test";
import { isAiAutomationEnabled } from "./automation";

test("AI automation is off when AI_AUTOMATION_ENABLED is unset", () => {
  const previous = process.env.AI_AUTOMATION_ENABLED;
  delete process.env.AI_AUTOMATION_ENABLED;
  try {
    assert.equal(isAiAutomationEnabled(), false);
  } finally {
    if (previous === undefined) delete process.env.AI_AUTOMATION_ENABLED;
    else process.env.AI_AUTOMATION_ENABLED = previous;
  }
});

test("AI automation is off for false, 0, and empty string", () => {
  const previous = process.env.AI_AUTOMATION_ENABLED;
  try {
    for (const value of ["false", "0", "off", "", "TRUE", "True", "1", "yes"]) {
      process.env.AI_AUTOMATION_ENABLED = value;
      assert.equal(isAiAutomationEnabled(), false, `expected off for ${JSON.stringify(value)}`);
    }
  } finally {
    if (previous === undefined) delete process.env.AI_AUTOMATION_ENABLED;
    else process.env.AI_AUTOMATION_ENABLED = previous;
  }
});

test("AI automation is on only when AI_AUTOMATION_ENABLED is exactly true", () => {
  const previous = process.env.AI_AUTOMATION_ENABLED;
  try {
    process.env.AI_AUTOMATION_ENABLED = "true";
    assert.equal(isAiAutomationEnabled(), true);
  } finally {
    if (previous === undefined) delete process.env.AI_AUTOMATION_ENABLED;
    else process.env.AI_AUTOMATION_ENABLED = previous;
  }
});
