import fs from "node:fs";
import path from "node:path";

const root=path.resolve(import.meta.dirname,"..");
const read=file=>JSON.parse(fs.readFileSync(path.join(root,file),"utf8"));
const errors=[];
const index=read("stories/index.json");
if(!Array.isArray(index)||!index.length)errors.push("stories/index.json must list at least one story");
const ids=new Set();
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
  for(const [number,question] of questions.entries()){
    if(question.storyId!==entry.id)errors.push(`${bankFile}[${number}]: storyId does not match`);
    if(!Array.isArray(question.sourceIds)||!question.sourceIds.length)errors.push(`${bankFile}[${number}]: missing sourceIds`);
    for(const sourceId of question.sourceIds||[])if(!sourceIds.has(sourceId))errors.push(`${bankFile}[${number}]: unknown source ${sourceId}`);
  }
}
if(errors.length){console.error(`Story validation failed:\n- ${errors.join("\n- ")}`);process.exit(1)}
console.log(`Story validation passed: ${index.length} story unit, ${index.reduce((sum,item)=>sum+item.questionCount,0)} referenced questions.`);
