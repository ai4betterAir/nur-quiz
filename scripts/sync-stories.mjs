import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createHash } from "node:crypto";

const root = path.resolve(import.meta.dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const readJSON = file => JSON.parse(read(file));
const write = process.argv.includes("--write");
const update = (file, text) => {
  if (read(file) === text) return;
  if (write) fs.writeFileSync(path.join(root, file), text);
  else throw new Error(file + " is out of sync. Run npm run sync and review the changes.");
};
const hash = text => createHash("sha256").update(text).digest("hex").slice(0, 10);
const escapeText = str => str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const catalog = read("assets/catalog.js");
const { CATALOG, TOPIC_GROUPS } = vm.runInNewContext(catalog + "; ({ CATALOG, TOPIC_GROUPS })");
const islam = CATALOG.find(s => s.id === "islamic-history");
const stories = readJSON("stories/index.json");
const bankSize = id => readJSON("quiz/" + id + "_quiz.json").length;
const banks = new Set();
const cards = new Map();

for (const story of stories) {
  if (!/^[a-z0-9_]+$/.test(story.id) || !/^[a-z0-9_]+$/.test(story.quizBank)) {
    throw new Error("Invalid story id or bank for " + story.title);
  }
  if (banks.has(story.quizBank)) throw new Error("Repeated story bank " + story.quizBank);
  banks.add(story.quizBank);
  if (story.subjectId !== islam.id || !islam.topics.some(t => t[1] === story.topicId)) {
    throw new Error("Unknown story topic for " + story.id);
  }
  const source = readJSON("stories/" + story.id + ".json");
  for (const key of ["title", "subtitle", "subjectId", "topicId", "quizBank"]) {
    if (story[key] !== source[key]) throw new Error(story.id + " has a mismatched " + key);
  }
  story.questionCount = bankSize(story.quizBank);
}

for (const topic of islam.topics) {
  const id = topic[1];
  const entries = stories.filter(s => s.topicId === id);
  const group = TOPIC_GROUPS[id] ?? [id];
  for (const s of entries) if (!group.includes(s.quizBank)) group.push(s.quizBank);
  TOPIC_GROUPS[id] = group;
  topic[2] = group.reduce((sum, bank) => sum + bankSize(bank), 0);
  const links = entries.map(s =>
    '<li><a href="story.html?id=' + s.id + '">' + escapeText(s.title) +
    ' <small>· ' + s.questionCount + ' questions</small></a></li>'
  );
  cards.set(id, links.length ? '<details class="story-list"><summary>Explore ' + links.length +
    (links.length === 1 ? ' story' : ' stories') + '</summary><ol>' + links.join("") + '</ol></details>' : "");
}

const total = s => s.topics.reduce((sum, t) => sum + t[2], 0);
const sum = CATALOG.reduce((n, s) => n + total(s), 0);
const nextCatalog = catalog
  .replace(/^const CATALOG = .*;$/m, () => "const CATALOG = " + JSON.stringify(CATALOG) + ";")
  .replace(/^const TOPIC_GROUPS = .*;$/m, () => "const TOPIC_GROUPS = " + JSON.stringify(TOPIC_GROUPS) + ";");
const metadata = stories.map(({ status, quizBank, ...rest }) => ({ ...rest, bankId: quizBank }));
const client = '"use strict";\nconst STORIES = ' + JSON.stringify(metadata, null, 2) + ';\n';
update("stories/index.json", JSON.stringify(stories, null, 2) + "\n");
update("assets/stories.js", client);
update("assets/catalog.js", nextCatalog);

let page = read("islamic-history.html")
  .replace(/<b>\d+<\/b><small>Quiz Questions/, "<b>" + total(islam) + "</b><small>Quiz Questions")
  .replace(/\d+ topics · \d+ questions/, islam.topics.length + " topics · " + total(islam) + " questions")
  .replace(/<article id="(islam_\w+)"[\s\S]*?<\/article>/g, (html, id) => {
    const topic = islam.topics.find(t => t[1] === id);
    if (!topic) throw new Error("Unknown card " + id);
    return html.replace(/ⓘ \d+ questions/, "ⓘ " + topic[2] + " questions")
      .replace(/<details class="story-list">[\s\S]*?<\/details>/, "")
      .replace(/<a class="gk-practice" href="story\.html\?id=\w+">[^<]*<\/a>/g, "")
      .replace("</div></div></article>", () => "</div>" + cards.get(id) + "</div></article>");
  });
for (const s of stories) {
  if (!page.includes('href="story.html?id=' + s.id + '"')) throw new Error("Missing story link " + s.id);
}
update("islamic-history.html", page);
update("index.html", read("index.html").replace(/<strong>\d+<\/strong><span>Quiz Questions/,
  "<strong>" + sum + "</strong><span>Quiz Questions"));
for (const file of ["islamic-history.html", "quiz.html", "story.html", "progress.html", "science.html"]) {
  update(file, read(file)
    .replace(/assets\/catalog\.js\?v=\w+/g, "assets/catalog.js?v=" + hash(nextCatalog))
    .replace(/assets\/stories\.js\?v=\w+/g, "assets/stories.js?v=" + hash(client)));
}
