# PromptKit

Build a system prompt in your browser. Describe what the assistant should do, choose a tone and response format, and add optional rules (one per line). Select **Generate prompt**, review the **Role**, **Rules** and **Output format**, then copy the result into your AI tool’s system instructions or download a text file.

The generator matches common tasks to local templates. It doesn’t call an AI, save drafts, or require an API key. If the suggested role doesn't fit, use the pencil to edit the prompt. Generating again or choosing an example replaces edits. Review the result for conflicting rules and test it with representative inputs before using it in production.

## Run locally

With Python 3, run `python -m http.server 8000 --bind 127.0.0.1 --directory public` from the repository root. Open [localhost:8000](http://localhost:8000). If clipboard access is unavailable, use your device’s Copy command on the selected text.

## Test or use offline

With Node.js 22 or newer, no packages need to be installed:

- `npm test` runs the template tests.
- `npm run offline` creates `PromptKit.html`. Open that file directly in a browser without a server or internet connection.

## Vercel

Import the repository as a static project (framework: **Other**, output directory: `public`). No build command or environment variables are needed. Deploy the branch with the `public/` directory.

DM Sans is bundled under the [SIL Open Font License](public/fonts/dm-sans-LICENSE.txt).