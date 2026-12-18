"use strict";

(() => {
  const topics = {
    "begin": "ʿĪsā and the messengers",
    "provision": "Maryam and her guardian Zakariyyā",
    "basket": "A fruit basket and gratitude",
    "news": "The angel’s message to Maryam",
    "palm": "Maryam beside the date palm",
    "home": "The birth of ʿĪsā and Maryam’s return",
    "waiting": "Duʿā and patience",
    "meal": "Bismillāh and gratitude at meals",
    "cradle": "What ʿĪsā said in the cradle",
    "clay": "The signs given to ʿĪsā",
    "names": "Tawḥīd and the news of Aḥmad",
    "return": "Allah raised ʿĪsā and he will return"
};
  const keywords = {
    begin: "Muhammad timeline disciples Israel",
    provision: "gratitude plate guardian sanctuary",
    basket: "grapes rain hearing senses water vineyard",
    news: "angel announcement screen son mercy",
    palm: "dates water stream tree comfort kindness",
    home: "baby mother return Maryam father rumours",
    waiting: "prayer grandparents display",
    meal: "food eating pears right hand praise alhamdulillah",
    cradle: "baby Maryam speech prayer zakah infant",
    clay: "miracles healing blind leprosy permission",
    names: "Isa Muhammad Torah Tawrah prophets worship remembrance",
    return: "descent judgement justice raised future judge"
  };
  for (const [key, topic] of Object.entries(topics)) {
    const row = document.getElementById("isakids_" + key);
    if (row) {
      row.dataset.topic = topic;
      row.dataset.keywords = keywords[key];
    }
  }

  const panel = document.querySelector(".fruit-break");
  const title = document.getElementById("fruit-question");
  const row = document.getElementById("fruit-row");
  const choices = document.getElementById("fruit-choices");
  const result = document.getElementById("fruit-result");
  const next = document.getElementById("fruit-next");
  const symbols = { Pear: "🍐", Apple: "🍎", Orange: "🍊", Grapes: "🍇", Missing: "?" };
  const puzzles = [
    {
      title: "Which fruit comes next?",
      row: ["Pear", "Apple", "Pear", "Apple", "Missing"],
      options: ["Apple", "Pear", "Grapes"], answer: "Pear",
      hint: "Read the first two fruits together. The same pair repeats.",
      why: "Pear and apple make a pair. The next pair starts with a pear."
    },
    {
      title: "How many bunches of grapes can you find?",
      row: ["Grapes", "Pear", "Grapes", "Grapes", "Apple"],
      options: ["Two", "Four", "Three"], answer: "Three",
      hint: "Count each whole bunch once. Two bunches are side by side.",
      why: "Look at the first, third and fourth places. Each has a bunch of grapes."
    },
    {
      title: "Which fruit fills the gap so both sides match?",
      row: ["Orange", "Pear", "Apple", "Missing", "Orange"],
      options: ["Pear", "Orange", "Apple"], answer: "Pear",
      hint: "Start at the apple in the middle. Look one place to its left.",
      why: "A pear on each side of the apple makes a mirror pattern."
    }
  ];
  let index = 0;
  function draw() {
    const puzzle = puzzles[index];
    document.getElementById("fruit-step").textContent = "Puzzle " + (index + 1) + " of " + puzzles.length;
    title.textContent = puzzle.title;
    result.textContent = "";
    next.hidden = true;
    row.replaceChildren();
    choices.replaceChildren();
    for (const fruit of puzzle.row) {
      const tile = document.createElement("span");
      const image = document.createElement("span");
      image.setAttribute("aria-hidden", "true");
      image.textContent = symbols[fruit];
      tile.append(image, fruit === "Missing" ? "Gap" : fruit);
      row.append(tile);
    }
    for (const answer of puzzle.options) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = answer;
      button.addEventListener("click", () => {
        if (answer !== puzzle.answer) {
          result.textContent = "Try again. " + puzzle.hint;
          return;
        }
        const last = index === puzzles.length - 1;
        result.textContent = "Correct! " + puzzle.why +
          (last ? " You solved all three. Which fruit would you like to thank Allah for today?" : "");
        const gap = puzzle.row.indexOf("Missing");
        if (gap >= 0) {
          const tile = row.children[gap];
          tile.firstChild.textContent = symbols[answer];
          tile.lastChild.textContent = answer;
        }
        for (const option of choices.children) option.disabled = true;
        button.classList.add("fruit-right");
        next.textContent = last ? "Play again" : "Next puzzle →";
        next.hidden = false;
        next.focus({ preventScroll: true });
      });
      choices.append(button);
    }
  }
  next.addEventListener("click", () => {
    index = (index + 1) % puzzles.length;
    draw();
    title.focus();
  });
  draw();
  panel.hidden = false;
})();
