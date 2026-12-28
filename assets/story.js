"use strict";
const root=document.getElementById("story-content");
const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el};
const storyId=new URLSearchParams(location.search).get("id")||"year_of_elephant";
function sourceLine(source){const wrap=node("article","story-source"),title=node("h3"),kind=node("span","source-kind",source.kind),name=source.url?node("a","",source.title):node("span","",source.title);if(source.url){name.href=source.url;name.target="_blank";name.rel="noopener noreferrer"}title.append(kind,name);wrap.append(title,node("small","",source.locator),node("p","",source.usage));if(source.file)wrap.append(node("small","","Source file · "+source.file.split("/").pop()));return wrap}
const route = prophetContext(new URLSearchParams(location.search), storyId);

function prophetNav(quiz, back, kicker) {
  const { path, index, items, overview, url } = route;
  kicker.textContent = path.title + " · Reading " + (index + 1) + " of " + items.length;
  back.href = overview;
  back.textContent = "Back to " + path.title;
  const nav = node("nav", "reading-nav");
  nav.setAttribute("aria-label", path.title);
  nav.append(quiz.cloneNode(true), back.cloneNode(true));
  for (const [offset, rel, label] of [[-1, "prev", "← Previous reading"], [1, "next", "Next reading →"]]) {
    const next = items[index + offset];
    if (!next) continue;
    const [id, part] = next.split(":");
    const title = STORIES.find(s => s.id === id).title + (part ? " · Reading " + part : "");
    const a = node("a", "reading-" + rel);
    a.href = url(next);
    a.rel = rel;
    a.append(node("small", "", label), node("strong", "", title));
    nav.append(a);
  }
  return nav;
}

function readingNav(story, quiz, back, kicker) {
  if (route) return prophetNav(quiz, back, kicker);
  const params = new URLSearchParams(location.search);
  const booksFor = id => READING_BOOKS.filter(item => item.chapters.some(chapter => chapter.lessons.includes(id)));
  const candidates = booksFor(story.id);
  const book = candidates.find(item => item.id === params.get("book")) || candidates[0];
  if (!book) return null;
  if (book.id === "excellent" || book.id === "sahaba" || book.id === "umar") {
    try { localStorage.setItem(`noorverse.${book.id}.bookmark`, story.id); }
    catch { /* Reading still works without browser storage. */ }
  }
  const newOnly = book.newPrefix && story.id.startsWith(book.newPrefix) &&
    params.get("view") === "new";
  const context = id => booksFor(id)[0] === book ? "" : "&book=" + encodeURIComponent(book.id);
  quiz.href += context(story.id);
  const ids = book.chapters.flatMap(chapter => chapter.lessons)
    .filter(id => !newOnly || id.startsWith(book.newPrefix));
  if (newOnly) quiz.href += "&view=new";
  const position = ids.indexOf(story.id);
  const chapter = book.chapters.find(item => item.lessons.includes(story.id));
  kicker.textContent = chapter.title + (story.topicGuide ? " · Guide " : " · Lesson ") + (position + 1) + " of " + ids.length;
  back.href = book.page + (newOnly ? "?view=new" : "") + "#" + story.id;
  back.textContent = story.topicGuide ? "All topic guides" : "Book contents";
  const nav = node("nav", "reading-nav");
  nav.setAttribute("aria-label", book.title);
  function adjacent(id, direction, label) {
    const entry = STORIES.find(item => item.id === id);
    if (!entry) return;
    const link = node("a", "reading-" + direction);
    link.href = "story.html?id=" + entry.id + context(entry.id) + (newOnly ? "&view=new" : "");
    link.rel = direction;
    link.append(node("small", "", label), node("strong", "", entry.title));
    nav.append(link);
  }
  adjacent(ids[position - 1], "prev", "← Previous lesson");
  nav.append(quiz.cloneNode(true), back.cloneNode(true));
  adjacent(ids[position + 1], "next", "Next lesson →");
  return nav;
}

function addGuidePart(card, story, section, number, quiz) {
  card.id = "part-" + number;
  card.tabIndex = -1;
  const actions = node("div", "guide-part-actions");
  const practice = node("a", "story-button", "Practise " + section.questionCount + " questions →");
  practice.href = route ? quiz.href : quiz.href + "&part=" + number;
  practice.setAttribute("aria-label", "Practise " + section.questionCount + " questions on " + section.heading);
  const details = node("details", "guide-references");
  details.append(node("summary", "", "Check sources (" + section.sourceIds.length + ")"));
  for (const id of section.sourceIds) {
    details.append(sourceLine(story.sources.find(item => item.id === id)));
  }
  actions.append(practice, details);
  card.append(actions);
}

function addGuideActions(quiz, actions, story) {
  quiz.textContent = route ? "Practise this reading" : "Practise across the guide";
  const test = node("a", "story-button secondary", "Take a test");
  test.href = quiz.href.replace("mode=practice", "mode=test");
  actions.insertBefore(test, quiz.nextSibling);
}

