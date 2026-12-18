"use strict";

(() => {
  const topics = {
    "musaisa_begin": "Mūsā’s mother and a powerful ruler",
    "musaisa_shore": "Baby Mūsā and Āsiyah",
    "musaisa_watch": "Mūsā’s sister and the reunion",
    "musaisa_house": "Pharaoh’s wife and her prayer",
    "musaisa_fight": "Mūsā takes responsibility",
    "musaisa_well": "Mūsā on the road to Madyan",
    "musaisa_agreement": "An agreement in Madyan",
    "musaisa_fire": "The fire near Mount Ṭūr",
    "musaisa_voice": "Mūsā asks for Hārūn’s help",
    "musaisa_gentle": "Mūsā and Hārūn approach Pharaoh",
    "musaisa_signs": "Two signs given to Mūsā",
    "musaisa_promise": "Pharaoh’s people break a promise",
    "musaisa_passage": "Mūsā leads the night journey across the sea",
    "musaisa_springs": "Mūsā and the twelve springs",
    "musaisa_shade": "Shade, manna and quails for the Children of Israel",
    "isakids_begin": "ʿĪsā and the messengers",
    "isakids_provision": "Maryam and her guardian Zakariyyā",
    "isakids_basket": "A fruit basket and gratitude",
    "isakids_news": "The angel’s message to Maryam",
    "isakids_palm": "Maryam beside the date palm",
    "isakids_home": "The birth of ʿĪsā and Maryam’s return",
    "isakids_waiting": "Duʿā and patience",
    "isakids_meal": "Bismillāh and gratitude at meals",
    "isakids_cradle": "What ʿĪsā said in the cradle",
    "isakids_clay": "The signs given to ʿĪsā",
    "isakids_names": "Tawḥīd and the news of Aḥmad",
    "isakids_return": "Allah raised ʿĪsā and he will return"
};
  const tags = {
    musaisa_begin: "baby promise pharaoh river",
    musaisa_shore: "basket river chest pharaoh asiya asiyah",
    musaisa_watch: "mother river basket feeding baby",
    musaisa_house: "asiya asiyah prayer dua paradise jannah maryam",
    musaisa_fight: "forgiveness city fight",
    musaisa_well: "water well women shade flock",
    musaisa_agreement: "work years service marriage",
    musaisa_fire: "fire valley prayer tuwa",
    musaisa_voice: "prayer dua brother speech",
    musaisa_gentle: "gentle brothers message",
    musaisa_signs: "hand staff snake miracles",
    musaisa_promise: "plagues locusts frogs promise",
    musaisa_passage: "staff crossing dry path",
    musaisa_springs: "staff rock water tribes",
    musaisa_shade: "clouds desert food",
    isakids_begin: "Muhammad disciples",
    isakids_basket: "fruit grapes rain",
    isakids_news: "angel son mercy",
    isakids_palm: "dates stream tree",
    isakids_home: "baby father",
    isakids_waiting: "prayer grandparents",
    isakids_meal: "food praise",
    isakids_cradle: "baby Maryam speech",
    isakids_clay: "miracles healing blind permission",
    isakids_names: "Muhammad Torah",
    isakids_return: "descent judgement justice"
  };
  for (const [id, topic] of Object.entries(topics)) {
    const item = document.getElementById(id);
    if (!item) continue;
    item.dataset.topic = topic;
    const prophet = id.startsWith("musaisa_") ? "musa" : "isa";
    item.dataset.keywords = prophet + " " + (tags[id] || "");
  }

  const puzzles = [
    {
      title: "From the river to a reunion",
      events: ["A chest carries Mūsā along the river.", "Pharaoh’s household finds him.",
        "His sister suggests a family to look after him.", "He is back with his mother."],
      clues: ["Start with the journey on the water.", "Who found the baby?", "Who offered a way to help?", "Think of the first promise."],
      insight: "The reunion fulfilled the first part of Allah’s promise to the mother of Mūsā."
    },
    {
      title: "A stop at the well",
      events: ["A man warns Mūsā in the city.", "Mūsā travels towards Madyan.",
        "He waters the women’s flock.", "Their father invites him home."],
      clues: ["What happened before he left the city?", "Where was he heading?", "What did he do at the water?", "The invitation came after his kindness."],
      insight: "Even as a traveller in need, Mūsā noticed a way to help others."
    },
    {
      title: "Maryam and her son",
      events: ["An angel brings Maryam news of a son.", "Maryam finds comfort beside a palm.",
        "She carries ʿĪsā back to her people.", "The baby speaks to the people."],
      clues: ["Begin with the announcement.", "Where did Maryam find water and dates?", "Who returned home?", "Who spoke from the cradle?"],
      insight: "The people met the child after the announcement and the time by the palm."
    }
  ];
  const panel = document.querySelector(".time-path");
  const find = id => document.getElementById("path-" + id);
  const choices = find("choices");
  const ordered = find("done");
  const status = find("status");
  const next = find("next");
  const heading = find("title");
  let index = 0;
  function show() {
    const puzzle = puzzles[index];
    find("count").textContent = "Puzzle " + (index + 1) + " of " + puzzles.length;
    heading.textContent = puzzle.title;
    status.textContent = "";
    next.hidden = true;
    ordered.replaceChildren();
    choices.replaceChildren();
    // Mix the choices and avoid giving the complete answer away.
    const order = puzzle.events.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.every((n, i) => n === i)) order.reverse();
    for (const n of order) {
      const option = document.createElement("button");
      option.type = "button";
      option.textContent = puzzle.events[n];
      option.addEventListener("click", () => {
        const step = ordered.children.length;
        if (step !== n) {
          status.textContent = "Try again. " + puzzle.clues[step];
          return;
        }
        const event = document.createElement("li");
        event.textContent = option.textContent;
        ordered.append(event);
        option.remove();
        if (choices.childElementCount) {
          status.textContent = "Correct! Choose event " + (step + 2) + ".";
          choices.firstElementChild.focus({ preventScroll: true });
        } else {
          status.textContent = "In order! " + puzzle.insight;
          next.textContent = index + 1 === puzzles.length ? "Play again" : "Next puzzle →";
          next.hidden = false;
          next.focus({ preventScroll: true });
        }
      });
      choices.append(option);
    }
  }
  next.addEventListener("click", () => {
    index = (index + 1) % puzzles.length;
    show();
    heading.focus();
  });
  show();
  panel.hidden = false;
})();
