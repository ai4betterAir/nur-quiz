import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const read = file => JSON.parse(readFileSync(new URL("../" + file, import.meta.url), "utf8"));
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");

// The guides originally used separate blocks of revision notes. Give each one a
// through line while retaining the source guide and its complete question bank.
const readings = {
  guide_islam_quran: [
    "Amina wanted to read about a boy who told his father a dream. Her brother had left a bookmark on the desk. All it said was 12:4. She turned to page twelve, but there was no dream there.",
    "She opened the list of surahs. Al-Fatihah came first. Next came Al-Baqarah, the longest surah, with 286 verses. At the other end of the list she found An-Nas, number 114.",
    "What if twelve meant the twelfth surah? Amina ran her finger down the list and stopped at Yusuf. She found the fourth verse. There was Yusuf telling his father about eleven stars, the sun and the moon.",
    "This time Amina made a bookmark for her brother. She wanted him to find the verse that opens Al-Ikhlas by declaring that Allah is One. She wrote 112:1. It would work even if his copy had different page numbers."
  ],
  guide_islam_hadith: [
    "During a lesson on hadith, Mariam drew a line down the middle of her page. On one side she wrote, “Who passed it on?” On the other she wrote, “What did they pass on?”",
    "A hadith is a transmitted report about something the Prophet Muhammad ﷺ said, did or approved. Mariam learnt that the chain of people who passed on the report is its isnad. The words they transmitted are its matn.",
    "Her teacher read a report narrated by Umar about the importance of intentions. Mariam put Umar’s name on the first side of her page. On the other she wrote the lesson in her own words. Two people could give identical gifts. One might want to delight a friend and the other might hope to be praised.",
    "A report from Anas taught her to wish for others the good she wished for herself. At lunch she found a shady seat. Then she spotted a classmate carrying a tray in the sun. She moved her bag off the next seat and waved her over."
  ],
  guide_islam_fiqh: [
    "At camp, Sami found a sign beside the water tank. Drinking water only. He was about to prepare for prayer. Was he allowed to use this water for washing? And what if there was no other water?",
    "His teacher recognised the kind of question he was asking. Fiqh is the study of practical Islamic rulings. Halal means permissible and haram means forbidden. Before deciding what applied at the campsite, they needed to find out what water was available.",
    "They walked to the washrooms. On the way, Sami recalled what he had learnt about wudu, the ritual washing before prayer. The Qur’an describes washing and wiping. The same verse describes tayammum, a way of purifying oneself with clean earth in certain circumstances, including when water is unavailable.",
    "Around the corner they found a row of working taps supplied by a separate tank. Sami made wudu there. On his way back he asked the camp leader to add an arrow to the sign so the next person would know where to go."
  ],
  guide_islam_worship: [
    "On the first evening of Ramadan, Layla and her grandfather heard the adhan from the mosque. It was the call to prayer. Grandfather spread out a prayer mat in their new home, then turned it a little.",
    "Layla wondered why. The adhan told them when to gather, he explained. The qiblah was the direction they faced in prayer, towards the Sacred Mosque in Makkah. They had moved house, but they still faced the same sacred place.",
    "Afterwards Layla drew a day on a sheet of paper and marked the five daily obligatory prayers. She needed a whole month on the next sheet. The Qur’an names Ramadan when it teaches Muslims about fasting and the revelation of the Qur’an.",
    "On a calendar for the year, Grandfather showed her when he had travelled to Makkah for Hajj. It is the pilgrimage made at its appointed time by Muslims who are able to undertake it. Layla traced his journey on a map. It ended in the city towards which they had just prayed."
  ],
  guide_islam_manners: [
    "When Hamza reached home he was still laughing about a joke in the class chat. His mother greeted him at the door. “Assalamu alaikum.” He returned her greeting, a wish of peace, and put down his schoolbag.",
    "His mother asked him to move the bag out of the doorway. He almost snapped that he had only just arrived. Then he remembered the Qur’an’s teaching about kindness to parents. He spoke gently and lifted the bag. A borrowed book slid out.",
    "The book was an amanah, a trust. Hamza had promised to return it to Yusuf the next morning. As he checked the cover, his phone lit up again. Someone had posted a picture of Yusuf with a cruel nickname underneath it.",
    "Hamza had taken care of Yusuf’s book. Had he taken as much care with Yusuf’s feelings? The Qur’an teaches people to speak well and to avoid mockery. He asked his classmates to use Yusuf’s name and stopped sharing the joke.",
    "In the morning he returned the book and apologised for laughing. This time, when he wished Yusuf peace, he knew what he wanted his words to mean."
  ],
  guide_iblis_rebellion: [
    "When Allah commanded the angels to bow before Adam, they obeyed. Iblis refused. Surah al-Kahf tells us that Iblis was one of the jinn. He disobeyed his Lord’s command. He claimed that being created from fire made him better than Adam, who was created from clay.",
    "Iblis made a request. He asked for time until the day people would be raised again. The reply granted him time until an appointed moment. Notice how the words of the request differ from the reply.",
    "Iblis swore by Allah’s might that he would try to mislead people, except Allah’s devoted servants. In Surah al-Araf he describes approaching them from in front and behind, from their right and their left.",
    "When reading this account in the book Early Days, you may come across the names Azazeel and al-Harith. They appear in reports attributed to Ibn Abbas. We can tell the account of the refusal from the Qur’an itself and keep those later reports distinct."
  ],
  year_of_elephant: [
    "In the traditional account told by Ibn Kathir, an army led by Abraha set out against the Kaaba in Makkah. The story of that expedition gave a year its familiar name, the Year of the Elephant.",
    "Surah al-Fil, the 105th chapter of the Qur’an, asks us to consider what Allah did to the People of the Elephant. Their plan failed. Allah sent birds in flocks against them. The birds struck them with stones of baked clay.",
    "The last verse leaves us with a picture. The attackers became like eaten straw. Think of a field after animals have fed there, with only scattered scraps left on the ground.",
    "If you read the five verses looking for the commander’s name, you will not find it there. The name Abraha and the destination of the army come from the traditional explanation. The surah itself draws our attention to what became of their plan."
  ]
};

