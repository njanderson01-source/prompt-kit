import { buildPrompt } from "./prompt-template.js";

const examples = {
  tutor: "Help beginners learn Python by explaining concepts in simple terms and giving short code examples.",
  support: "Provide customer support for delivery issues and questions about our store’s return policy.",
  writer: "Edit blog posts for clarity and grammar while keeping the writer’s original voice.",
  summarizer: "Summarize meeting notes for teammates who missed the meeting. Include action items and owners.",
  programmer: "Help me debug JavaScript errors and suggest small, testable fixes.",
  planner: "Plan a weekend itinerary for a family traveling by train on a limited budget.",
};

const form = document.querySelector("#prompt-form");
const task = form.elements.task;
const preview = document.querySelector("#prompt-preview");
const stats = document.querySelector("#prompt-stats");
const download = document.querySelector("#download");
const expand = document.querySelector("#expand");
const expanded = document.querySelector("#expanded-preview");
const copy = document.querySelector(".preview-card .copy-prompt");
const edit = document.querySelector("#edit");
const editor = document.querySelector("#editor");
const draft = editor.querySelector("textarea");
const apply = document.querySelector("#apply-edits");
let prompt = "";

function enableActions(enabled) {
  for (const button of [edit, download, expand, copy]) {
    button.disabled = !enabled;
  }
}

function updateCount() {
  document.querySelector("#task-count").textContent = `${task.value.length}/500`;
  task.setCustomValidity(task.value.trim() ? "" : "Describe what the AI should do.");
}

function render(text) {
  prompt = text;
  preview.replaceChildren();
  preview.classList.remove("outdated");
  enableActions(Boolean(text));
  copy.querySelector("span").textContent = "Copy prompt";
  stats.textContent = "";
  if (!text) {
    preview.textContent = "Describe your use case and select Generate prompt to see your template here.";
    return;
  }

  // Highlight only the section headings. Keep the exported text identical to the preview.
  const parts = text.split(/^(# (?:Role|Rules|Output format))$/gm);
  for (const [index, part] of parts.entries()) {
    if (index % 2) {
      const heading = document.createElement("strong");
      heading.textContent = part;
      preview.append(heading);
    } else {
      preview.append(part);
    }
  }
  preview.scrollTop = 0;
  const words = text.split(/\s+/).filter(word => !/^(#|\d+\.)$/.test(word)).length;
  stats.textContent = `${words} ${words === 1 ? "word" : "words"} · ${text.length} characters`;
}

function generate() {
  updateCount();
  render(buildPrompt(Object.fromEntries(new FormData(form))));
}

form.addEventListener("input", () => {
  updateCount();
  if (!prompt) return;
  preview.classList.add("outdated");
  stats.textContent = "Generate to update the preview";
  enableActions(false);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  generate();
  const heading = document.querySelector("#preview-heading");
  heading.focus({ preventScroll: true });
  if (heading.getBoundingClientRect().top > window.innerHeight / 2) {
    heading.closest("section").scrollIntoView({ block: "start" });
  }
});

document.querySelector("#prompt-reset").addEventListener("click", () => {
  form.reset();
  updateCount();
  render("");
  task.focus();
});

const picker = document.querySelector("#example-picker");
for (const [name, description] of Object.entries(examples)) {
  const button = document.createElement("button");
  button.dataset.example = name;
  const title = document.createElement("strong");
  title.textContent = name[0].toUpperCase() + name.slice(1);
  button.append(title, description);
  document.querySelector("#example-options").append(button);
}
document.querySelector("#examples-button").addEventListener("click", () => picker.showModal());
for (const button of document.querySelectorAll("[data-example]")) {
  button.addEventListener("click", () => {
    task.value = examples[button.dataset.example];
    generate();
    picker.close();
  });
}

edit.addEventListener("click", () => {
  draft.value = prompt;
  apply.disabled = false;
  editor.showModal();
  draft.setSelectionRange(0, 0);
  draft.scrollTop = 0;
});
draft.addEventListener("input", () => { apply.disabled = !draft.value.trim(); });
apply.addEventListener("click", () => {
  render(draft.value.trim());
  editor.close();
});

download.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([prompt], { type: "text/plain;charset=utf-8" }));
  link.download = "system-prompt.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

expand.addEventListener("click", () => {
  expanded.querySelector(".prompt-text").replaceChildren(...preview.cloneNode(true).childNodes);
  expanded.querySelector(".prompt-text").scrollTop = 0;
  expanded.querySelector("[role=status]").textContent = "";
  expanded.showModal();
});
document.querySelector("#prompt-help").addEventListener("click", () => {
  document.querySelector("#builder-help").showModal();
});
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.querySelector(".builder-header button").addEventListener("click", () => dialog.close());
}

for (const button of document.querySelectorAll(".copy-prompt")) {
  const label = button.querySelector("span");
  let timer;
  button.addEventListener("click", async () => {
    const panel = button.closest(".preview-card, dialog");
    const status = panel.querySelector("[role=status]");
    try {
      await navigator.clipboard.writeText(prompt);
      label.textContent = "Copied!";
      status.textContent = panel === expanded ? "Copied to clipboard" : stats.textContent;
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = "Copy prompt"; }, 2000);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(panel.querySelector(".prompt-text"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Text selected. Use your device’s Copy command.";
    }
  });
}

task.value = examples.tutor;
generate();
