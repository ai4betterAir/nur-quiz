import fs from "node:fs";
import path from "node:path";

const root=path.resolve(import.meta.dirname,"..");
const read=file=>JSON.parse(fs.readFileSync(path.join(root,file),"utf8"));
const errors=[];
const index=read("stories/index.json");
if(!Array.isArray(index)||!index.length)errors.push("stories/index.json must list at least one story");
const ids=new Set();
function checkGuide(story, questions, file) {
  const sources = new Map(story.sources.map(source => [source.id, source]));
  if (sources.size !== story.sources.length) errors.push(file + ": duplicate reference id");
  for (const source of sources.values()) {
    if (!source.title || !source.locator || !(source.file || source.url?.startsWith("https://"))) {
      errors.push(file + ": incomplete reference " + source.id);
    }
  }
  for (const [i, part] of story.sections.entries()) {
    const set = questions.filter(q => q.guideSection === i + 1);
    if (set.length !== part.questionCount || !set.length || set.length > 10) {
      errors.push(file + ": invalid practice count for reading " + (i + 1));
    }
  }
  for (const [i, q] of questions.entries()) {
    const section = story.sections[q.guideSection - 1];
    const refs = (q.sourceIds || []).map(id => sources.get(id));
    if (!Number.isInteger(q.guideSection) || !section ||
        !refs.every(ref => ref && section.sourceIds.includes(ref.id))) {
      errors.push(file + ": missing reading or reference for question " + (i + 1));
      continue;
    }
    const note = refs.map(ref => ref.title + " " + ref.locator).join(" · ");
    if (q.sourceNote !== note) errors.push(file + ": citation mismatch for question " + (i + 1));
  }
}
for(const entry of index){
  if(!entry.id||ids.has(entry.id))errors.push(`duplicate or missing story id: ${entry.id||"(missing)"}`);
  ids.add(entry.id);
  const storyFile=`stories/${entry.id}.json`,bankFile=`quiz/${entry.quizBank}_quiz.json`;
  if(!fs.existsSync(path.join(root,storyFile))){errors.push(`${storyFile} is missing`);continue}
  if(!fs.existsSync(path.join(root,bankFile))){errors.push(`${bankFile} is missing`);continue}
  const story=read(storyFile),questions=read(bankFile),sourceIds=new Set((story.sources||[]).map(source=>source.id));
  if(story.id!==entry.id)errors.push(`${storyFile}: id does not match index`);
  if(story.quizBank!==entry.quizBank)errors.push(`${storyFile}: quizBank does not match index`);
  if(!story.editorialNote||!story.summary)errors.push(`${storyFile}: missing editorial note or summary`);
  if(!Array.isArray(story.sections)||!story.sections.length)errors.push(`${storyFile}: no story sections`);
  if(!Array.isArray(story.sources)||!story.sources.some(source=>source.kind==="primary"))errors.push(`${storyFile}: no primary source`);
  for(const section of story.sections||[])for(const sourceId of section.sourceIds||[])if(!sourceIds.has(sourceId))errors.push(`${storyFile}: section references unknown source ${sourceId}`);
  if(!Array.isArray(questions)||questions.length!==entry.questionCount)errors.push(`${bankFile}: expected ${entry.questionCount} questions, found ${questions.length}`);
  const normalise = text => text.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  if (questions.length < 10 || new Set(questions.map(q => normalise(q.question))).size !== questions.length) {
    errors.push(bankFile + ": expected at least 10 questions with distinct prompts");
  }
  for (const q of questions) {
    if (new Set(q.options.map(option => option.trim().toLowerCase().replace(/\s+/g, " "))).size !== q.options.length) errors.push(bankFile + ": repeated answer choice in " + q.question);
  }
  if (story.topicGuide) checkGuide(story, questions, bankFile);
  for(const [number,question] of questions.entries()){
    if(question.storyId!==entry.id)errors.push(`${bankFile}[${number}]: storyId does not match`);
    if(!Array.isArray(question.sourceIds)||!question.sourceIds.length)errors.push(`${bankFile}[${number}]: missing sourceIds`);
    for(const sourceId of question.sourceIds||[])if(!sourceIds.has(sourceId))errors.push(`${bankFile}[${number}]: unknown source ${sourceId}`);
  }
}
if(errors.length){console.error(`Story validation failed:\n- ${errors.join("\n- ")}`);process.exit(1)}
console.log(`Story validation passed: ${index.length} story unit, ${index.reduce((sum,item)=>sum+item.questionCount,0)} referenced questions.`);
