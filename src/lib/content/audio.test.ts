import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  audioObjectPath,
  chunkNarration,
  isAudioContentType,
  isValidAudioSlug,
  narrationFromArticle,
  stripToPlainText,
  TTS_CHUNK_LIMIT,
} from "./audio";
import type { ContentArticle } from "./types";

describe("content audio helpers", () => {
  it("validates type and slug", () => {
    assert.equal(isAudioContentType("christianity"), true);
    assert.equal(isAudioContentType("blog"), true);
    assert.equal(isAudioContentType("course"), true);
    assert.equal(isAudioContentType("help"), true);
    assert.equal(isAudioContentType("people"), true);
    assert.equal(isAudioContentType("prayers"), true);
    assert.equal(isAudioContentType("other"), false);
    assert.equal(isValidAudioSlug("what-is-the-gospel"), true);
    assert.equal(isValidAudioSlug("../secret"), false);
    assert.equal(audioObjectPath("blog", "hello"), "blog/hello.mp3");
    assert.equal(audioObjectPath("course", "who-is-jesus-christ"), "course/who-is-jesus-christ.mp3");
    assert.equal(audioObjectPath("help", "anxiety"), "help/anxiety.mp3");
    assert.equal(audioObjectPath("people", "moses"), "people/moses.mp3");
    assert.equal(audioObjectPath("prayers", "morning-prayer"), "prayers/morning-prayer.mp3");
  });

  it("strips markdown and html", () => {
    assert.equal(stripToPlainText("# Hello\n\nThis is **bold** with a [link](https://x.com)."), "Hello This is bold with a link.");
    assert.equal(stripToPlainText("<p>Hi &amp; welcome</p>"), "Hi & welcome");
  });

  it("chunks long narration under the TTS limit", () => {
    const sentence = "God loves the world. ";
    const text = sentence.repeat(300);
    const chunks = chunkNarration(text);
    assert.ok(chunks.length > 1);
    for (const chunk of chunks) {
      assert.ok(chunk.length <= TTS_CHUNK_LIMIT);
    }
    assert.equal(chunks.join(" ").replace(/\s+/g, " ").trim().slice(0, 20), text.replace(/\s+/g, " ").trim().slice(0, 20));
  });

  it("builds narration from a published article shape", () => {
    const article: ContentArticle = {
      slug: "what-is-the-gospel",
      title: "What is the gospel?",
      contentType: "christianity",
      topicSlug: "gospel",
      keywords: [],
      answerSummary: "The gospel is the good news of Jesus.",
      intro: "The gospel is the good news of Jesus.",
      bodyMarkdown: null,
      sections: [{ heading: "Why it matters", paragraphs: ["Jesus died and rose again."] }],
      paragraphs: [],
      references: [],
      faq: [],
      cta: null,
      author: "Read Talk Pray",
      imageUrl: null,
      publishedAt: "2026-01-01",
      updatedAt: "2026-01-01",
      locale: "en",
      source: "seed",
    };
    const narration = narrationFromArticle(article);
    assert.match(narration, /What is the gospel/);
    assert.match(narration, /good news of Jesus/);
    assert.match(narration, /Why it matters/);
    assert.match(narration, /died and rose again/);
  });
});
