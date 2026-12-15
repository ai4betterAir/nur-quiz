"use strict";

// Leave the complete, linked contents available without JavaScript.
const views = document.querySelector(".book-views");
const additions = [...document.querySelectorAll(".book-chapter li")].filter(item =>
  item.querySelector(".book-new")
);
if (additions.length) {
  views.hidden = false;
  if (new URLSearchParams(location.search).get("view") === "new") {
    const [all, recent] = views.querySelectorAll("a");
    all.removeAttribute("aria-current");
    recent.setAttribute("aria-current", "page");
    let sections = 0;
    for (const section of document.querySelectorAll(".book-chapter")) {
      for (const item of section.querySelectorAll("li")) {
        item.hidden = !item.querySelector(".book-new");
      }
      if (section.querySelector(".book-new")) sections++;
      else section.hidden = true;
    }
    for (const item of additions) item.querySelector("a").href += "&view=new";
    document.querySelector(".story-actions a").href = additions[0].querySelector("a").href;
    const total = additions.reduce((sum, li) => sum + Number(li.dataset.questions), 0);
    document.querySelector(".book-stats").textContent =
      sections + " " + (views.dataset.unit || "sections") + " · " + additions.length + " new lessons · " + total + " questions";
  }
}
