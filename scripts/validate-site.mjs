import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const errors = [];
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const exists = file => fs.existsSync(path.join(root, file));

const htmlFiles = fs.readdirSync(root).filter(file => file.endsWith(".html"));
for (const file of htmlFiles) {
  const html = read(file);
  if (!/<html\s+lang="en"/i.test(html)) errors.push(`${file}: missing page language`);
  if (!/<meta\s+name="viewport"/i.test(html)) errors.push(`${file}: missing viewport metadata`);
  if (!/<title>[^<]+<\/title>/i.test(html)) errors.push(`${file}: missing title`);
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) errors.push(`${file}: missing description`);
  if ((html.match(/<h1\b/gi) || []).length !== 1) errors.push(`${file}: expected exactly one h1`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicateIds.length) errors.push(`${file}: duplicate id(s): ${[...new Set(duplicateIds)].join(", ")}`);

  for (const match of html.matchAll(/(?:href|src)="([^"#?]+)(?:[?#][^"]*)?"/g)) {
    const target = match[1];
    if (/^(?:https?:|mailto:|tel:|data:|javascript:)/.test(target)) continue;
    const localPath = path.normalize(path.join(path.dirname(file), target));
    if (!exists(localPath)) errors.push(`${file}: missing local target ${target}`);
  }
}

for (const file of fs.readdirSync(path.join(root, "assets")).filter(file => file.endsWith(".js"))) {
  try {
    new vm.Script(read(path.join("assets", file)), { filename: file });
  } catch (error) {
    errors.push(`assets/${file}: ${error.message}`);
  }
}

const catalogSource = read("assets/catalog.js");
const { CATALOG, TOPIC_GROUPS } = vm.runInNewContext(`${catalogSource};({CATALOG, TOPIC_GROUPS})`);
const activeBanks = new Set();
const seenQuestions = new Map();
for (const subject of CATALOG) {
  for (const [topicName, topicId, advertisedCount] of subject.topics) {
    const bankIds = TOPIC_GROUPS[topicId] || [topicId];
    let actualCount = 0;
    for (const bankId of bankIds) {
      const file = `quiz/${bankId}_quiz.json`;
      if (activeBanks.has(file)) errors.push(file + " occurs more than once in the catalogue");
      activeBanks.add(file);
      if (!exists(file)) {
        errors.push(`${subject.name} / ${topicName}: missing ${file}`);
        continue;
      }
      let questions;
      try {
        questions = JSON.parse(read(file));
      } catch (error) {
        errors.push(`${file}: invalid JSON (${error.message})`);
        continue;
      }
      if (!Array.isArray(questions)) {
        errors.push(`${file}: question bank must be an array`);
        continue;
      }
      actualCount += questions.length;
      questions.forEach((question, index) => {
        const at = `${file}[${index}]`;
        if (!question || typeof question.question !== "string" || !question.question.trim()) errors.push(`${at}: missing question`);
        const prompt = String(question?.question ?? "").trim().toLowerCase();
        if (seenQuestions.has(prompt)) errors.push(at + ": repeats " + seenQuestions.get(prompt));
        seenQuestions.set(prompt, at);
        if (!Array.isArray(question?.options) || question.options.length < 2) errors.push(`${at}: needs at least two options`);
        else if (new Set(question.options).size !== question.options.length) errors.push(`${at}: duplicate options`);
        if (!question?.options?.includes(question.answer)) errors.push(`${at}: answer is absent from options`);
        if (typeof question?.explanation !== "string" || !question.explanation.trim()) errors.push(`${at}: missing explanation`);
        if (!["little", "junior", "young", "senior", "open"].includes(question?.learningGroup)) errors.push(`${at}: invalid learningGroup`);
        if (!["easy", "medium", "hard"].includes(question?.difficulty)) errors.push(`${at}: invalid difficulty`);
      });
    }
    if (actualCount !== advertisedCount) errors.push(`${subject.name} / ${topicName}: advertises ${advertisedCount}, found ${actualCount}`);
  }
}

// The dashboard mixes embedded accounts with seven lazy-loaded topic files.
// Check the rows delivered to readers, including their final feedback field.
const dashboard = read("islamic-history.html");
const references = vm.runInNewContext(read("assets/answer-sources.js") + "\n" +
  read("assets/answer-references.js") + "\nNurReferences");
