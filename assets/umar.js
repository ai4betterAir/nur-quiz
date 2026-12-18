"use strict";

(() => {
  const tags = {
  "umar_001": [
    "Humility",
    "Early job Tending flocks Payment Dried fruit Later role Caliph  Makkah and the Hijrah Remember the work you did before people knew your name."
  ],
  "umar_002": [
    "Life as a trader",
    "Summer destination Syria Winter destination Yemen Home city Makkah  Makkah and the Hijrah Travel can teach us how other people live and think."
  ],
  "umar_003": [
    "Planning the Hijrah",
    "Meeting point Trees Unable to join Hishām Destination Madinah  Makkah and the Hijrah Talk through a possible difficulty while everyone is still together."
  ],
  "umar_004": [
    "Care during disagreement",
    "Reason to return News about his mother Danger suspected A trap Offer A trained camel  Makkah and the Hijrah An honest warning and practical kindness can go together."
  ],
  "umar_005": [
    "Remembering revelation",
    "Day Friday Place ʿArafāt Occasion Pilgrimage  Revelation and giving Ask which passage someone means before explaining its context."
  ],
  "umar_006": [
    "Learning from a parable",
    "Fruit trees Date palms Cause of loss Whirlwind Young contributor Ibn ʿAbbās  Revelation and giving Protect the good you have worked hard to do."
  ],
  "umar_007": [
    "Giving freely",
    "Gift Horse Temptation Low price First step Asking for advice  Revelation and giving Let a gift go without looking for a benefit in return."
  ],
  "umar_008": [
    "An endowment",
    "Waqf Endowment Kept intact Land Shared benefit Harvest waqf Revelation and giving An endowment preserves a resource so its benefits can be shared repeatedly."
  ],
  "umar_009": [
    "Encouraging learners",
    "Young learner ʿAbdullāh Tree Date palm Reason for silence Shyness  Learning from the Prophet ﷺ and the Companions A learner may know an answer long before feeling ready to say it."
  ],
  "umar_010": [
    "A dream about knowledge",
    "Container Cup Drink Milk Meaning in this dream Knowledge  Learning from the Prophet ﷺ and the Companions Distinguish an image in a report from the explanation given for it."
  ],
  "umar_011": [
    "A dream about service",
    "Water source Well Changed size Bucket Animals watered Camels  Learning from the Prophet ﷺ and the Companions Look at who benefits from someone’s effort."
  ],
  "umar_012": [
    "Consulting the community",
    "Proposal Cultivate land Written record Agreement Shūrā Consultation  Learning from the Prophet ﷺ and the Companions Consider who is affected before deciding whom to consult."
  ],
  "umar_013": [
    "Choosing a successor",
    "Person consulting Abū Bakr Possible successor ʿUmar Concern raised Firmness  Becoming caliph Ask for different views even when you already have an opinion."
  ],
  "umar_014": [
    "The public treasury",
    "Earlier occupation Trade Shared funds Bayt al-māl Ordinary need Meals  Becoming caliph Being responsible for a fund does not make it your personal spending money."
  ],
  "umar_015": [
    "Dating a document",
    "Month shown Shaʿbān Missing information Year Shared reference Hijrah calendar hijri Becoming caliph A clear record should still make sense to a reader in another year."
  ],
  "umar_016": [
    "Amīr al-Muʾminīn",
    "Amīr Leader Al-Muʾminīn The believers Successor One who follows  Becoming caliph A useful title helps people understand a role."
  ],
  "umar_017": [
    "Restraint",
    "Visitor ʿUyaynah Person who spoke up Al-Ḥurr Response Restraint  A leader’s daily choices A reminder matters most when it changes what we do."
  ],
  "umar_018": [
    "Avoiding special treatment",
    "Origin Bahrain Volunteer ʿĀtikah Task Weighing perfume  A leader’s daily choices Think about small advantages that may go unnoticed."
  ],
  "umar_019": [
    "Public and private money",
    "First request Public funds Later help Personal wealth Classroom example Two purses  A leader’s daily choices Check whose money it is before deciding how to help."
  ],
  "umar_020": [
    "Listening in the marketplace",
    "Witness Aslam Supplies Food and clothing Transport Camel  A leader’s daily choices Think through how help will reach the people who need it."
  ],
  "umar_021": [
    "Learning fair trade",
    "Setting Market Example goods Grain Unfair practice Giving short measure  Families and the marketplace Use the same honest measure when buying and selling."
  ],
  "umar_022": [
    "Honesty in private",
    "Requested addition Water Product Milk Daughter’s choice Refusal  Families and the marketplace Customers should receive what they have been promised."
  ],
  "umar_023": [
    "Listening to families",
    "Clue Crying baby Regular payment Allowance New starting point Birth  Families and the marketplace A rule can cause problems its maker never intended."
  ],
  "umar_024": [
    "Kindness to animals",
    "Traveller Yarfaʾ Desired food Fresh fish Total journey Four days  Families and the marketplace Consider the burden on another creature before asking for a favour."
  ],
  "umar_025": [
    "Asking permission",
    "Visitor Abū Mūsā Requests to enter Three Young witness Abū Saʿīd  Listening and learning Silence at the door does not give a visitor permission to enter."
  ],
  "umar_026": [
    "Actions and intentions",
    "Seen action Returning a purse Hidden matter The finder’s intention Judge of what is hidden Allah  Listening and learning Be precise about what you saw and leave hidden intentions to Allah."
  ],
  "umar_027": [
    "Sharing knowledge",
    "Centre of learning Madinah Two destinations Syria and Iraq The Prophet’s example Sunnah  Listening and learning Travelling teachers brought learning closer to communities far from Madinah."
  ],
  "umar_028": [
    "Clear speech",
    "Poet Zuhayr Easy to understand Familiar words Honest praise A true detail  Listening and learning Specific, familiar words can make praise both vivid and true."
  ],
  "umar_029": [
    "Help for travellers",
    "Water stop Oasis Food store House of Flour Stored fruit Dates and raisins  Roads, water and food A useful travel plan includes people who arrive without supplies or a ride."
  ],
  "umar_030": [
    "Restoring a waterway",
    "Governor ʿAmr ibn al-ʿĀṣ Sea on the route Red Sea Blockage Sand  Roads, water and food Keeping a route open can take as much thought as opening it."
  ],
  "umar_031": [
    "Sharing hardship",
    "Time of shortage Year of Ashes Meal ʿUmar ate Bread and oil People remembered An absent household year of ashes famine drought Roads, water and food A person in charge can notice who is missing from the table."
  ],
  "umar_032": [
    "Practical help",
    "Dish ʿAṣīdah Tool in the account Spoon Problem to avoid Lumps of flour year of ashes famine drought Roads, water and food A short demonstration can explain a tricky step."
  ],
  "umar_033": [
    "Organising relief",
    "Request for help Letters to governors Land transport Camels Sea transport Ships year of ashes famine drought Relief, prayer and consultation A delivery succeeds when the people who need the food receive it."
  ],
  "umar_034": [
    "Prayer in a drought",
    "Long dry spell Drought Asked to pray Al-ʿAbbās Requested blessing Rain year of ashes famine drought Relief, prayer and consultation People can ask Allah for help while working to meet a need."
  ],
  "umar_035": [
    "Seeking advice",
    "Stopping place Sargh News from ahead An outbreak of plague Destination on return Madinah Sargh plague Relief, prayer and consultation A careful listener can learn from people who disagree."
  ],
  "umar_036": [
    "Trust and choice",
    "Questioner Abū ʿUbaydah Animals in the example Camels Better grazing Green side Sargh plague Relief, prayer and consultation Trust in Allah and thoughtful choices can go together."
  ],
  "umar_037": [
    "Measuring land fairly",
    "Region surveyed The Sawād Clue to fertility How well plants grow Need beyond today A reserve for hard times  Land, records and justice Equal areas of land can support very different harvests."
  ],
  "umar_038": [
    "Keeping public records",
    "Regular payment Stipend Written list Register Details recorded Name and amount  Land, records and justice A clear record helps people check how a trust is being cared for."
  ],
  "umar_039": [
    "Advice to judges",
    "Recipient of the letter Abū Mūsā Risk for the powerful Expecting favours Risk for the overlooked Losing hope of fairness  Land, records and justice The way we listen can give someone the courage to speak."
  ],
  "umar_040": [
    "A choice in a sale",
    "Two people Buyer and seller Confirm Go ahead with the sale Cancel Call off the sale  Land, records and justice Give both people a chance to understand what they are agreeing to."
  ]
};
  const items = [...document.querySelectorAll(".book-contents li")];
  const picker = document.getElementById("night-picker");
  for (const item of items) {
    const [theme, words] = tags[item.id];
    item.dataset.topic = theme;
    item.dataset.keywords = words;
  }
  const query = document.getElementById("story-query");
  const choices = document.querySelector(".reading-types");
  choices.hidden = false;
  choices.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    query.value = button.value;
    query.dispatchEvent(new Event("input"));
    query.focus({preventScroll: true});
  });
  // A bookmark is local to this browser and never affects quiz progress.
  const key = "noorverse.umar.bookmark";
  const resume = document.getElementById("resume-story");
  function restore() {
    let saved;
    try { saved = localStorage.getItem(key); } catch { return; }
    const item = items.find(row => row.id === saved);
    if (!item) return;
    resume.href = item.querySelector("a").href;
    resume.textContent = "Return to story " + (items.indexOf(item) + 1) + " · " +
      item.querySelector("span").textContent + " →";
    resume.hidden = false;
  }
  window.addEventListener("pageshow", restore);
  window.addEventListener("storage", restore);
  restore();
  const article = document.querySelector(".bedtime article");
  new MutationObserver(() => {
    if (article.getAttribute("aria-busy") !== "false" || !article.querySelector("h2")) return;
    const row = items[picker.selectedIndex];
    if (!row) return;
    try { localStorage.setItem(key, row.id); } catch { return; }
    restore();
  }).observe(article, {attributes: true, attributeFilter: ["aria-busy"]});
})();
