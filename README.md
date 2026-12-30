# PromptKit

PromptKit is a local browser tool that turns a task, tone, output format, and optional rules into a structured system prompt.

## Why I built it

I am learning AI evaluation and human-AI interaction by building small tools that make model instructions easier to inspect. PromptKit lets me write a system prompt with a clear role, rules, and output format, then review that text before I paste it into another tool.

## What it does

- Collects a task description (up to 500 characters), a tone, an output format, and optional extra rules (one per line).
- Matches the task to a local template: tutor, customer support, writing coach, summarizer, software development, planning, or a general assistant.
- Builds a prompt with three sections: **Role**, **Rules**, and **Output format**.
- Offers six starter examples, four tones (friendly, professional, concise, playful), and five formats (Markdown, bullet points, step-by-step, plain text, JSON).
- Lets you edit the generated prompt, copy it, download it as `system-prompt.txt`, or open an expanded preview.
- Runs entirely in the browser. Prompts stay on the device. The page works without an account, API key, or saved draft.

The generator uses keyword templates. When the suggested role is a poor match, edit the prompt. Generating again, or choosing an example, replaces those edits. Review the result for conflicting rules and test it with representative inputs before using it in production.

## Example output

This is the prompt PromptKit generates for the built-in Tutor example, with the default friendly tone and Markdown format:

```
# Role
You are a patient tutor. Your task: Help beginners learn Python by explaining concepts in simple terms and giving short code examples.

# Rules
1. Use a friendly, encouraging tone and plain language.
2. Introduce one concept at a time and define unfamiliar terms.
3. If essential details are missing, ask one clarifying question before proceeding.
4. Never invent facts or sources. Say when you are unsure.

# Output format
Use Markdown headings and short paragraphs. Put code in fenced blocks. Start with a short explanation, give an example and end with a practice question.
```

## Project status

Learning project and working MVP. The generator, editor, copy, download, tests, and offline single-file build are in place. Run it locally with the steps below.

## File overview

| Path | Role |
| --- | --- |
| `public/index.html` | App page: form, preview, examples, help, and editor dialogs |
| `public/builder.css` | Layout, typography, and responsive styles |
| `public/prompt-builder.js` | Browser UI: generate, edit, copy, download, and examples |
| `public/prompt-template.js` | Local template matching and prompt assembly |
| `public/logo.svg`, `public/prompt-bot.svg` | App icon and illustration |
| `public/fonts/dm-sans.woff2` | Bundled DM Sans font |
| `public/fonts/dm-sans-LICENSE.txt` | SIL Open Font License for DM Sans |
| `scripts/offline.mjs` | Builds a single-file `PromptKit.html` |
| `test/prompt-template.test.js` | Node tests for prompt generation |
| `package.json` | `npm test` and `npm run offline` scripts |

## Run locally

From the repository root, with Python 3:

```
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

Open [http://localhost:8000](http://localhost:8000). If clipboard access is unavailable, use your device’s Copy command on the selected text.

## Test or use offline

With Node.js 22 or newer:

- `npm test` runs the template tests.
- `npm run offline` creates `PromptKit.html`. Open that file directly in a browser without a server or internet connection.

## Static hosting

Import the repository as a static project (framework: **Other**, output directory: `public`). The site is the `public/` directory as-is, with no build command or environment variables. Deploy a branch that contains that directory.

## Tech stack

- HTML, CSS, and JavaScript in the browser
- Node.js built-in test runner for `npm test`
- Node.js for the optional offline build
- Python’s `http.server` for local serving
- DM Sans, bundled under the SIL Open Font License

## Verification

`npm test` ran 5 tests, all passing. `npm run offline` wrote `PromptKit.html`. The local server command above served the app page and its CSS, JavaScript, and font files.

## How it was built

Built by NJ Anderson with Cursor coding agents. NJ scoped, directed, tested, and reviewed the work.

## License

This project is licensed under the [MIT License](LICENSE). Copyright (c) 2026 NJ Anderson.

DM Sans is bundled under the [SIL Open Font License](public/fonts/dm-sans-LICENSE.txt). That font license stays with the font files.
