import { adamStory } from "./adam-and-eve.mjs";
import fs from "node:fs";
import vm from "node:vm";

const read = path => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
const { paths, context } = vm.runInNewContext(read("assets/prophet-paths.js") +
  "\n({paths: PROPHET_PATHS, context: prophetContext})");
export const pathCount = paths.filter(path => path.id !== "shared").length;
const escape = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export function prophetLibrary(stories, books, groups) {
  const levels = new Map();
  const chapters = new Map();
  for (const g of groups) {
    for (const section of g.sections) {
      for (const item of section.items) {
        levels.set(item.id || item.page, item.level);
      }
    }
  }
  for (const book of books) {
    for (const chapter of book.chapters) {
      for (const id of chapter.lessons) {
        if (!chapters.has(id)) chapters.set(id, levels.get(book.page));
      }
    }
  }
  const unique = new Set();
  const guideSections = new Map();
  const rendered = paths.map((path, position) => {
    let index = 0;
    const seen = new Set();
    const sections = path.stages.map(([heading, entries]) => {
      const rows = entries.map(key => {
        const [id, part] = key.split(":");
        const story = stories.get(id);
        if (!story || seen.has(key) || Boolean(story.topicGuide) !== Boolean(part)) {
          throw Error("Invalid or repeated prophet reading " + key + " in " + path.title);
        }
        unique.add(id);
        seen.add(key);
        index++;
        let title = story.title, count = story.questionCount;
        if (part) {
          if (!guideSections.has(id)) guideSections.set(id, JSON.parse(read("stories/" + id + ".json")).sections);
          const section = guideSections.get(id)[Number(part) - 1];
          if (!section?.questionCount) throw Error("Missing reading " + key);
          title = section.heading;
          count = section.questionCount;
        }
        const params = new URLSearchParams({path: path.id});
        if (part) params.set("part", part);
        const info = context(params, id);
        const query = "subject=islamic-history&topic=" + story.topicId + "&story=" + id + "&" + params;
        const level = levels.get(id) || chapters.get(id) || "Intermediate";
        const note = part ? "Shared guide · Reading " + part : "Lesson";
        return `<li id="path-${path.id}-${index}" data-level="${level}">
<a class="path-read" data-step="${index}." href="${escape(info.url(key))}"><b>${escape(title)}</b><small>${note} · ${level} · ${count} questions</small></a>
<a class="path-practice" href="quiz.html?${escape(query)}&amp;mode=practice">Practice</a><a class="path-test" href="quiz.html?${escape(query)}&amp;mode=test">Test</a></li>`;
      });
      return `<section class="path-stage"><h4>${escape(heading)}</h4><ol start="${index - entries.length + 1}">${rows.join("\n")}</ol></section>`;
    });
    const number = path.id === "shared" ? "＋" : String(position + 1).padStart(2, "0");
    // Keep original readings and quizzes indexed for existing book and story links.
    if (path.id === "adam") {
      return `<details class="prophet-path" id="path-adam" data-aliases="${escape(path.aliases)}">
<summary><span class="path-number">${number}</span><b>${escape(path.title)}</b><small>Full story</small></summary>
${adamStory}
</details>`;
    }
    return `<details class="prophet-path" id="path-${path.id}" data-aliases="${escape(path.aliases)}">
<summary><span class="path-number">${number}</span><b>${escape(path.title)}</b><small>${index} readings</small></summary>
${sections.join("\n")}
</details>`;
  });
  for (const [id, story] of stories) {
    if (story.topicId === "islam_prophets" && !unique.has(id)) throw Error("Assign a prophet reading for " + id);
  }
  return `<div class="prophet-library">
<p class="path-intro">Follow the stories from Adam to Isa. Open Adam and Eve to read, listen or test yourself. For other prophets, choose a reading, Practice or Test. The order is approximate where dates are uncertain. Some readings appear with more than one prophet.</p>
${rendered.join("\n")}
</div>`;
}
