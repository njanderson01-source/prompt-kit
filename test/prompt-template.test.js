import assert from "node:assert/strict";
import test from "node:test";
import { buildPrompt } from "../public/prompt-template.js";

test("a blank task never produces a usable prompt", () => {
  assert.equal(buildPrompt({ task: " \n \t" }), "");
});

test("an unfamiliar task stays intact and receives all three sections", () => {
  const output = buildPrompt({ task: "  Identify plants\nin the garden. " });
  assert.deepEqual(output.match(/^# .+$/gm), ["# Role", "# Rules", "# Output format"]);
  assert.match(output, /task-focused assistant\. Your task: Identify plants in the garden\./);
  assert.match(output, /clarifying question/);
  assert.match(output, /Never invent/);
});

test("the task influences the role, rules and output structure", () => {
  for (const [task, role, rule, format] of [
    ["Teach Python", "tutor", "one concept", "practice question"],
    ["Provide customer support", "specialist", "policies", "issue"],
    ["Edit a blog post", "writing coach", "meaning", "revised text"],
    ["Summarize programming lessons", "summarizer", "source material", "takeaway"],
    ["Debug my script", "development assistant", "version", "test it"],
    ["Plan my trip", "planning assistant", "budget", "dependencies"],
  ]) {
    const [intro, rules, output] = buildPrompt({ task }).split("\n\n");
    assert.ok(intro.includes(role) && intro.includes(task), task);
    assert.ok(rules.includes(rule), task);
    assert.ok(output.includes(format), task);
  }
});

test("each nonblank additional rule becomes a single numbered instruction", () => {
  const text = buildPrompt({ task: "Write a pitch", rules: " Be brief.\r\n \nNo jargon. " });
  assert.match(text, /5\. Be brief\.\n6\. No jargon\.\n\n# Output format/);
});

test("tone and output choices change the actual instructions", () => {
  for (const tone of ["friendly", "professional", "concise", "playful"]) {
    const output = buildPrompt({ task: "Write a pitch", tone });
    assert.ok(output.includes(tone));
  }
  for (const [format, expected] of Object.entries({
    markdown: "Markdown headings",
    steps: "numbered steps",
    bullets: "bullet points",
    text: "plain text",
    json: "only a JSON object",
  })) {
    const output = buildPrompt({ task: "Write a pitch", format });
    assert.ok(output.includes(expected));
    assert.ok(!output.includes("undefined"));
  }
});
