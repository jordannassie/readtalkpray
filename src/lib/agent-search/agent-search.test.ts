import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { COURSE_LESSONS } from "@/lib/course";
import { HELP_TOPICS } from "@/lib/help";
import { BIBLE_PEOPLE } from "@/lib/people";
import { PRAYER_GUIDES } from "@/lib/prayers";
import { READING_PLANS } from "@/lib/reading-plans";
import { parseAgentSearchLimit, runAgentSearch, scoreHaystack, tokens } from "./index";

describe("agent search", () => {
  it("parses limits and tokenizes case-insensitively", () => {
    assert.equal(parseAgentSearchLimit(null), 10);
    assert.equal(parseAgentSearchLimit("3"), 3);
    assert.equal(parseAgentSearchLimit("999"), 50);
    assert.deepEqual(tokens("  Gospel Hope! "), ["gospel", "hope"]);
    assert.ok(scoreHaystack("What Is the Gospel?", ["gospel"]) > 0);
    assert.equal(scoreHaystack("Who Is Jesus?", ["gospel"]), 0);
  });

  it("indexes course, help, reading plans, people, and prayers", () => {
    assert.equal(COURSE_LESSONS.length, 12);
    assert.equal(HELP_TOPICS.length, 20);
    assert.equal(READING_PLANS.length, 5);
    assert.equal(BIBLE_PEOPLE.length, 30);
    assert.equal(PRAYER_GUIDES.length, 20);
  });

  it("ranks gospel matches across christianity, course, and reading plans", async () => {
    const { results, total } = await runAgentSearch("gospel", "all", 10);
    assert.ok(total >= 3, `expected multiple gospel matches, got ${total}`);
    const urls = results.map((item) => item.url);
    assert.ok(
      urls.some((url) => url.includes("/christianity/what-is-the-gospel")),
      `missing christianity gospel article in ${urls.join(", ")}`,
    );
    assert.ok(
      urls.some((url) => url.includes("/bible-study/course/what-is-the-gospel")),
      `missing course gospel lesson in ${urls.join(", ")}`,
    );
    assert.ok(
      urls.some((url) => url.includes("/bible/reading-plans/30-day-gospels")),
      `missing 30-day gospels plan in ${urls.join(", ")}`,
    );
  });

  it("finds life help guides by topic keywords", async () => {
    const { results } = await runAgentSearch("anxiety", "help", 5);
    assert.ok(results.some((item) => item.url.includes("/help/anxiety")));
  });

  it("finds bible people and prayer guides", async () => {
    const moses = await runAgentSearch("moses", "people", 5);
    assert.ok(moses.results.some((item) => item.url.includes("/bible/people/moses")));
    const morning = await runAgentSearch("morning prayer", "prayers", 5);
    assert.ok(morning.results.some((item) => item.url.includes("/prayers/morning-prayer")));
  });
});
