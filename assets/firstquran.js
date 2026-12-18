"use strict";

(() => {
  const finder = document.querySelector(".story-find");
  const query = finder.querySelector("input");
  const status = finder.querySelector("[role=status]");
  const list = document.querySelector(".book-contents");
  const chapters = [...list.querySelectorAll(".book-chapter")];
  const topics = {
    "begin": "The beginning of creation",
    "names": "Ādam and the angels",
    "pride": "The pride of Iblīs",
    "river": "Water and the gifts around us",
    "bee": "The bee in Sūrat al-Naḥl",
    "return": "Ādam and his wife seek forgiveness",
    "ground": "The two sons of Ādam",
    "ark": "Nūḥ builds the Ark",
    "cloud": "Hūd warns ʿĀd",
    "turns": "Ṣāliḥ and the she-camel",
    "silent": "Ibrāhīm and the idols",
    "setting": "Ibrāhīm considers the sky",
    "water": "Hājar, Ismāʿīl and Zamzam",
    "test": "Ibrāhīm and the great test",
    "meal": "Ibrāhīm welcomes visitors",
    "walls": "Ibrāhīm and Ismāʿīl at the Kaʿbah",
    "roads": "Ibrāhīm and the call to Hajj",
    "bucket": "Yūsuf and the caravan",
    "grain": "Yūsuf explains the king’s dream",
    "measure": "Shuʿayb and fair measures",
    "spring": "Ayyūb asks Allah for mercy",
    "shore": "Yūnus and the great fish",
    "keys": "Qārūn and the watching crowd",
    "years": "The traveller and the ruined town",
    "seed": "Luqmān’s advice to his son",
    "coin": "The young believers in the cave",
    "sanctuary": "Zakariyyā, Maryam and the news of Yaḥyā",
    "dates": "Maryam and the infant ʿĪsā",
    "table": "ʿĪsā and his disciples",
    "gardens": "The companions and the two vineyards",
    "sister": "Baby Mūsā and Pharaoh’s wife",
    "shade": "Mūsā at the water of Madyan",
    "stick": "Mūsā in the valley of Ṭuwā",
    "ropes": "Mūsā and the magicians",
    "crossing": "Mūsā and the sea crossing",
    "mountain": "Mūsā and the mountain",
    "calf": "Hārūn warns the people while Mūsā is away",
    "handful": "Ṭālūt, Dāwūd and Jālūt",
    "ant": "Sulaymān in the valley of ants",
    "letter": "Sulaymān, the hoopoe and the Queen of Sabaʾ",
    "staff": "Sulaymān and the knowledge of the jinn",
    "barrier": "Dhul-Qarnayn and the barrier"
};
  const keywords = {
    begin: "sky stars creation heavens earth", names: "angels knowledge",
    pride: "satan devil fire clay", river: "rain boat blessings",
    bee: "honey hive", return: "garden tree repentance forgiveness",
    ground: "crow raven brothers offering", ark: "noah flood boat ship judi",
    cloud: "rain wind", turns: "thamud water camel",
    silent: "fire idols", setting: "sun moon stars", water: "ibrahim safa marwah spring",
    test: "sacrifice dream son", meal: "angels guests calf", walls: "kaaba house foundations",
    roads: "pilgrimage makkah mecca", bucket: "well shirt brothers",
    grain: "cows harvest famine king", measure: "market rice scales madyan",
    spring: "job patience illness", shore: "jonah whale ship gourd",
    keys: "treasure wealth", years: "donkey hundred years",
    seed: "mustard rock voice", coin: "sleepers dog kahf",
    sanctuary: "zechariah zachariah john", dates: "palm baby cradle",
    table: "feast meal disciples", gardens: "grapes vines wealth",
    sister: "river queen mother", shade: "sheep flock well",
    stick: "fire staff snake sandals", ropes: "magic magicians staff snake",
    crossing: "pharaoh staff sea path", mountain: "forty nights harun",
    calf: "samiri golden", handful: "saul david goliath river",
    ant: "valley ants army", letter: "queen sheba palace glass throne",
    staff: "death wood unseen", barrier: "gog magog yajuj majuj wall iron copper"
  };
  const names = {
    moses: "musa", abraham: "ibrahim", joseph: "yusuf", yousuf: "yusuf",
    jesus: "isa", mary: "maryam", solomon: "sulayman",
    suleiman: "sulayman", sulaiman: "sulayman", aaron: "harun", ishmael: "ismail",
    ahmed: "ahmad", essa: "isa", hagar: "hajar", nooh: "nuh", younus: "yunus", dhulqarnayn: "dhul qarnayn"
  };
  const clean = value => value.normalize("NFD").toLowerCase()
    .replace(/[\u0300-\u036fʿʾ’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const rows = [...list.querySelectorAll("li")].map(item => {
    const key = item.id.replace(/^firstquran_/, "");
    const topic = item.dataset.topic || topics[key] || "";
    item.querySelector("small").prepend(topic + " · ");
    return { item, words: clean([item.querySelector("span").textContent, topic, item.dataset.keywords || keywords[key]].join(" ")).split(" ") };
  });

  function filter() {
    const terms = clean(query.value).split(" ").filter(word => word && word !== "the" && word !== "prophet")
      .flatMap(word => Object.hasOwn(names, word) ? names[word].split(" ") : [word]);
    let count = 0;
    for (const {item, words} of rows) {
      item.hidden = !terms.every(term => words.some(word => word.startsWith(term)));
      if (!item.hidden) count++;
    }
    for (const chapter of chapters) chapter.hidden = !chapter.querySelector("li:not([hidden])");
    list.hidden = !count;
    status.textContent = count ? count + (count === 1 ? " story" : " stories") + " in the list"
      : "No stories found. Try another name or clear the search.";
  }
  query.addEventListener("input", filter);
  finder.querySelector("button").addEventListener("click", () => {
    query.value = "";
    filter();
    query.focus();
  });
  function restore() {
    const target = document.getElementById(location.hash.slice(1));
    if (target && list.contains(target) && target.hidden) {
      query.value = "";
      filter();
      target.scrollIntoView();
    } else filter();
  }
  finder.hidden = false;
  window.addEventListener("hashchange", restore);
  window.addEventListener("pageshow", restore);
  restore();
})();