const prompts = new Map();
const fingerprints = new Set();
const coverage = {source: 0, context: 0, reading: 0};
for (const page of [dashboard, read("quiz.html")]) {
  for (const asset of ["answer-sources.js", "answer-references.js", "answer-references.css"]) {
    if (!page.includes("assets/" + asset)) errors.push("Missing answer asset " + asset);
  }
}
const lessons = new Set();
const clean = text => text.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const decode = text => text.replaceAll("&quot;", '"').replaceAll("&lt;", "<")
  .replaceAll("&gt;", ">").replaceAll("&amp;", "&");

function checkLesson(id, quiz, paragraphs) {
  if (lessons.has(id)) errors.push("Repeated lesson " + id);
  lessons.add(id);
  if (!Array.isArray(quiz) || quiz.length < 10) {
    errors.push(id + " needs at least ten questions");
    return;
  }
  const passage = paragraphs && clean(paragraphs.join(" "));
  for (const [i, row] of quiz.entries()) {
    const at = id + " question " + (i + 1);
    if (!Array.isArray(row) || row.length < 4 || row.some(x => typeof x !== "string" || !x.trim())) {
      errors.push(at + " has missing text");
      continue;
    }
    const [question, answer] = row;
    const args = [question, answer, row.at(-1)];
    const fingerprint = references.fingerprint(...args);
    const entry = references.lookup(...args);
    if (fingerprints.has(fingerprint)) errors.push(at + " has a duplicate reference key");
    fingerprints.add(fingerprint);
    if (!entry || entry.id !== id || !Object.hasOwn(coverage, entry.kind)) {
      errors.push(at + " needs a source review for key " + fingerprint);
    } else {
      const {kind, codes} = entry;
      coverage[kind]++;
      if ((kind === "reading") !== (codes.length === 0) || new Set(codes).size !== codes.length ||
          codes.some(code => !references.resolve(code))) errors.push(at + " has invalid citations");
    }
    const key = clean(question);
    if (prompts.has(key)) errors.push(at + " repeats " + prompts.get(key));
    prompts.set(key, at);
    const choices = row.slice(1, -1).map(x => x.trim().normalize("NFKC").toLowerCase());
    if (new Set(choices).size !== choices.length) errors.push(at + " repeats a choice");
    if (clean(row.at(-1)) === clean(answer)) errors.push(at + " needs an explanation beyond the answer");
    if (!passage) continue;
    if (/^Which (sentence appears word for word|line is quoted|sentence is taken directly)/.test(question)) {
      const inText = row.slice(1, -1).filter(choice => passage.includes(clean(choice)));
      if (inText.length !== 1 || inText[0] !== answer) errors.push(at + " has no unique quotation");
    }
    if (question.startsWith("Which sentence comes immediately ")) {
      const quote = question.split("? “").at(-1);
      const pair = question.startsWith("Which sentence comes immediately before") ?
        answer + quote : quote + answer;
      if (!passage.includes(clean(pair))) errors.push(at + " no longer matches the sentence order");
    }
  }
}

for (const [, id, data] of dashboard.matchAll(/data-life="([^"]+)" data-test="([^"]+)"/g)) {
  checkLesson(id, JSON.parse(decode(data)));
}
for (const [, file] of dashboard.matchAll(/data-collection="(assets\/topics-[\w-]+\.json)\?v=[^"]+"/g)) {
  for (const [id, lesson] of Object.entries(JSON.parse(read(file)))) {
    checkLesson(id, lesson.quiz, lesson.paragraphs);
    const {quizBank} = JSON.parse(read("stories/" + id + ".json"));
    const questions = JSON.parse(read("quiz/" + quizBank + "_quiz.json"));
    for (const [i, q] of questions.entries()) {
      if (!Object.hasOwn(q, "references")) continue;
      const entry = references.lookup(q.question, q.answer, q.explanation);
      if (entry?.id !== id || entry.kind !== "source" || !entry.codes.length ||
          JSON.stringify(q.references) !== JSON.stringify(entry.codes)) {
        errors.push(id + " question " + (i + 1) + " has inconsistent answer references");
      }
    }
  }
}
for (const [, id] of dashboard.matchAll(/data-story="([^"]+)"/g)) {
  if (!lessons.has(id)) errors.push("Missing topic quiz " + id);
}
if (references.size !== prompts.size) errors.push("Answer source count does not match dashboard");
console.log("Answer sources", coverage);
if (!lessons.size) errors.push("No dashboard lessons detected");
console.log("Checked " + lessons.size + " dashboard stories and " + prompts.size + " distinct prompts.");

const activeQuestions = [...activeBanks].reduce((count, file) => count + JSON.parse(read(file)).length, 0);
if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

console.log(`Validation passed: ${htmlFiles.length} pages, ${activeBanks.size} active banks, ${activeQuestions} active questions.`);
