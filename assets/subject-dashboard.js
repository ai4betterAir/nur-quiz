"use strict";const subject=CATALOG.find(s=>s.id===document.body.dataset.subject);const cards=[...document.querySelectorAll(".gk-card")],search=document.getElementById("gk-search"),empty=document.getElementById("gk-empty");
const searchable = value => value.normalize("NFD").toLowerCase()
  .replace(/[\u0300-\u036fʿʾ’‘']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const topics = cards.map(card => {
  const details = card.querySelector(".story-list");
  const stories = Array.from(card.querySelectorAll(".story-list li"), item => ({
    item, title: searchable(item.querySelector("a").firstChild.textContent + " " +
      new URL(item.querySelector("a").href).searchParams.get("id"))
  }));
  return { card, name: searchable(card.dataset.topic), details, stories };
});

function filter() {
  const query = searchable(search.value);
  let visible = 0;
  for (const { card, name, details, stories } of topics) {
    const topicMatch = name.includes(query);
    let count = 0;
    for (const { item, title } of stories) {
      item.hidden = !topicMatch && !title.includes(query);
      if (!item.hidden) count++;
    }
    card.hidden = !topicMatch && !count;
    if (!card.hidden) visible++;
    if (details) {
      details.open = !topicMatch && count > 0;
      details.querySelector("summary").textContent =
        (topicMatch ? "Explore " : "") + count +
        (topicMatch ? "" : " matching") + (count === 1 ? " story" : " stories");
      if (details.open) details.querySelector("ol").scrollTop = 0;
    }
  }
  empty.hidden = visible > 0;
}
search.addEventListener("input", filter);
document.querySelectorAll("[data-focus]").forEach(link => link.addEventListener("click", () => {
  search.value = "";
  filter();
}));
if (search.value) filter();

try{const raw=JSON.parse(localStorage.getItem("nur-quiz-progress-v1")||"[]");const logs=(Array.isArray(raw)?raw:[]).filter(x=>x&&x.subject===subject.name&&Number.isFinite(x.total)&&x.total>0);const latest=new Map();for(const x of logs){const oldId=x.topicId||LEGACY_TOPIC_NAMES[x.topic];const k=TOPIC_ALIASES[oldId]||oldId||subject.topics.find(t=>t[0]===x.topic)?.[1];if(k&&!latest.has(k)&&cards.some(c=>c.dataset.key===k))latest.set(k,x)}const pct=Math.round(100*latest.size/cards.length);document.getElementById("gk-percent").textContent=pct+"%";document.getElementById("gk-count").textContent=latest.size+" / "+cards.length;document.getElementById("gk-ring").style.setProperty("--pct",pct+"%");document.getElementById("gk-ring").setAttribute("aria-label",pct+"% of topics completed");document.getElementById("gk-bar").style.width=pct+"%";cards.forEach(c=>{const x=latest.get(c.dataset.key);c.querySelector(".gk-done").hidden=!x;if(x){const v=Math.max(0,Math.min(100,Math.round(100*x.score/x.total)));c.querySelector(".topic-status-track i").style.width=v+"%";c.querySelector(".topic-status-label").textContent="Last score "+v+"%"}})}catch{document.getElementById("gk-note").textContent="Progress storage is not available in this browser."}