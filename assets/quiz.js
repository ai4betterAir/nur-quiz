"use strict";
const params=new URLSearchParams(location.search);
const subjectId=params.get("subject"),rawTopic=params.get("topic"),storyId=params.get("story"),storyMeta=typeof STORIES!=="undefined"?STORIES.find(s=>s.id===storyId):null;
const guidePart = storyMeta?.topicGuide ? params.get("part") : null;
const subject=subjectId==="all"?{id:"all",name:"All Subjects",topics:CATALOG.flatMap(s=>s.topics)}:CATALOG.find(s=>s.id===subjectId);
const topic=subjectId==="general-knowledge"&&["world_geography","countries_capitals","world_facts"].includes(rawTopic)?"gk_world":(TOPIC_ALIASES[rawTopic]||rawTopic);
const mode=params.get("mode")==="test"?"test":"practice";
const main=document.getElementById("quiz-main"),get=id=>document.getElementById(id);
const label=subjectId==="islamic-history"?"Islamic Studies":subject?.name||"Quiz";
const route = subjectId === "islamic-history" ? prophetContext(params, storyId) : null;
const backHref = route?.overview || (subject && subject.id !== "all" ? subject.id + ".html" : "index.html#subjects");
const node=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el};
const link=(txt,href,cls)=>{const a=node("a",cls,txt);a.href=href;return a};
const btn=(txt,cls,fn,disabled=false)=>{const b=node("button","qbtn "+cls,txt);b.type="button";b.disabled=disabled;b.addEventListener("click",fn);return b};
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const distinct=a=>[...new Map(a.map(q=>[q.question.trim().toLowerCase(),q])).values()];
const art={gk_world:"gk-world",gk_australia:"gk-australia",gk_society:"gk-society",gk_history:"gk-history",gk_nature:"gk-nature",gk_science:"gk-science",gk_inventions:"gk-inventions",gk_arts:"gk-arts",gk_sports:"gk-world",science_physics:"science-physics",science_chemistry:"science-chemistry",science_biology:"science-biology",science_space:"science-space",science_earth:"science-earth",science_everyday:"science-everyday",islam_quran:"islamic-quran",islam_hadith:"islamic-hadith",islam_seerah:"islamic-seerah",islam_fiqh:"islamic-fiqh",islam_history:"islamic-history",islam_prophets:"islamic-prophets",islam_worship:"islamic-worship",islam_manners:"islamic-manners"};
const symbols={"general-knowledge":'<circle cx="24" cy="24" r="19"/><ellipse cx="24" cy="24" rx="8" ry="19"/><path d="M5 24h38M9 13h30M9 35h30"/>',science:'<ellipse cx="24" cy="24" rx="21" ry="8"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)"/><circle cx="24" cy="24" r="4" fill="#ffe090"/>',"islamic-history":'<path d="M12 24v-3q0-8 12-16 12 8 12 16v3v16H12zM20 40V30q4-6 8 0v10M5 40V16l3-5 3 5v24m26 0V16l3-5 3 5v24M2 40h44"/><path d="M28 1a4 4 0 1 0 3 6 5 5 0 0 1-3-6" fill="#ffe090"/>',all:'<path d="M24 13Q12 5 3 9v29q11-4 21 4 10-8 21-4V9q-9-4-21 4v29"/>'};
let questions=[],index=0,topicName="",attempts=[],drafts=[],flagged=new Set(),retry=false,finished=false,deadline=0,timerId=null,stage="loading";
function readHistory(){try{const r=JSON.parse(localStorage.getItem("nur-quiz-progress-v1")||"[]");return Array.isArray(r)?r.filter(x=>x&&typeof x==="object"):[]}catch{return []}}
function score(){return attempts.filter(a=>a&&a.correct).length}
function answered(){return drafts.filter(x=>x!==null).length}
function focusHeading(el){el.tabIndex=-1;el.focus({preventScroll:true});if(main.getBoundingClientRect().top<0||main.getBoundingClientRect().top>innerHeight*.75)main.scrollIntoView({block:"start",behavior:"auto"})}
function setSide(){get("quiz-total").textContent=questions.length;get("score-label").textContent=mode==="test"&&!finished?"Remaining": "Correct answers";get("score").textContent=mode==="test"&&!finished?String(questions.length-answered()):score()+" / "+questions.length}
function timeText(){const s=Math.max(0,Math.ceil((deadline-Date.now())/1000));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function tick(){if(mode!=="test"||finished)return;get("quiz-time").textContent=timeText();if(Date.now()>=deadline){finish("Time is up. Your test has been submitted.")}}
function clearTimer(){if(timerId!==null){clearInterval(timerId);timerId=null}}
function fail(e){clearTimer();stage="error";main.replaceChildren(node("h2","premium-question","Quiz unavailable"),node("p","",e.message||"Questions could not be loaded."),link("Return to topics",backHref,"qbtn primary"))}
function headerUI(){const fragment=document.createDocumentFragment();const top=node("div","premium-top");top.append(node("span","","Question "+(index+1)+" of "+questions.length),node("span","premium-tag",topicName+" · "+(mode==="test"?"Test":"Practice")+" · "+difficultyLabel(questions[index]?.difficulty||"all")));const progress=node("div","premium-progress");progress.setAttribute("role","progressbar");progress.setAttribute("aria-label","Quiz progress");const done=mode==="test"?answered():attempts.filter(Boolean).length;progress.setAttribute("aria-valuemin","0");progress.setAttribute("aria-valuemax",String(questions.length));progress.setAttribute("aria-valuenow",String(done));const fill=node("span");fill.style.width=(100*done/questions.length)+"%";progress.append(fill);fragment.append(top,progress);return fragment}
async function load(){if(storyId&&(!storyMeta||storyMeta.subjectId!==subjectId||storyMeta.topicId!==topic))throw Error("This story quiz is unavailable. Choose a story from Islamic Studies.");if(!subject)throw Error("Choose a valid subject from the home page.");const chosen=topic==="mixed"?subject.topics:subject.topics.filter(t=>t[1]===topic);if(!chosen.length)throw Error("Choose a valid topic.");
topicName=storyMeta&&storyMeta.subjectId===subjectId&&storyMeta.topicId===topic?storyMeta.title:(topic==="mixed"?"Mixed quiz":chosen[0][0]);if (guidePart !== null) {
  if (!/^[1-9]\d*$/.test(guidePart)) throw Error("Choose a part from the study guide.");
  topicName += " · Reading " + guidePart;
}
document.body.dataset.theme=subject.id;get("quiz-subject").textContent=label;get("quiz-banner-desc").textContent=subject.desc||"Explore all three subjects in one mixed challenge.";get("quiz-emblem").innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[subject.id]+'</svg>';
get("side-mode").textContent=mode==="test"?"YOUR TEST":"YOUR CHALLENGE";get("quiz-title").textContent=topicName+" · "+(mode==="test"?"Test":"Practice");get("quiz-subtitle").textContent=mode==="test"?"Answer the questions, review your choices and submit when ready. Explanations appear at the end.":"Choose an answer, learn from the explanation and continue at your own pace.";get("back-topic").href=backHref;get("quiz-crumb").replaceChildren(link("Home","index.html"),node("span","","›"),link(label,backHref),node("span","","›"),node("span","",topicName),node("span","","›"),node("span","",mode==="test"?"Test":"Practice"));
const nav=document.querySelector(".subject-menu summary");if(nav)nav.classList.add("active");document.querySelectorAll(".subject-menu-panel a").forEach(a=>{if(a.getAttribute("href")===backHref)a.setAttribute("aria-current","page")});
get("quiz-side-art").style.backgroundImage="url('assets/"+(art[topic]||({"general-knowledge":"gk-hero",science:"science-hero","islamic-history":"islamic-hero",all:"nur-library-hero"}[subject.id]))+".webp')";
const lists=await Promise.all(chosen.map(async t=>{const grouped=storyMeta&&storyMeta.subjectId===subjectId&&storyMeta.topicId===t[1]?[storyMeta.bankId]:(TOPIC_GROUPS[t[1]]||[t[1]]);const merged=await Promise.all(grouped.map(async id=>{const res=await fetch("quiz/"+id+"_quiz.json?v=11r");if(!res.ok)throw Error("A question bank could not be loaded: "+id);const data=await res.json();if(!Array.isArray(data))throw Error("Invalid question bank.");return data.filter(q=>q&&typeof q.question==="string"&&Array.isArray(q.options)&&q.options.length>1&&q.options.every(o=>typeof o==="string")&&q.options.includes(q.answer)&&typeof q.explanation==="string")}));return merged.flat()}));
if (guidePart !== null) {
  const selectedPart = lists[0].filter(q => q.storyId === storyId && q.guideSection === Number(guidePart));
  if (!selectedPart.length) throw Error("Choose an available reading from the study guide.");
  showSetup([selectedPart]);
} else {
  showSetup(lists);
}
}
const LEARNING_GROUPS=[["all","All learning groups","Any recommended age","✦"],["little","Little Explorers","5–7 years","01"],["junior","Junior Explorers","8–10 years","02"],["young","Young Scholars","11–13 years","03"],["senior","Senior Scholars","14–17 years","04"],["open","Open Challenge","18+ recommended","05"]];
const DIFFICULTIES=[["all","All levels","Mixed difficulty"],["easy","Easy","Basic recall"],["medium","Medium","Understanding"],["hard","Hard","More challenging"]];
let groupChoice=LEARNING_GROUPS.some(x=>x[0]===params.get("group"))?params.get("group"):"all",difficultyChoice=DIFFICULTIES.some(x=>x[0]===params.get("difficulty"))?params.get("difficulty"):"all";
const groupLabel=id=>LEARNING_GROUPS.find(x=>x[0]===id)?.[1]||"All learning groups";
const difficultyLabel=id=>DIFFICULTIES.find(x=>x[0]===id)?.[1]||"All levels";
function matches(q,g,d){return (g==="all"||q.learningGroup===g)&&(d==="all"||q.difficulty===d)}
function learningXP(q){return q.difficulty==="hard"?30:q.difficulty==="medium"?20:10}
function showSetup(lists){
stage="setup";const pool=distinct(lists.flat()),limit=mode==="test"?20:10;const heading=node("h2","premium-question","Create your "+(mode==="test"?"test":"practice")+" challenge");
const intro=node("p","setup-intro","Choose a recommended learning group and difficulty. You can explore any group, regardless of your age.");
const groups=node("div","setup-grid");groups.setAttribute("role","group");groups.setAttribute("aria-label","Learning group");
const diffs=node("div","setup-difficulty");diffs.setAttribute("role","group");diffs.setAttribute("aria-label","Difficulty");
const summary=node("div","setup-summary"),count=node("strong"),notice=node("p");summary.append(count,notice);summary.setAttribute("role","status");
const launch=btn("Start "+(mode==="test"?"test":"practice")+" →","primary",()=>beginQuiz(lists));
const groupButtons=[],difficultyButtons=[];
LEARNING_GROUPS.forEach(([id,name,age,symbol])=>{const button=btn("","setup-choice",()=>{groupChoice=id;refresh()});button.dataset.group=id;const icon=node("span","setup-number",symbol),text=node("div");text.append(node("strong","",name),node("small","",age));const amount=node("span","setup-count");button.append(icon,text,amount);groupButtons.push({id,button,amount});groups.append(button)});
DIFFICULTIES.forEach(([id,name,desc])=>{const button=btn("","setup-level",()=>{difficultyChoice=id;refresh()});button.dataset.level=id;button.append(node("strong","",name),node("small","",desc));const amount=node("span","setup-count");button.append(amount);difficultyButtons.push({id,button,amount});diffs.append(button)});
function refresh(){const available=pool.filter(q=>matches(q,groupChoice,difficultyChoice)).length;groupButtons.forEach(({id,button,amount})=>{button.setAttribute("aria-pressed",String(groupChoice===id));amount.textContent=pool.filter(q=>matches(q,id,difficultyChoice)).length+" Q"});difficultyButtons.forEach(({id,button,amount})=>{button.setAttribute("aria-pressed",String(difficultyChoice===id));amount.textContent=pool.filter(q=>matches(q,groupChoice,id)).length+" Q"});count.textContent=available+" matching question"+(available===1?"":"s")+" · "+Math.min(available,limit)+" in this session";notice.textContent=available===0?"No questions match this combination yet. Choose a different group or difficulty.":available<limit?"A shorter quiz will be offered. More questions are needed for this combination.":mode==="test"?"Time limit: "+limit+" minutes. Explanations appear after submission.":"Unlimited time, with explanations after each answer.";launch.disabled=available===0;get("quiz-total").textContent=Math.min(available,limit);get("quiz-time").textContent=mode==="test"?(Math.min(available,limit)+" min"):"No limit"}
const actions=node("div","premium-actions");actions.append(link(route ? "← Back to " + route.path.title : "← Back to topics",backHref,"qbtn"),launch);launch.classList.add("push-right");
main.replaceChildren(node("span","premium-tag",topicName+" · "+(mode==="test"?"Test":"Practice")),heading,intro,node("h3","setup-label","1. Select learning group"),groups,node("h3","setup-label","2. Choose difficulty"),diffs,summary,node("p","setup-note","Age and difficulty labels are provisional learning recommendations, not restrictions or curriculum certification. All groups and all levels preserve access to the full question bank."),actions);refresh();focusHeading(heading)
}
function beginQuiz(lists){
if(stage!=="setup")return;
const filtered=lists.map(list=>list.filter(q=>matches(q,groupChoice,difficultyChoice))),limit=mode==="test"?20:10;let sample;
if(subject.id==="all"){const allocations=mode==="test"?[7,6,7]:[3,3,4];let offset=0;const groups=CATALOG.map((s,i)=>{const pool=distinct(filtered.slice(offset,offset+s.topics.length).flat());offset+=s.topics.length;return shuffle(pool).slice(0,allocations[i])});sample=shuffle(distinct(groups.flat()));if(sample.length<limit){const seen=new Set(sample.map(q=>q.question.trim().toLowerCase()));sample.push(...shuffle(distinct(filtered.flat()).filter(q=>!seen.has(q.question.trim().toLowerCase()))).slice(0,limit-sample.length));sample=shuffle(sample)}}else sample=shuffle(distinct(filtered.flat())).slice(0,limit);
questions=sample.map(q=>({...q,options:shuffle([...new Set(q.options)])}));if(!questions.length)return;
attempts=Array(questions.length).fill(null);drafts=Array(questions.length).fill(null);
const best=readHistory().filter(x=>x.subject===subject.name&&(x.topicId===topic||TOPIC_ALIASES[x.topicId]===topic||x.topic===topicName)&&x.mode===mode&&(x.learningGroup||"all")===groupChoice&&(x.difficulty||"all")===difficultyChoice&&Number.isFinite(x.score)&&Number.isFinite(x.total)&&x.total>0).map(x=>Math.round(100*x.score/x.total));get("quiz-best").textContent=best.length?Math.max(...best)+"%":"—";
get("quiz-selection").textContent=groupLabel(groupChoice)+" · "+difficultyLabel(difficultyChoice);get("quiz-selection").hidden=false;
try{const u=new URL(location.href);u.searchParams.set("group",groupChoice);u.searchParams.set("difficulty",difficultyChoice);window.history.replaceState(null,"",u)}catch{}
if(mode==="test"){get("time-label").textContent="Time left";deadline=Date.now()+questions.length*60000;tick();timerId=setInterval(tick,250)}
setSide();renderQuestion()}
function go(i){if(finished||i<0||i>=questions.length)return;index=i;retry=false;if(mode==="practice"&&attempts[index])renderExplanation();else renderQuestion()}
// Keep numbered references meaningful when a question appears outside its lesson.
const readingTitles = new Map();
const readingContext = new Map();
for (const book of typeof READING_BOOKS === "undefined" ? [] : READING_BOOKS) {
  for (const chapter of book.chapters) {
    for (const id of chapter.lessons) {
      // A shared lesson keeps its first book unless opened from another one.
      if (!readingTitles.has(id)) readingTitles.set(id, book.title);
      else if (storyId === id && params.get("book") === book.id) {
        readingTitles.set(id, book.title);
        readingContext.set(id, "&book=" + encodeURIComponent(book.id));
      }
    }
  }
}
function renderQuestion(){if(finished)return;stage="question";const q=questions[index],head=headerUI(),title=node("h2","premium-question",q.question),divider=node("div","question-divider"),options=node("div","premium-options"),actions=node("div","premium-actions");
const bookTitle = readingTitles.get(q.storyId);
if (bookTitle) head.append(node("small", "question-book", bookTitle));
options.setAttribute("role","group");options.setAttribute("aria-label","Answer options");const choiceButtons=[];let selected=retry?null:drafts[index];const check=btn("Check answer →","primary push-right",()=>{if(selected===null)return;if(!attempts[index]){drafts[index]=selected;attempts[index]={selected,correct:selected===q.answer};setSide();renderExplanation()}else{retry=false;renderExplanation(selected)}},selected===null);
q.options.forEach((o,i)=>{const b=node("button","premium-option");b.type="button";b.setAttribute("aria-pressed",String(o===selected));b.append(node("span","premium-letter",String.fromCharCode(65+i)),node("span","",o),node("span","premium-radio"));b.addEventListener("click",()=>{selected=o;if(!retry)drafts[index]=o;choiceButtons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));check.disabled=false;if(mode==="test"){setSide();const nav=main.querySelector(".quiz-navigator");if(nav)nav.replaceWith(navigator());const p=main.querySelector(".premium-progress");if(p){p.firstElementChild.style.width=(100*answered()/questions.length)+"%";p.setAttribute("aria-valuenow",String(answered()))}}});choiceButtons.push(b);options.append(b)});
actions.append(btn("← Previous","",()=>go(index-1),index===0));
if(mode==="practice"){const hint=btn("✦ Hint","gold",()=>{const wrong=q.options.find(o=>o!==q.answer);const i=q.options.indexOf(wrong);if(i>=0){choiceButtons[i].disabled=true;if(selected===wrong){selected=null;if(!retry)drafts[index]=null;choiceButtons[i].setAttribute("aria-pressed","false");check.disabled=true}hint.disabled=true;hintText.textContent="One incorrect option has been eliminated. Consider the remaining choices.";hintText.hidden=false}},q.options.length<3);const hintText=node("p","hint-text");hintText.hidden=true;hintText.setAttribute("role","status");actions.append(hint,btn(retry?"Return to explanation":"Skip","",()=>{if(retry){retry=false;renderExplanation();return}if(!attempts[index]){attempts[index]={selected:null,correct:false,skipped:true};drafts[index]=null;setSide()}renderExplanation()}),check);main.replaceChildren(head,title,divider,options,hintText,actions)}else{actions.append(btn(flagged.has(index)?"★ Marked for review":"☆ Review later","gold",e=>{if(flagged.has(index))flagged.delete(index);else flagged.add(index);renderQuestion()}),btn("Next →","",()=>go(index+1),index===questions.length-1),btn("Submit test","primary push-right",confirmSubmit));main.replaceChildren(head,title,divider,options,actions,navigator(),node("p","navigator-note","Filled = answered · Gold dot = marked for review. You can change answers before submitting."))}
focusHeading(title)}
function navigator(){const nav=node("div","quiz-navigator");nav.setAttribute("aria-label","Jump to question");questions.forEach((q,i)=>{const b=btn(String(i+1),"",()=>go(i));b.className="qnum"+(drafts[i]!==null?" answered":"")+(i===index?" current":"")+(flagged.has(i)?" flagged":"");b.setAttribute("aria-label","Question "+(i+1)+(drafts[i]!==null?", answered":", unanswered")+(flagged.has(i)?", marked for review":""));if(i===index)b.setAttribute("aria-current","step");nav.append(b)});return nav}
function answerBox(label,value,bad){const el=node("div","answer-box"+(bad?" bad":""));el.append(node("small","",label),node("strong","",value));return el}
// Show sources only after checking a practice answer or submitting the test.
function appendGuideReference(container, question) {
  if (!question.sourceNote || !question.guideSection || !question.storyId) return;
  const reference = node("div", "guide-citation");
  reference.append(node("small", "", question.sourceNote));
  const target = route ? route.url(route.key) : "story.html?id=" + encodeURIComponent(question.storyId) + "#part-" + question.guideSection;
  reference.append(link("Read the passage →", target, "story-explore-link"));
  container.append(reference);
}

