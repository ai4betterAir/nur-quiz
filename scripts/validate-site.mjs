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

const activeQuestions = [...activeBanks].reduce((count, file) => count + JSON.parse(read(file)).length, 0);
if (errors.length) {
  console.error(`Validation failed with ${errors.length} issue(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

console.log(`Validation passed: ${htmlFiles.length} pages, ${activeBanks.size} active banks, ${activeQuestions} active questions.`);