const displayTitles = {
  discourses_fridge: "The Closed Door During a Fast",
  akhlaq_knock: "The Closed Door and the Library Book"
};

function account(id, metadata) {
  const story = read("stories/" + id + ".json");
  const bank = read("quiz/" + story.quizBank + "_quiz.json");
  const paragraphs = readings[id] || [story.summary, ...story.sections
    .filter(s => s.heading !== "Talk it over" && s.heading !== "Try it yourself" && s.label !== "Optional discussion")
    .flatMap(s => s.paragraphs)];
  // Fold each hadith teaching into the scene it illustrates.
  if (id.startsWith("golden_")) {
    for (let i = paragraphs.length - 1; i > 0; i--) {
      const text = paragraphs[i].replace(/^(?:Related teaching|Teaching) · /, "");
      if (text !== paragraphs[i]) {
        paragraphs[i - 1] += " " + text;
        paragraphs.splice(i, 1);
      }
    }
  }
  const quiz = bank.map(q => {
    if (!q.options.includes(q.answer) || new Set(q.options).size !== q.options.length ||
        q.options.length < 2 || !q.question || !q.explanation) throw Error("Invalid quiz " + id);
    return [q.question, q.answer, ...q.options.filter(x => x !== q.answer), q.explanation];
  });
  if (story.id !== id || quiz.length !== metadata.questionCount || quiz.length < 10 ||
      paragraphs.length < 2 || paragraphs.some(p => !p?.trim())) throw Error("Incomplete topic " + id);
  return { paragraphs, quiz, note: story.editorialNote };
}

// Build one small downloadable collection per group. The first page load
// needs only the searchable titles. Source lessons remain the single authority.
export function topicLibrary(group, stories, books, update) {
  const bundle = Object.create(null);
  const sections = group.sections.map((section, index) => {
    const chapters = section.items.flatMap(item => {
      if (item.id) return [{ title: "", lessons: [item.id], level: item.level }];
      const book = books.find(b => b.page === item.page);
      const parts = book.chapters.map(c => ({ ...c, book: book.title, level: item.level }));
      // This standalone reading belongs alongside the other surah lessons.
      if (book.id === "duha") parts.push({title: "Surah al-Fil", level: item.level, lessons: ["year_of_elephant"]});
      return parts;
    });
    const total = chapters.reduce((n,c) => n + c.lessons.length, 0);
    let number = 0;
    const contents = chapters.map(chapter => {
      const entries = chapter.lessons.map(id => {
        const story = stories.get(id);
        if (bundle[id]) throw Error("Duplicate topic " + id);
        bundle[id] = account(id, story);
        return `<details class="prophet-path" id="topic-${id}" data-story="${id}" data-topic-id="${story.topicId}" data-level="${chapter.level}">
<summary><span class="path-number">${String(++number).padStart(2, "0")}</span><span><b>${escape(displayTitles[id] || story.title)}</b><small>${escape(story.subtitle)}</small></span><small>${story.questionCount} questions</small></summary>
<div class="topic-content"><a href="story.html?id=${id}">Read the original lesson</a></div>
</details>`;
      }).join("\n");
      if (!chapter.title) return entries;
      const heading = `<small>${escape(chapter.book || "Qur’an")}</small>${escape(chapter.title)}`;
      return total > 25
        ? `<details class="topic-chapter"><summary>${heading}</summary>${entries}</details>`
        : `<section class="topic-chapter"><h4>${heading}</h4>${entries}</section>`;
    }).join("\n");
    return `<details class="topic-section" id="${section.anchor || group.id + "-section-" + (index + 1)}">
<summary><b>${escape(section.title)}</b><span>${total} ${total === 1 ? "story" : "stories"}</span></summary>
${contents}
</details>`;
  });
  const file = "assets/topics-" + group.id + ".json";
  const data = JSON.stringify(bundle) + "\n";
  update(file, data);
  const version = createHash("sha256").update(data).digest("hex").slice(0, 10);
  return [Object.keys(bundle).length + " stories", () =>
    `<div class="prophet-library topic-library" data-collection="${file}?v=${version}">${sections.join("\n")}</div>\n`];
}
