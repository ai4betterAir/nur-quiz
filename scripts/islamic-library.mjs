import { topicLibrary } from "./topic-library.mjs";
import { topicTemplate, prophetLibrary, pathCount, seerahLibrary, seerahCount, companionLibrary, companionCount, eventLibrary, eventCount } from "./prophet-library.mjs";

// Each collection has one primary home. The quiz catalogue keeps its own topic IDs.
// Levels describe reading support, not a formal assessment or an age restriction.
const beginner = "Beginner", intermediate = "Intermediate", advanced = "Advanced";
const book = (id, level) => ({ page: id + ".html", level });
const guide = (id, level) => ({ id: "guide_" + id, level });
const section = (title, ...items) => ({ title, items });

export const groups = [
  {
    id: "quran", title: "Qur’an", image: "islamic-quran", quiz: "quran",
    description: "Find a surah, read a story or explore a verse.",
    sections: [
      section("Getting to know the Qur’an", guide("islam_quran", beginner)),
      section("Surahs and lessons", book("duha", beginner), book("lessons", beginner)),
      section("Qur’an stories for children", book("firstquran", beginner))
    ]
  },
  {
    id: "hadith", title: "Hadith", image: "islamic-hadith", quiz: "hadith",
    description: "Learn how a hadith is passed on and what it teaches.",
    sections: [
      section("Understanding a hadith", guide("islam_hadith", beginner)),
      section("Hadith for children", book("golden", beginner))
    ]
  },
  {
    id: "prophets", title: "Prophets’ Lives", image: "islamic-prophets", quiz: "prophets",
    description: "Explore the lives of the prophets before Muhammad ﷺ, from Adam to Isa.",
    sections: [
      section("Prophets and messengers", book("prophets", intermediate), book("messengers", advanced), guide("prophets", intermediate)),
      section("Idris, Ibrahim and the family of Yusuf", guide("idris_ibrahim", advanced), guide("ishaq_yaqub_yusuf", intermediate)),
      section("Musa and Isa", book("musaisa", beginner), book("isakids", beginner), guide("musa", intermediate)),
      section("From Ilyas to Sulaiman", guide("ilyas_kifl_yusha_samuel_dawud_sulaiman", intermediate))
    ]
  },
  {
    id: "seerah", title: "Our Beloved Prophet Muhammad ﷺ", image: "islamic-seerah", quiz: "seerah",
    description: "Follow his life from birth to death, then explore his battles, children and wisdom.",
    sections: [
      section("Family and early life", book("lifekids", beginner), book("moon", beginner)),
      section("Makkah, the Hijrah and Madinah", guide("last_prophet_muhammad", intermediate), guide("seerah", intermediate), book("seerah", advanced)),
      section("The Night Journey and Ascension", book("isra", beginner), book("nightwork", beginner)),
      section("Agreements, delegations and the final years", guide("prophet_battles", intermediate), book("hearts", advanced)),
      section("Character and miracles of the Prophet ﷺ", book("exemplar", beginner), book("shamail", intermediate), book("miracles", advanced))
    ]
  },
  {
    id: "sahaba", title: "Sahaba & Khulafa-e-Rashideen", image: "nur-history",
    description: "Follow the lives of the caliphs, the Mothers of the Believers and other Companions.",
    sections: [
      section("The Companions (Sahaba)", book("sahaba", beginner), guide("companions", intermediate)),
      section("Mothers of the Believers", guide("ummahat_al_muminin", intermediate)),
      section("Rightly Guided Caliphs · ʿUmar ibn al-Khaṭṭāb", book("umar", beginner))
    ]
  },
  {
    id: "islamic-history", title: "Islamic History", image: "islamic-history", quiz: "history",
    description: "Explore a timeline of faith, migration, learning and change across the Muslim world.",
    sections: [
      section("Creation and early history", book("early-days", advanced), guide("early_days_prophets", advanced)),
      section("Dates and historical records", guide("islamic_history", intermediate)),
      section("Islamic conquests and geography", book("atlas", advanced))
    ]
  },
  {
    id: "aqeedah", title: "Aqeedah (Belief)", image: "gk-nature",
    description: "Learn about Allah’s names and belief in the unseen.",
    sections: [
      section("Names of Allah", book("names", beginner)),
      section("The unseen · Jinn and Iblis", guide("iblis_rebellion", intermediate))
    ]
  },
  {
    id: "fiqh", title: "Fiqh (Islamic Rulings)", image: "islamic-fiqh", quiz: "fiqh",
    description: "Understand rulings, preparation for prayer and daily choices.",
    sections: [
      section("Fiqh terms and preparation for prayer", guide("islam_fiqh", beginner)),
      section("Customs, worship and everyday life", book("discourses", advanced))
    ]
  },
  {
    id: "ibadah", title: "Ibadah (Worship)", image: "islamic-worship", quiz: "worship",
    description: "Explore prayer, fasting, Hajj and daily remembrance.",
    sections: [
      section("Prayer, fasting and Hajj", guide("islam_worship", beginner)),
      section("Duʿā and daily remembrance", book("duas", beginner), book("adhkaar", beginner))
    ]
  },
  {
    id: "manners-character", title: "Manners & Character", image: "islamic-manners", quiz: "manners",
    description: "Read stories about kindness, honesty and wise choices.",
    sections: [
      section("Good manners (Akhlaq)", book("akhlaq", beginner), book("akhlaq4", intermediate), guide("islam_manners", beginner)),
      section("Wisdom and stories", book("luqman", intermediate), book("excellent", beginner))
    ]
  },
  {
    id: "courses-guides", title: "Courses by Grade", image: "nur-library-hero",
    description: "Choose a junior course or browse the available grades.",
    sections: [
      section("Junior courses · Ages 5–10", book("junior", beginner), book("ilove2", beginner)),
      section("Grade 1", book("faith1", beginner)),
      section("Grade 2", book("faith2", beginner)),
      section("Grade 3", book("faith3", beginner), book("tarbiyah3", beginner)),
      section("Grade 4", book("faith4", intermediate)),
      section("Grade 5", book("faith5", intermediate)),
      { ...section("Grade 6", book("faith6", intermediate)), anchor: "grade-6" },
      // Keep the original Grade 7 bookmark when inserting Grade 6.
      { ...section("Grade 7 · Books 7a and 7b", book("faith7a", intermediate), book("faith7b", intermediate)), anchor: "courses-guides-section-7" }
    ]
  }
];