function renderExplanation(retryAnswer){if(finished)return;stage="explanation";const q=questions[index],a=attempts[index];if(!a){renderQuestion();return}const shown=retryAnswer!==undefined?{selected:retryAnswer,correct:retryAnswer===q.answer}:a;const status=shown.skipped?"skipped":shown.correct?"correct":"wrong";const head=headerUI(),banner=node("div","feedback-head "+status),words=node("div"),h=node("h2","",shown.skipped?"Let's learn this one":shown.correct?"Correct! Well done.":"Not quite right!");words.append(h,node("p","",shown.skipped?"Review the answer before continuing.":shown.correct?"Keep building your knowledge.":"Take a moment to understand the correct answer."));banner.append(node("span","feedback-symbol",shown.skipped?"?":shown.correct?"✓":"×"),words);
const question=node("h3","premium-question",q.question);const pair=node("div","answer-pair");pair.append(answerBox(retryAnswer!==undefined?"Your retry":"Your answer",shown.selected??"Skipped",!shown.correct&&!shown.skipped),answerBox("Correct answer",q.answer,false));const expl=node("div","explain-card");expl.append(node("h3","","✦ Explanation"),node("p","",q.explanation.trim()||"An explanation has not yet been added to this question."));if(q.guideSection)appendGuideReference(expl,q);else if(q.storyId){const more=link("Explore the referenced story",route ? route.url(route.key) : "story.html?id="+encodeURIComponent(q.storyId)+(readingContext.get(q.storyId)||"")+(storyId===q.storyId&&params.get("view")==="new"?"&view=new":""),"story-explore-link");expl.append(more)}
const actions=node("div","premium-actions");actions.append(btn("← Previous","",()=>go(index-1),index===0));if(!a.correct)actions.append(btn("↻ Try again","gold",()=>{retry=true;renderQuestion()}));actions.append(btn(index===questions.length-1?"View results →":"Next question →","primary push-right",()=>{if(index===questions.length-1)finish();else go(index+1)}));main.replaceChildren(head,banner,question,pair,expl,node("p","explain-note","Practice scores reflect your first attempt. You can retry for learning without changing your score."),actions);focusHeading(h)}
function confirmSubmit(){if(finished)return;const existing=main.querySelector(".test-submit-panel");if(existing){existing.scrollIntoView({block:"nearest"});return}const panel=node("div","test-submit-panel"),n=questions.length-answered();panel.append(node("p","",n?"You have "+n+" unanswered question"+(n===1?"":"s")+". Unanswered questions will count as incorrect. Submit now?":"All questions are answered. Submit your test?"));const a=node("div","premium-actions");a.append(btn("Keep reviewing","",()=>panel.remove()),btn("Confirm submission","primary",()=>finish()));panel.append(a);main.append(panel);panel.scrollIntoView({block:"nearest"})}
function finish(message){if(finished)return;finished=true;stage="results";clearTimer();if(mode==="test"){attempts=questions.map((q,i)=>({selected:drafts[i],correct:drafts[i]===q.answer,skipped:drafts[i]===null}));get("quiz-time").textContent="Finished"}setSide();const correct=score(),unanswered=attempts.filter(x=>!x||x.skipped).length,incorrect=questions.length-correct-unanswered,pct=Math.round(100*correct/questions.length);const xp=questions.reduce((n,q,i)=>n+(attempts[i]?.correct?learningXP(q):0),0);let saved=true;try{const old=readHistory();old.unshift({subject:subject.name,topic:topicName,topicId:topic,mode,learningGroup:groupChoice,difficulty:difficultyChoice,xp,score:correct,total:questions.length,unanswered,date:new Date().toISOString()});localStorage.setItem("nur-quiz-progress-v1",JSON.stringify(old.slice(0,200)))}catch{saved=false}
const title=node("h2","result-title",mode==="test"?"Test complete!":"Practice complete!");const metrics=node("div","result-metrics");[[pct+"%","Score"],[correct,"Correct"],[incorrect,"Incorrect"],[unanswered,"Unanswered"]].forEach(([v,l])=>{const box=node("div","result-metric");box.append(node("strong","",String(v)),node("span","",l));metrics.append(box)});const actions=node("div","premium-actions");actions.append(link(route ? "Back to " + route.path.title : "Choose another topic",backHref,"qbtn"),link("Try a new quiz",location.pathname+location.search,"qbtn primary"),link("My progress","progress.html","qbtn push-right"));
if (route && route.items[route.index + 1]) {
  actions.append(link("Next reading →",route.url(route.items[route.index + 1]),"qbtn primary"));
}
const review=node("section","result-review");review.append(node("h3","","Review your answers & explanations"));questions.forEach((q,i)=>{const a=attempts[i],d=node("details");if(!a?.correct)d.open=true;d.append(node("summary","",(a?.correct?"✓ ":a?.skipped||!a?"— ":"✗ ")+(i+1)+". "+q.question),node("p",a?.correct?"good-text":"bad-text","Your answer: "+(a?.selected??"Unanswered")),node("p","good-text","Correct answer: "+q.answer),node("p","",q.explanation));appendGuideReference(d,q);review.append(d)});
main.replaceChildren(title,node("p","result-sub",(message?message+" ":"")+(saved?"Your result is saved on this device.":"Progress could not be saved.")),node("p","result-sub","Learning points earned: "+xp+" XP · "+groupLabel(groupChoice)+" · "+difficultyLabel(difficultyChoice)),metrics,actions,review);focusHeading(title)}
load().catch(fail);