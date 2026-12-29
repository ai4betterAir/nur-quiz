import { renderLibrary, guideChapters, guideLevels } from "./islamic-library.mjs";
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
const sourceFiles = new Map();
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
  // A background citation alone does not make the story a quiz from that book.
  const questions = readJSON("quiz/" + story.quizBank + "_quiz.json");
  const used = new Set(questions.flatMap(q => q.sourceIds));
  sourceFiles.set(story.id, source.sources.filter(s => s.file && used.has(s.id)).map(s => path.basename(s.file)));
  for (const key of ["title", "subtitle", "subjectId", "topicId", "quizBank"]) {
    if (story[key] !== source[key]) throw new Error(story.id + " has a mismatched " + key);
  }
  if (Boolean(story.topicGuide) !== Boolean(source.topicGuide)) {
    throw new Error("Mismatched guide type for " + story.id);
  }
  story.questionCount = questions.length;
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
// Each collection reuses existing story identifiers and their topic banks.
const collections = [
  {
    id: "saadi", title: "The Stories of the Prophets", page: "prophets.html",
    source: "716588991-The-Stories-of-The-Prophets.pdf", first: "saadi_reading",
    parts: 17, bookends: true, newPrefix: "saadi_more_"
  },
  {
    id: "luqman", title: "The Wisdom of Hakim Luqman", page: "luqman.html",
    source: "466087309-The-Wisdom-of-Hakim-Luqman.pdf", first: "luqman_gem_opening",
    parts: 9, bookends: false, newPrefix: "luqman_more_"
  },
  {
    id: "shamail", title: "The Sublime Beauty of the Prophet", page: "shamail.html",
    source: "518423645-The-Sublime-Beauty-of-the-Prophet.pdf", first: "shamail_pages",
    parts: 10, bookends: false, newPrefix: "shamail_more_"
  },
  {
    id: "early-days", title: "Early Days by Ibn Kathīr", page: "early-days.html",
    source: "Early Days - Ibn Katheer.pdf", first: "early_more_edition",
    parts: 12, bookends: false, newPrefix: "early_more_"
  },
  {
    id: "seerah", title: "The Life of the Prophet Muḥammad · Vol. II", page: "seerah.html",
    source: "123391884-The-Life-History-of-Prophet-Muhammad-PBUH-by-Ibn-Kathir-Volume-2.pdf",
    first: "sirah_refuge", parts: 12, bookends: false, newPrefix: "sirah_more_"
  },
  {
    id: "hearts", title: "Winning Hearts & Souls", page: "hearts.html",
    source: "396497544-The-Valley-Came-Alive-A4-Paper-Version-1.pdf",
    first: "hearts_edition", parts: 12, bookends: false, newPrefix: "hearts_more_"
  },
  {
    id: "miracles", title: "Miracles & Merits of Allah’s Messenger", page: "miracles.html",
    source: [
      "436474377-Miracles-and-Merits-of-Allah-s-Messenger-PBUH-A5.pdf",
      "488642615-Miracles-Merits-Of-Allah-s-Messenger-Ibn-Katheer-pdf.pdf"
    ],
    first: "miracles_pledge", parts: 12, bookends: false, newPrefix: "miracles_more_"
  },
  {
    id: "discourses", title: "Discourses on Islamic Way of Life · Vol. I", page: "discourses.html",
    source: "24672456-discourses-on-islamic-way-of-life-v1-mufti-taqi-usmani.pdf",
    first: "discourses_senses", parts: 8, bookends: false, newPrefix: "discourses_more_"
  },
  {
    id: "messengers", title: "Life and Times of the Messengers", page: "messengers.html",
    source: "458653555-2-Life-and-Times-of-the-Messengers-A4.pdf",
    first: "times_editors", parts: 12, bookends: false, newPrefix: "times_more_"
  },
  {
    id: "atlas", title: "Atlas of the Islamic Conquests", page: "atlas.html",
    source: "562745479-Atlas-Of-The-Islamic-Conquests-1.pdf",
    first: "atlas_contents", parts: 10, bookends: false, newPrefix: "atlas_more_"
  },
  {
    id: "duha", title: "Surah Ad-Duha", page: "duha.html",
    source: "849266435-Surah-Duha-for-Kids.pdf",
    first: "duha_morning", parts: 3, bookends: false
  },
  {
    id: "names", title: "I Know Allah by His Names · Volume 1", page: "names.html",
    source: "465977195-I-Know-Allah-By-His-Names-Ebook-pdf.pdf",
    first: "names_first", parts: 5, bookends: false
  },
  {
    id: "lessons", title: "Islamic Lessons from the Qur’an · Part 1", page: "lessons.html",
    source: "17180644-Islamic-Lessons-From-the-Qur-an-Part-1.pdf",
    first: "lessons_welcome", parts: 4, bookends: false
  },
  {
    id: "golden", title: "60 Golden Hadiths for Children", page: "golden.html",
    source: [
      "462757153-60-golden-hadiths-for-children-en-pdf.pdf",
      "708968782-60-golden-hadiths-for-children-en.pdf"
    ],
    first: "golden_tower", parts: 3, bookends: false
  },
  {
    id: "adhkaar", title: "Children’s Adhkaar & Ad’iyyah", page: "adhkaar.html",
    source: "870098617-Children-s-Adhkaar-Ad-Iyyah.pdf",
    first: "adhkaar_lace", parts: 5, bookends: false
  },
  {
    id: "duas", title: "Duʿā Flash Cards for Kids", page: "duas.html",
    source: "707030379-Dua-Flash-card-for-kids.pdf",
    first: "duas_kite", parts: 2, bookends: false
  },
  {
    id: "akhlaq", title: "Akhlaq Activity Book", page: "akhlaq.html",
    source: "712998725-Akhlaq-Activity-Book-by-Quranic-Tarbiyah.pdf",
    first: "akhlaq_dawn", parts: 6, bookends: false
  },
  {
    id: "akhlaq4", title: "Grade 4 Akhlaq", page: "akhlaq4.html",
    source: "53415406-Grade-4-Akhlaq-Book.pdf",
    first: "akhlaq4_badge", parts: 4, bookends: false
  },
  {
    id: "junior", title: "My First Islamic Studies Book · Junior Level", page: "junior.html",
    source: "568958581-My-First-Islamic-Studies-Book-Junior-Level.pdf",
    first: "junior_kite", parts: 6, bookends: false
  },
  {
    id: "tarbiyah3", title: "Islamic Studies & Tarbiyah · Grade 3", page: "tarbiyah3.html",
    source: "ISLAMIC-STUDIES-GRADE-3.pdf",
    first: "tarbiyah3_lantern", parts: 5, bookends: false
  },
  {
    id: "ilove2", title: "I Love Islam · International Edition 2", page: "ilove2.html",
    source: "544449935-arabic-2-1.pdf",
    first: "ilove2_brush", parts: 5, bookends: false
  },
  {
    id: "faith1", title: "My Faith Islam · Grade 1", page: "faith1.html",
    source: "59043810-My-Faith-Islam-1.pdf",
    first: "faith1_need", parts: 7, bookends: false
  },
  {
    id: "faith2", title: "My Faith Islam · Grade 2", page: "faith2.html",
    source: "71670094-My-Faith-Islam-Grade-2-Textbook.pdf",
    first: "faith2_envelope", parts: 7, bookends: false
  },
  {
    id: "faith3", title: "My Faith Islam · Grade 3", page: "faith3.html",
    source: "162864540-My-Faith-Islam-3.pdf",
    first: "faith3_voices", parts: 7, bookends: false
  },
  {
    id: "faith4", title: "My Faith Islam · Grade 4", page: "faith4.html",
    source: "398922274-My-Faith-Islam-4-Children.pdf",
    first: "faith4_sprout", parts: 7, bookends: false
  },
  {
    id: "faith5", title: "My Faith Islam · Grade 5", page: "faith5.html",
    source: "77570885-My-Faith-Islam-Grade-5-Textbook.pdf",
    first: "faith5_arrows", parts: 4, bookends: false
  },
  {
    id: "faith6", title: "My Faith Islam · Grade 6", page: "faith6.html",
    source: "my_faith_islam_6.pdf",
    first: "faith6_bridge", parts: 10, bookends: false, tabbed: true
  },
  {
    id: "faith7a", title: "My Faith Islaam · Book 7a", page: "faith7a.html",
    source: "My-Faith-Islam-BOOK-7a.pdf",
    first: "faith7a_hour", parts: 4, bookends: false
  },
  {
    id: "faith7b", title: "My Faith Islaam · Book 7b", page: "faith7b.html",
    source: "My-Faith-Islam-BOOK-7b.pdf",
    first: "faith7b_city", parts: 6, bookends: false
  },
  {
    id: "isra", title: "Al Isra Wal Miʿraj · Story Book for Kids", page: "isra.html",
    source: "498237183-Al-Isra-Wal-Miraj-eBook.pdf",
    first: "isra_signs", parts: 4, bookends: false
  },
  {
    id: "nightwork", title: "The Night Journey Workbook", page: "nightwork.html",
    source: "655185476-Night-Journey-Children-Workbook.pdf",
    first: "nightwork_learn", parts: 5, bookends: false
  },
  {
    id: "moon", title: "When the Moon Split · Chapter 1 Notebook", page: "moon.html",
    source: "513633887-1-Seerah-INB-When-the-Moon-Split-Chapter-1.pdf",
    first: "moon_branches", parts: 4, bookends: false
  },
  {
    id: "exemplar", title: "Muhammad ﷺ · An Exemplar of Love, Humility and Compassion", page: "exemplar.html",
    source: "850632627-Seerah-Book.pdf",
    first: "exemplar_valley", parts: 7, bookends: false
  },
  {
    id: "lifekids", title: "Prophet Muhammad ﷺ Life Story for Kids", page: "lifekids.html",
    source: "934328382-Life-of-Nabi-SAW.pdf",
    first: "lifekids_ribbon", parts: 5, bookends: false
  },
  {
    id: "firstquran", title: "My First Quran Storybook", page: "firstquran.html",
    source: "633596109-Noor-Book-com-My-First-Quran-Storybook-pdf.pdf",
    first: "firstquran_begin", parts: 7, bookends: false
  },
  {
    id: "isakids", title: "Story of Prophet Isa", page: "isakids.html",
    source: "619334733-Story-of-Prophet-Isa.pdf",
    first: "isakids_begin", parts: 4, bookends: false
  },
  {
    id: "musaisa", title: "The Amazing Story of Prophet Musa and Isa", page: "musaisa.html",
    source: "703280996-Story-of-Prophet-Isa-and-Prophet-Musa.pdf",
    first: "musaisa_begin", sharedFrom: "isakids", parts: 9, bookends: false
  },
  {
    id: "excellent", title: "Excellent Stories · Volume 1", page: "excellent.html",
    source: "586036358-Islamic-stories.pdf",
    first: "excellent_001", parts: 10, bookends: false
  },
  {
    id: "sahaba", title: "Stories of Sahaba Ikram", page: "sahaba.html",
    source: "199192493-Stories-of-Sahaba-Ikram.pdf",
    first: "sahaba_001", parts: 20, bookends: false
  },
  {
    id: "umar", title: "ʿUmar ibn al-Khaṭṭāb · His Life & Times, Vol. 1", page: "umar.html",
    source: "894702310-Umar-Ibn-Al-khattab-Vol-1-cropped.pdf",
    first: "umar_001", parts: 10, bookends: false
  },
  {
    id: "study-guides", title: "Islamic Studies topic guides", page: "study-guides.html",
    first: "guide_islam_quran", parts: guideChapters.length, topicGuides: true
  }
];
const byId = new Map(stories.map(s => [s.id, s]));
const bookStats = new Map();
// Keep the original URL for a lesson's first collection. A later collection
// needs its own return path when it uses the same story and question bank.
const defaultBooks = new Map();
const readingBooks = collections.map(({ id, title, page, source, first, parts, bookends, newPrefix, topicGuides, tabbed, sharedFrom }) => {
  const file = "stories/" + id + "-book.json";
  const chapters = topicGuides ? guideChapters : readJSON(file);
  if (topicGuides) update(file, JSON.stringify(chapters, null, 2) + "\n");
  const order = chapters.flatMap(chapter => chapter.lessons);
  // A combined book may end with an existing collection in its original order.
  // Validate that section separately so that its banks never have to be copied.
  let own = order;
  if (sharedFrom) {
    const shared = readJSON("stories/" + sharedFrom + "-book.json").flatMap(c => c.lessons);
    const start = order.length - shared.length;
    if (!shared.length || start < 1 || shared.some((key, i) =>
      order[start + i] !== key || defaultBooks.get(key) !== sharedFrom)) {
      throw new Error("Check shared lessons from " + sharedFrom + " in " + file);
    }
    own = order.slice(0, start);
  }
  // Topic guides combine sources without becoming new chapters of each cited book.
  // Keep the completeness check for every edition of a book and for all guides.
  const editions = topicGuides ? ["topic guides"] : Array.isArray(source) ? source : [source];
  for (const edition of editions) {
    const cited = stories.filter(s => topicGuides ? s.topicGuide :
      !s.topicGuide && sourceFiles.get(s.id).includes(edition));
    if (own.length !== cited.length || cited.some(s => !own.includes(s.id))) {
      throw new Error("Check source coverage for " + edition + " in " + file);
    }
  }
  if (chapters.length !== parts || chapters.some(c => !c.title || !c.lessons.length) ||
      order[0] !== first || new Set(order).size !== order.length) {
    throw new Error("Check sections and unique lesson IDs in " + file);
  }
  for (const key of order) if (!defaultBooks.has(key)) defaultBooks.set(key, id);
  const storyLink = key => tabbed ? "islamic-history.html#topic-" + key :
    "story.html?id=" + key + (defaultBooks.get(key) === id ? "" : "&amp;book=" + id);
  const count = order.reduce((sum, key) => sum + byId.get(key).questionCount, 0);
  const stats = topicGuides
    ? parts + " topics · " + order.length + " guides · " + count + " questions"
    : (bookends ? (parts - 2) + " chapters" : parts + " sections") +
    " · " + order.length + " lessons · " + count + " questions";
  bookStats.set(page, stats);
  const contents = chapters.map((chapter, index) => {
    const end = bookends && (index === 0 || index === chapters.length - 1);
    const number = end ? "◆" : String(bookends ? index : index + 1).padStart(2, "0");
    const links = chapter.lessons.map(key => {
      const s = byId.get(key);
      const badge = newPrefix && key.startsWith(newPrefix) ? '<span class="book-new">New</span>' : '';
      return '          <li id="' + s.id + '"' +
        (badge ? ' data-questions="' + s.questionCount + '"' : '') + '><a href="' + storyLink(key) + '">' +
        '<span>' + badge + escapeText(s.title) + '</span><small>' +
        (topicGuides ? guideLevels.get(key) + ' · ' : '') + s.questionCount + ' questions →</small></a></li>';
    });
    return '        <section class="book-chapter">\n          <h3><span>' + number + '</span>' +
      escapeText(chapter.title) + '</h3>\n          <ul>\n' + links.join("\n") +
      '\n          </ul>\n        </section>';
  }).join("\n");
  const html = read(page);
  if (!html.includes('href="' + storyLink(first) + '"') ||
      !html.includes('<span class="book-stats">') || !html.includes('<div class="book-contents">')) {
    throw new Error("Missing collection navigation on " + page);
  }
  update(page, html.replace(/<span class="book-stats">[^<]*<\/span>/,
    '<span class="book-stats">' + stats + '</span>').replace(
    /<div class="book-contents">[\s\S]*?\n      <\/div>/,
    () => '<div class="book-contents">\n' + contents + '\n      </div>'));
  return { id, title, page, chapters, newPrefix };
});
function withBookStats(html) {
  const seen = new Set();
  const result = html.replace(/<a class="(?:book-feature|guide-feature)" href="([^"]+)">[\s\S]*?<\/a>/g, (card, page) => {
    if (!bookStats.has(page) || seen.has(page) || !card.includes('<span class="book-stats">')) {
      throw new Error("Invalid book link or count for " + page);
    }
    seen.add(page);
    return card.replace(/<span class="book-stats">[^<]*<\/span>/,
      '<span class="book-stats">' + bookStats.get(page) + '</span>');
  });
  if (seen.size !== collections.length) throw new Error("Missing collection on Islamic Studies dashboard");
  return result;
}
const client = '"use strict";\nconst STORIES = ' + JSON.stringify(metadata, null, 2) +
  ';\nconst READING_BOOKS = ' + JSON.stringify(readingBooks) + ';\n';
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
update("islamic-history.html", withBookStats(renderLibrary(page, byId, readingBooks, update)));
update("index.html", read("index.html").replace(/<strong>\d+<\/strong><span>Quiz Questions/,
  "<strong>" + sum + "</strong><span>Quiz Questions"));
for (const file of ["islamic-history.html", "quiz.html", "story.html", "progress.html", "science.html"]) {
  update(file, read(file)
    .replace(/assets\/catalog\.js\?v=\w+/g, "assets/catalog.js?v=" + hash(nextCatalog))
    .replace(/assets\/stories\.js\?v=\w+/g, "assets/stories.js?v=" + hash(client)));
}