export const guideChapters = groups.map(group => ({
  title: group.title, lessons: group.sections.flatMap(s => s.items.map(i => i.id).filter(Boolean))
})).filter(chapter => chapter.lessons.length);

export const guideLevels = new Map(groups.flatMap(group => group.sections.flatMap(
  section => section.items.filter(i => i.id).map(i => [i.id, i.level])
)));

const escape = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const counts = items => {
  const n = items.filter(i => i.id).length;
  return [[items.length - n, "book"], [n, "guide"]].filter(([num]) => num)
    .map(([num, name]) => num + " " + name + (num === 1 ? "" : "s")).join(" · ");
};

export function renderLibrary(html, stories, readingBooks, update) {
  // Preserve each book's artwork, action text and stats, and the original quiz links.
  const books = new Map(Array.from(html.matchAll(/<a class="book-feature" href="([^"]+)">[\s\S]*?<\/a>/g), m => [m[1], m[0]]));
  const quizzes = new Map(Array.from(html.matchAll(/<article id="islam_(\w+)"[\s\S]*?<\/article>/g), m => [m[1], m[0]]));
  const used = new Set();
  function resource({page, id, level}) {
    const key = page || id;
    if (used.has(key)) throw Error("Duplicate library entry " + key);
    used.add(key);
    const badge = '<span class="reading-level" data-level="' + level + '">' + level + '</span>';
    if (page) {
      const link = books.get(page);
      if (!link) throw Error("Missing book " + page);
      books.delete(page);
      return link.replace(/<span class="reading-level"[^>]*>[^<]*<\/span>/g, "")
        .replace("</b>", "</b>" + badge);
    }
    const story = stories.get(id);
    if (!story?.topicGuide) throw Error("Missing guide " + id);
    return `<a class="study-link" href="story.html?id=${id}">
  <span class="guide-icon" aria-hidden="true">☷</span>
  <span><b>${escape(story.title)}</b>${badge}<small>Study guide · ${story.questionCount} questions</small></span>
  <strong>Read guide →</strong>
</a>`;
  }
  const collections = new Map([
    ["prophets", [pathCount + " subgroups", () => prophetLibrary(stories, readingBooks, groups)]],
    ["seerah", [seerahCount + " stories", seerahLibrary]],
    ["sahaba", [companionCount + " stories", companionLibrary]],
    ["islamic-history", [eventCount + " events", eventLibrary]]
  ]);
  for (const group of groups) {
    if (!collections.has(group.id)) collections.set(group.id, topicLibrary(group, stories, readingBooks, update));
  }
  const tiles = groups.map(g => `    <a class="group-link" href="#${g.id}">
      <img src="assets/${g.image}.webp" alt="">
      <span><b>${escape(g.title)}</b><span>${escape(g.description)}</span><small>${collections.get(g.id)[0]} <span aria-hidden="true">→</span></small></span>
    </a>`).join("\n");
  const panels = groups.map(g => {
    const paths = collections.get(g.id)[1]();
    const resources = g.sections.flatMap(s => s.items);
    const sections = [section(resources.some(item => item.id) ? "Full books and study guides" : "Full books", ...resources)];
    const content = sections.map(section => `    <details class="subgroup">
      <summary><b>${escape(section.title)}</b><span>${counts(section.items)}</span></summary>
${section.items.map(resource).join("\n")}
    </details>`).join("\n");
    const quiz = quizzes.get(g.quiz);
    if (g.quiz && !quiz) throw Error("Missing quiz " + g.quiz);
    quizzes.delete(g.quiz);
    return `  <section class="study-group" id="${g.id}" aria-labelledby="${g.id}-title">
    <h2 id="${g.id}-title" tabindex="-1">${escape(g.title)}</h2>
${paths}${content}${quiz ? '\n    <div class="topic-quizzes" role="group" aria-label="Topic quizzes and stories">\n' + quiz + '\n    </div>' : ''}
  </section>`;
  }).join("\n");
  if (books.size || quizzes.size) throw Error("Unassigned library books or quizzes");
  return html.replace(/<b>\d+<\/b><small>Main Groups/, "<b>" + groups.length + "</b><small>Main Groups")
    .replace(/(<nav class="group-menu"[^>]*>)[\s\S]*?(<a class="guide-feature")/, (_, start, end) => start + "\n" + tiles + "\n    " + end)
    .replace(/  <section class="study-group"[\s\S]*?(?=<p class="subject-disclaimer">)/, () => panels + "\n" + topicTemplate() + "\n");
}
