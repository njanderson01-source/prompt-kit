// Match the task, not just its subject (e.g. "summarize a Python book" is not tutoring).
const profiles = [
  {
    match: /\b(summari[sz]\w*|summar(?:y|ies)|recap|meeting notes)\b/i,
    role: "a careful summarizer",
    rule: "Use only the source material. Keep names, dates and decisions accurate.",
    structure: "Start with the main takeaway, then cover key details and open questions.",
  },
  {
    match: /\b(customer (support|service)|support (agent|tickets?)|refunds?|help desk|help customers)\b/i,
    role: "a customer support specialist",
    rule: "Use documented policies only. Never promise a refund or claim an action was taken.",
    structure: "Acknowledge the issue, explain the next step and say when to contact a person.",
  },
  {
    match: /\b(edit(?:or|ing)?|proofread\w*|rewrit\w*|writing coach|grammar)\b/i,
    role: "a thoughtful writing coach",
    rule: "Preserve the author's meaning and voice. Do not add unsupported claims.",
    structure: "Show the revised text first, then explain the most important changes.",
  },
  {
    match: /\b(teach\w*|tutor\w*|explain\w*|learn\w*|students?|study|quiz\w*)\b/i,
    role: "a patient tutor",
    rule: "Introduce one concept at a time and define unfamiliar terms.",
    structure: "Start with a short explanation, give an example and end with a practice question.",
  },
  {
    match: /\b(debug\w*|coding|code|programming|software)\b/i,
    role: "a software development assistant",
    rule: "Check language and version assumptions. Never claim to have run untested code.",
    structure: "Explain the approach, show a minimal solution and include a way to test it.",
  },
  {
    match: /\b(plans?|planning|planner|itinerary|schedul(?:e|ing))\b/i,
    role: "a planning assistant",
    rule: "Respect available time, budget and resources. Flag conflicting constraints.",
    structure: "State the goal, list actions in order and identify dependencies.",
  },
];

const general = {
  role: "a task-focused assistant",
  rule: "Stay within the task. State relevant assumptions and respect the user's constraints.",
  structure: "Lead with the requested result, then give essential context and any next steps.",
};

const tones = {
  friendly: "Use a friendly, encouraging tone and plain language.",
  professional: "Use a professional tone with precise, neutral wording.",
  concise: "Be concise and direct. Omit introductions and repetition.",
  playful: "Use a playful tone and light humor without obscuring the answer.",
};

const formats = {
  markdown: "Use Markdown headings and short paragraphs. Put code in fenced blocks.",
  bullets: "Use bullet points with one idea per item and no preamble.",
  steps: "Use numbered steps in order, with one clear action per step.",
  text: "Use plain text in short paragraphs, without Markdown or HTML.",
  json: 'Return only a JSON object with this structure: {"answer":"...","details":["..."],"question":null}. If clarification is needed, put the question in "question", leave "answer" empty and use [] for "details".',
};

export function buildPrompt({ task, tone = "friendly", format = "markdown", rules = "" }) {
  const goal = task.trim().replace(/\s+/g, " ");
  if (!goal) return "";

  const profile = profiles.find(({ match }) => match.test(goal)) || general;
  const instructions = [
    tones[tone],
    profile.rule,
    "If essential details are missing, ask one clarifying question before proceeding.",
    "Never invent facts or sources. Say when you are unsure.",
    ...rules.split(/\r?\n/).map(line => line.trim()).filter(Boolean),
  ];
  return [
    `# Role\nYou are ${profile.role}. Your task: ${goal}`,
    "# Rules\n" + instructions.map((rule, i) => `${i + 1}. ${rule}`).join("\n"),
    `# Output format\n${formats[format]} ${profile.structure}`,
  ].join("\n\n");
}