function workbookActivity(activity) {
  const panel = node("section", "workbook-match");
  const heading = node("h2", "", "Match the clues");
  heading.id = "match-heading";
  panel.setAttribute("aria-labelledby", heading.id);
  panel.append(heading, node("p", "", "Choose a match for each clue. Use each answer once."));
  const options = activity.pairs.map(pair => pair[1]);
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  const rows = activity.pairs.map(([clue, answer], i) => {
    const row = node("div", "match-row");
    const label = node("label", "", clue);
    const select = node("select");
    select.id = "match-" + i;
    label.htmlFor = select.id;
    select.add(new Option("Choose an answer", ""));
    options.forEach(option => select.add(new Option(option, option)));
    const note = node("span", "match-note");
    note.id = select.id + "-note";
    select.setAttribute("aria-describedby", note.id);
    row.append(label, select, note);
    panel.append(row);
    return { select, note, answer };
  });
  const controls = node("div", "match-controls");
  const check = node("button", "story-button", "Check matches");
  const reset = node("button", "match-reset", "Start again");
  check.type = reset.type = "button";
  const result = node("p", "match-result");
  result.setAttribute("role", "status");
  function clear(row) {
    row.note.textContent = "";
    row.select.removeAttribute("aria-invalid");
    result.textContent = "";
  }
  rows.forEach(row => row.select.addEventListener("change", () => clear(row)));
  check.addEventListener("click", () => {
    let score = 0;
    for (const { select, note, answer } of rows) {
      const correct = select.value === answer;
      if (correct) score++;
      note.textContent = correct ? "✓ Correct" : select.value ? "Try again" : "Choose a match";
      select.setAttribute("aria-invalid", String(!correct));
    }
    result.textContent = score === rows.length
      ? "All three match! You’re ready for the quiz."
      : score + " of " + rows.length + " correct. Keep the correct answers and try the other clues again.";
  });
  reset.addEventListener("click", () => {
    rows.forEach(row => {
      row.select.value = "";
      clear(row);
    });
    rows[0].select.focus();
  });
  controls.append(check, reset);
  panel.append(controls, result);
  const related = STORIES.find(item => item.id === activity.related);
  if (related) {
    const link = node("a", "match-related", "Read the storybook companion · " + related.title + " →");
    link.href = "story.html?id=" + encodeURIComponent(related.id);
    panel.append(link);
  }
  return panel;
}

async function load(){if(!/^[a-z0-9_]+$/.test(storyId))throw Error("Choose a valid story.");const response=await fetch("stories/"+storyId+".json");if(!response.ok)throw Error("This story is not available.");const story=await response.json();
const entry=STORIES.find(item=>item.id===story.id);
if(!entry)throw Error("The quiz for this story is unavailable.");
const shell=node("div","story-shell"),crumb=node("p","story-crumb"),home=node("a","","Home"),islamic=node("a","","Islamic Studies");home.href="index.html";islamic.href="islamic-history.html";crumb.append(home," / ",islamic," / ",story.title);const hero=node("section","story-hero"),kicker=node("span","story-kicker","Explore · Read · Check sources"),h1=node("h1","",story.title),subtitle=node("p","",story.subtitle),actions=node("div","story-actions"),quiz=node("a","story-button","Take the "+entry.questionCount+"-question quiz"),back=node("a","story-button secondary","Back to Islamic Studies");quiz.href="quiz.html?subject="+encodeURIComponent(story.subjectId)+"&topic="+encodeURIComponent(story.topicId)+"&story="+encodeURIComponent(story.id)+"&mode=practice&group=all&difficulty=all";back.href="islamic-history.html";if (route) {
  islamic.href = route.overview;
  islamic.textContent = route.path.title;
  quiz.href += route.pathParam;
  if (route.part) {
    const section = story.sections[Number(route.part) - 1];
    h1.textContent = section.heading;
    subtitle.textContent = story.title + " · Reading " + route.part;
    quiz.href += "&part=" + route.part;
  }
}
actions.append(quiz,back);
if(story.topicGuide || route) addGuideActions(quiz,actions,story);
if (route && !route.part) quiz.textContent = "Practice · " + entry.questionCount + " questions";
hero.dataset.story=story.id;hero.append(kicker,h1,subtitle,actions);const disclosure=node("aside","story-disclosure",story.editorialNote),summary=node("section","story-summary");summary.append(node("h2","",story.topicGuide?"In this guide":"Story overview"),node("p","",story.summary));shell.append(crumb,hero,disclosure,summary);for(const [i,section] of story.sections.entries()){if (route?.part && i+1 !== Number(route.part)) continue;const card=node("section","story-section");card.dataset.certainty=section.certainty;card.append(node("span","story-label",section.label),node("h2","",section.heading));section.paragraphs.forEach(text=>card.append(node("p","",text)));if (story.topicGuide) addGuidePart(card,story,section,i+1,quiz);shell.append(card)}
if (story.workbookActivity) shell.append(workbookActivity(story.workbookActivity));
const points=node("section","story-points"),list=node("ul");story.keyPoints.forEach(text=>list.append(node("li","",text)));points.append(node("h2","","Key points to remember"),list);if (!route?.part) shell.append(points);
if (route) {
  const original = node("a", "story-button secondary", route.part ? "Open full guide" : "Open original lesson");
  original.href = "story.html?id=" + storyId + (route.part ? "#part-" + route.part : "");
  actions.append(original);
}
const reading = readingNav(story, quiz, back, kicker);
if (reading) shell.append(reading);
if (!story.topicGuide) {
  const sources = node("section", "story-sources");
  sources.append(node("h2", "", "Sources and how they were used"),
    node("p", "", "External references are identified explicitly. Traditional reports are not presented as Qur’anic wording."));
  story.sources.forEach(source => sources.append(sourceLine(source)));
  shell.append(sources);
}
document.title = h1.textContent + " | NURYN";
root.replaceChildren(shell);
const target = !route && story.topicGuide && /^#part-\d+$/.test(location.hash) && document.getElementById(location.hash.slice(1));
h1.tabIndex = -1;
(target || h1).focus({ preventScroll: true });
if (target) {
  target.classList.add("guide-return");
  target.scrollIntoView({ block: "start", behavior: "instant" });
}
}
load().catch(error=>{const box=node("div","story-error");box.append(node("h1","","Story unavailable"),node("p","",error.message));const link=node("a","story-button","Return to Islamic Studies");link.href="islamic-history.html";box.append(link);root.replaceChildren(box)});
