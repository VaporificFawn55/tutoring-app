import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/lib/ai/verifyTeacherToken", () => ({
  verifyTeacherToken: vi.fn(),
}));

import { verifyTeacherToken } from "@/lib/ai/verifyTeacherToken";
import { POST } from "./route";

const mockedAuth = vi.mocked(verifyTeacherToken);
const fetchMock = vi.fn();

let requestCount = 0;

// Each request gets its own IP by default so tests don't trip the rate limiter.
function req(body: unknown, ip = `test-${requestCount++}`) {
  return new Request("http://localhost/api/generate-question", {
    method: "POST",
    headers: { "x-forwarded-for": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function anthropicReply(input: unknown) {
  return new Response(
    JSON.stringify({ content: [{ type: "tool_use", input }] }),
    { status: 200 },
  );
}

const valid = { idToken: "t", questionType: "multiple_choice", topic: "loops" };

beforeEach(() => {
  mockedAuth.mockResolvedValue(true);
  process.env.ANTHROPIC_API_KEY = "test-key";
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("request validation", () => {
  test("400 on invalid JSON", async () => {
    const res = await POST(req("{not json"));
    expect(res.status).toBe(400);
  });

  test("401 when not the teacher; never calls Anthropic", async () => {
    mockedAuth.mockResolvedValue(false);
    const res = await POST(req(valid));
    expect(res.status).toBe(401);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("400 on unknown question type", async () => {
    const res = await POST(req({ ...valid, questionType: "essay" }));
    expect(res.status).toBe(400);
  });

  test.each(["", "   ", undefined])("400 on blank topic %j", async (topic) => {
    const res = await POST(req({ ...valid, topic }));
    expect(res.status).toBe(400);
  });

  test("400 on an oversized topic; never calls Anthropic", async () => {
    const res = await POST(req({ ...valid, topic: "x".repeat(501) }));
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("429 after 10 requests from one IP, before any token check", async () => {
    mockedAuth.mockResolvedValue(false);
    for (let i = 0; i < 10; i++) {
      expect((await POST(req(valid, "flood"))).status).toBe(401);
    }
    mockedAuth.mockClear();

    const res = await POST(req(valid, "flood"));
    expect(res.status).toBe(429);
    expect(Number(res.headers.get("retry-after"))).toBeGreaterThan(0);
    expect(mockedAuth).not.toHaveBeenCalled();
  });

  test("500 when ANTHROPIC_API_KEY is missing", async () => {
    delete process.env.ANTHROPIC_API_KEY;
    const res = await POST(req(valid));
    expect(res.status).toBe(500);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("Anthropic call", () => {
  test("sends key, trimmed topic, and the type's schema", async () => {
    fetchMock.mockResolvedValue(anthropicReply({ prompt: "p", choices: ["a", "b", "c"], correctIndex: 0 }));
    await POST(req({ ...valid, topic: "  for loops  " }));

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.anthropic.com/v1/messages");
    expect(init.headers["x-api-key"]).toBe("test-key");
    const sent = JSON.parse(init.body);
    expect(sent.messages[0].content).toBe("Topic: for loops");
    expect(sent.tools[0].name).toBe("draft_question");
    expect(sent.tools[0].input_schema.required).toEqual(["prompt", "choices", "correctIndex"]);
  });

  test("502 when fetch throws", async () => {
    fetchMock.mockRejectedValue(new Error("network"));
    expect((await POST(req(valid))).status).toBe(502);
  });

  test("502 when Anthropic returns an error status", async () => {
    fetchMock.mockResolvedValue(new Response("boom", { status: 500 }));
    expect((await POST(req(valid))).status).toBe(502);
  });

  test("502 when there is no tool_use block", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ content: [{ type: "text", text: "hi" }] }), { status: 200 }),
    );
    expect((await POST(req(valid))).status).toBe(502);
  });

  test("502 when the draft prompt is blank", async () => {
    fetchMock.mockResolvedValue(anthropicReply({ prompt: "  " }));
    expect((await POST(req(valid))).status).toBe(502);
  });
});

describe("successful drafts", () => {
  test("multiple choice: shuffled but correctIndex still tracks the answer", async () => {
    const seenPositions = new Set<number>();
    for (let i = 0; i < 200; i++) {
      fetchMock.mockResolvedValueOnce(
        anthropicReply({ prompt: "q", choices: ["right", "x", "y", "z"], correctIndex: 0 }),
      );
      const res = await POST(req(valid));
      expect(res.status).toBe(200);
      const { draft } = await res.json();
      expect(draft.choices[draft.correctIndex]).toBe("right");
      expect([...draft.choices].sort()).toEqual(["right", "x", "y", "z"]);
      seenPositions.add(draft.correctIndex);
    }
    expect(seenPositions.size).toBeGreaterThan(1);
  });

  test("non-multiple-choice drafts pass through unchanged", async () => {
    const draft = { prompt: "What prints?", code: "print(1)", correctAnswer: "1" };
    fetchMock.mockResolvedValue(anthropicReply(draft));
    const res = await POST(req({ ...valid, questionType: "type_output" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ draft });
  });

  test.each(["type_output", "fake_compiler", "fill_blank", "code_exercise", "free_text"])(
    "%s is an accepted question type",
    async (questionType) => {
      fetchMock.mockResolvedValue(anthropicReply({ prompt: "p" }));
      expect((await POST(req({ ...valid, questionType }))).status).toBe(200);
    },
  );
});
