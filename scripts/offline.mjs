// Optional, dependency-free single-file edition for opening directly from disk.
import { readFileSync, writeFileSync } from "node:fs";

function read(path, encoding = "utf8") {
  return readFileSync(new URL(`../public/${path}`, import.meta.url), encoding);
}

function dataUrl(path, type) {
  return `data:${type};base64,${read(path, "base64")}`;
}

const css = read("builder.css").replace("./fonts/dm-sans.woff2", dataUrl("fonts/dm-sans.woff2", "font/woff2"));
const script = read("prompt-builder.js").replace(
  'import { buildPrompt } from "./prompt-template.js";',
  () => read("prompt-template.js").replace("export function", "function"),
);
const page = read("index.html")
  .replaceAll("./logo.svg", dataUrl("logo.svg", "image/svg+xml"))
  .replace("./prompt-bot.svg", dataUrl("prompt-bot.svg", "image/svg+xml"))
  .replace('<link rel="stylesheet" href="./builder.css" />', () => `<style>\n${css}\n</style>`)
  .replace('<script type="module" src="./prompt-builder.js"></script>', () => `<script type="module">\n${script}\n</script>`)
  .replace("</body>", `<!--\n${read("fonts/dm-sans-LICENSE.txt")}\n-->\n</body>`);

writeFileSync(process.argv[2] ?? "PromptKit.html", page);
