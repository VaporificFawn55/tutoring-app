import { verifyTeacherToken } from "@/lib/ai/verifyTeacherToken";
import { shuffleChoices } from "@/lib/ai/shuffleChoices";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import type { QuestionType } from "@/lib/types";

// Per-type guidance + a JSON Schema describing exactly the fields that type
// needs. Passed to Claude as a forced tool call so the response is always
// well-formed JSON matching the shape QuestionForm expects — no free-text
// parsing required.
const TYPE_SPECS: Record<
  QuestionType,
  { guidance: string; schema: Record<string, unknown> }
> = {
  multiple_choice: {
    guidance:
      "a multiple-choice question: the scenario/question text, 3-5 answer choices, and which one is correct.",
    schema: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "Question text shown to the student." },
        choices: {
          type: "array",
          items: { type: "string" },
          minItems: 3,
          maxItems: 5,
          description: "Answer choices, in display order.",
        },
        correctIndex: {
          type: "integer",
          description: "0-based index into choices of the single correct answer.",
        },
      },
      required: ["prompt", "choices", "correctIndex"],
    },
  },
  type_output: {
    guidance:
      "a 'predict the output' question: a one-line instruction (e.g. 'What does this code print?'), a short Python snippet, and the exact output it produces.",
    schema: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "One-line instruction shown above the snippet." },
        code: { type: "string", description: "A short (3-8 line) Python snippet." },
        correctAnswer: {
          type: "string",
          description:
            "The EXACT stdout produced by running `code` — trace execution carefully line by line. Multi-line allowed.",
        },
      },
      required: ["prompt", "code", "correctAnswer"],
    },
  },
  fake_compiler: {
    guidance:
      "a 'predict the terminal output' question: a one-line instruction, a short Python snippet, and the exact output it produces.",
    schema: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "One-line instruction shown above the snippet." },
        code: { type: "string", description: "A short (3-8 line) Python snippet." },
        correctAnswer: {
          type: "string",
          description:
            "The EXACT stdout produced by running `code` — trace execution carefully line by line. Multi-line allowed.",
        },
      },
      required: ["prompt", "code", "correctAnswer"],
    },
  },
  fill_blank: {
    guidance:
      "a fill-in-the-blank question: a short lead-in sentence, a Python snippet with exactly one blank written as literal ____ (four underscores), and the single token that correctly fills it.",
    schema: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "Short lead-in sentence introducing the snippet." },
        code: {
          type: "string",
          description: "Python snippet containing exactly one blank written as literal ____.",
        },
        correctAnswer: {
          type: "string",
          description: "The single token/word that correctly fills the blank.",
        },
      },
      required: ["prompt", "code", "correctAnswer"],
    },
  },
  code_exercise: {
    guidance:
      "a coding exercise: the problem statement, optional starter code, and the exact stdout a correct solution must print (used for auto-grading).",
    schema: {
      type: "object",
      properties: {
        prompt: {
          type: "string",
          description: "Problem statement describing what the student's program should do.",
        },
        starterCode: {
          type: "string",
          description: "Optional starter code prefilled into the student's editor. Empty string if none.",
        },
        expectedStdout: {
          type: "string",
          description:
            "The EXACT stdout a correct solution prints — trace a correct implementation carefully.",
        },
      },
      required: ["prompt", "expectedStdout"],
    },
  },
  free_text: {
    guidance: "an open-ended free-response question: the full question text only.",
    schema: {
      type: "object",
      properties: {
        prompt: { type: "string", description: "The full open-ended question text." },
      },
      required: ["prompt"],
    },
  },
};

// Far more than one tutor drafting by hand needs, low enough to stop a bot.
const rateLimit = createRateLimiter({ limit: 10, windowMs: 60_000 });

const MAX_TOPIC_LENGTH = 500;

export async function POST(request: Request) {
  // Checked first so floods are turned away before any parsing, token
  // verification, or logging.
  const retryAfter = rateLimit(clientIp(request));
  if (retryAfter) {
    return Response.json(
      { error: "Too many requests. Wait a minute and try again." },
      { status: 429, headers: { "retry-after": String(retryAfter) } },
    );
  }

  let body: { idToken?: string; questionType?: QuestionType; topic?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { idToken, questionType, topic } = body ?? {};

  const isTeacher = await verifyTeacherToken(idToken);
  if (!isTeacher) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const spec = questionType && TYPE_SPECS[questionType];
  if (!spec) {
    return Response.json({ error: "Unknown question type." }, { status: 400 });
  }

  if (typeof topic !== "string" || !topic.trim()) {
    return Response.json({ error: "Topic is required." }, { status: 400 });
  }
  if (topic.length > MAX_TOPIC_LENGTH) {
    return Response.json(
      { error: `Topic must be ${MAX_TOPIC_LENGTH} characters or fewer.` },
      { status: 400 },
    );
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "AI question generation is not configured on this server." },
      { status: 500 },
    );
  }

  const systemPrompt =
    "You help a one-on-one Python tutor draft practice questions, with answers, for a single " +
    "beginner student. You will draft " +
    `${spec.guidance} ` +
    "Think step by step about correctness before answering: for any code you write, mentally " +
    "execute it exactly as Python would, so any output/answer field is genuinely correct for the " +
    "code you provide — a wrong answer key is worse than no question at all. " +
    "You MUST respond by calling the draft_question tool — never reply in plain text.";

  let anthropicResponse: Response;
  try {
    anthropicResponse = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5",
        max_tokens: 800,
        system: systemPrompt,
        messages: [{ role: "user", content: `Topic: ${topic.trim()}` }],
        tools: [
          {
            name: "draft_question",
            description: "Submit the drafted question.",
            input_schema: spec.schema,
          },
        ],
        // Forced tool_choice ("tool"/"any") isn't supported on this model —
        // confirmed via a direct test call, which returned
        // invalid_request_error "tool_choice: type \"tool\" ... are not
        // supported for this model." "auto" + an explicit system
        // instruction gets the same reliable single-tool-call result.
        tool_choice: { type: "auto" },
      }),
    });
  } catch (err) {
    console.error("generate-question: fetch to Anthropic failed", err);
    return Response.json(
      { error: "Could not reach the AI service. Try again." },
      { status: 502 },
    );
  }

  if (!anthropicResponse.ok) {
    const errorBody = await anthropicResponse.text();
    console.error(
      "generate-question: Anthropic API returned an error",
      anthropicResponse.status,
      errorBody,
    );
    return Response.json(
      { error: "The AI service failed to generate a question. Try again." },
      { status: 502 },
    );
  }

  const data = await anthropicResponse.json();
  const toolUse = data.content?.find(
    (block: { type: string }) => block.type === "tool_use",
  );
  const draft = toolUse?.input;
  if (!draft || typeof draft.prompt !== "string" || !draft.prompt.trim()) {
    console.error(
      "generate-question: no usable tool_use block in Anthropic response",
      JSON.stringify(data),
    );
    return Response.json(
      { error: "The AI service returned an incomplete response." },
      { status: 502 },
    );
  }

  // The model tends to put the correct answer first. Shuffle the choices
  // (Fisher-Yates) and remap correctIndex so the answer lands in a random spot.
  shuffleChoices(draft);

  return Response.json({ draft });
}
