import { NextResponse } from "next/server";
import { SITE } from "@/lib/groups/seo";

export const revalidate = 86400;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
  "Content-Type": "application/json; charset=utf-8",
};

const SPEC = {
  openapi: "3.1.0",
  info: {
    title: "Read Talk Pray Public Agent Search API",
    version: "1.0.0",
    description:
      "Read-only discovery endpoints for AI agents and answer engines. Search published English Christianity answers, the free 12-lesson course, Life Help guides, Bible reading plans, People of the Bible, and prayer guides.",
    contact: { name: "Read Talk Pray", url: SITE },
  },
  servers: [{ url: SITE }],
  paths: {
    "/agent-search": {
      get: {
        operationId: "agentSearch",
        summary: "Search public Read Talk Pray content",
        description:
          "Full-text style search across Christianity articles, course lessons, Life Help guides, Bible reading plans, People of the Bible, and prayer guides. Returns absolute URLs suitable for citation.",
        parameters: [
          {
            name: "q",
            in: "query",
            required: false,
            schema: { type: "string" },
            description: "Search query. Empty query returns a small curated set for the selected type.",
          },
          {
            name: "type",
            in: "query",
            required: false,
            schema: {
              type: "string",
              enum: ["all", "christianity", "course", "help", "reading-plans", "people", "prayers"],
              default: "all",
            },
            description: "Optional content filter.",
          },
          {
            name: "limit",
            in: "query",
            required: false,
            schema: { type: "integer", minimum: 1, maximum: 50, default: 10 },
            description: "Maximum number of results to return.",
          },
        ],
        responses: {
          "200": {
            description: "Search results",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["query", "total", "results"],
                  properties: {
                    query: { type: "string" },
                    total: { type: "integer" },
                    results: {
                      type: "array",
                      items: {
                        type: "object",
                        required: ["title", "url", "type", "summary", "scriptureRefs"],
                        properties: {
                          title: { type: "string" },
                          url: { type: "string", format: "uri" },
                          type: {
                            type: "string",
                            enum: ["christianity", "course", "help", "reading-plans", "people", "prayers"],
                          },
                          summary: { type: "string" },
                          scriptureRefs: { type: "array", items: { type: "string" } },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    examples: {
      canonicalHubs: {
        summary: "Canonical discovery hubs",
        value: {
          llmsTxt: `${SITE}/llms.txt`,
          llmsFullTxt: `${SITE}/llms-full.txt`,
          christianity: `${SITE}/christianity`,
          course: `${SITE}/bible-study/course`,
          help: `${SITE}/help`,
          readingPlans: `${SITE}/bible/reading-plans`,
          people: `${SITE}/bible/people`,
          prayers: `${SITE}/prayers`,
          openapi: `${SITE}/openapi.json`,
          agentSearch: `${SITE}/agent-search?q=who+is+jesus`,
        },
      },
    },
  },
  "x-read-talk-pray-hubs": {
    llmsTxt: `${SITE}/llms.txt`,
    llmsFullTxt: `${SITE}/llms-full.txt`,
    christianity: `${SITE}/christianity`,
    course: `${SITE}/bible-study/course`,
    help: `${SITE}/help`,
    readingPlans: `${SITE}/bible/reading-plans`,
    people: `${SITE}/bible/people`,
    prayers: `${SITE}/prayers`,
    openapi: `${SITE}/openapi.json`,
    agentSearch: `${SITE}/agent-search`,
  },
} as const;

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function GET() {
  return NextResponse.json(SPEC, { headers: CORS });
}
