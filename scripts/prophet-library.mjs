import * as adam from "./adam-and-eve.mjs";
import { accounts } from "./prophet-accounts.mjs";
import fs from "node:fs";
import vm from "node:vm";

const read = path => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
const { paths, context } = vm.runInNewContext(read("assets/prophet-paths.js") +
  "\n({paths: PROPHET_PATHS, context: prophetContext})");
export const pathCount = paths.filter(path => path.id !== "shared").length;
const escape = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function lesson(path) {
  const id = path.id, title = escape(path.title);
  const account = id === "adam" ? adam : accounts[id];
  if (!account) throw Error("Missing account for " + id);
  const { quiz } = account;
  if (quiz.length !== 10 || new Set(quiz.map(q => q[0])).size !== 10 ||
      quiz.some(q => q.length !== 5 || q.some(v => !v.trim()) || new Set(q.slice(1,4)).size !== 3)) {
    throw Error("Invalid questions in " + id);
  }
  const prose = account.prose || account.paragraphs.map(p => `<p>${escape(p)}</p>`).join("\n      ");
  const sources = account.sources || [
    account.note && `<p>${escape(account.note)}</p>`,
    "<p>" + account.references.map(ref => {
      if (/^\d+\/\d+(-\d+)?$/.test(ref)) {
        return `<a href="https://quran.com/${ref}">Qur’an ${ref.replace("/", ":").replace("-", "–")}</a>`;
      }
      if (!/^(muslim|bukhari):\d+[a-z]?$/.test(ref)) throw Error("Check reference " + ref);
      const [book, number] = ref.split(":");
      return `<a href="https://sunnah.com/${ref}">Sahih ${book === "muslim" ? "Muslim" : "al-Bukhari"} ${number}</a>`;
    }).join(" · ") + "</p>"
  ].filter(Boolean).join("\n      ");
  return `<div class="life-lesson" data-life="${id}" data-test="${escape(JSON.stringify(quiz))}">
  <div role="tablist" aria-label="${title}">
    <button type="button" role="tab" id="${id}-reading" aria-selected="true" aria-controls="${id}-text">Reading</button>
    <button type="button" role="tab" id="${id}-listen" aria-selected="false" tabindex="-1" aria-controls="${id}-player">Listen</button>
    <button type="button" role="tab" id="${id}-test" aria-selected="false" tabindex="-1" aria-controls="${id}-questions">Test Yourself</button>
  </div>
  <div role="tabpanel" id="${id}-text" aria-labelledby="${id}-reading" tabindex="0">
    <article class="life-prose" aria-label="The story of ${title}">
      ${prose}
    </article>
    <details class="life-sources">
      <summary>Sources and notes</summary>
      ${sources}
    </details>
    <button type="button" class="life-primary" data-start-test>Test Yourself →</button>
  </div>
  <div role="tabpanel" id="${id}-player" aria-labelledby="${id}-listen" hidden>
    <div class="life-audio">
      <h3>Listen to ${title}</h3>
      <p role="status" id="${id}-status">Choose Play to hear the full story in your device’s voice.</p>
      <label>Story position<input type="range" min="0" value="0" step="1" id="${id}-position"></label>
      <div class="life-actions">
        <button type="button" id="${id}-play" class="life-primary">Play</button>
        <button type="button" id="${id}-restart">Restart</button>
      </div>
      <div class="life-options">
        <label>Voice<select id="${id}-voice"><option value="">Device default</option></select></label>
        <label>Speed<select id="${id}-rate"><option value="0.75">0.75×</option><option value="0.9">0.9×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option></select></label>
      </div>
      <small>Backup voice by <a href="assets/flite-licence.txt">CMU Flite</a>. The voice loads from jsDelivr and runs on this device.</small>
    </div>
    <p id="${id}-spoken"></p>
    <button type="button" class="life-primary" data-start-test>Test Yourself →</button>
  </div>
  <div role="tabpanel" id="${id}-questions" aria-labelledby="${id}-test" hidden></div>
</div>`;

}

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
    const full = path.id !== "shared";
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
        if (full) return "";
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
    if (full) {
      return `<details class="prophet-path" id="path-${path.id}" data-aliases="${escape(path.aliases)}">
<summary><span class="path-number">${number}</span><b>${escape(path.title)}</b><small>Full story</small></summary>
${lesson(path)}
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
<p class="path-intro">Follow the stories from Adam to Isa. Choose a prophet or family to read, listen or test yourself. The order is approximate where dates are uncertain. Shared lessons and the original books are below the stories.</p>
${rendered.join("\n")}
</div>`;
}
