"use strict";

(() => {
  const tags = {
  "excellent_001": [
    "Compassion",
    "Hadith account",
    "Day Friday Raised place Pulpit Response An embrace Notice distress even on an exciting day."
  ],
  "excellent_002": [
    "Pride",
    "Qur’an account",
    "Ādam Clay Iblīs Fire His mistake Pride Pride can distract us from what we ought to do."
  ],
  "excellent_003": [
    "Gratitude",
    "Qur’an account",
    "Alarm raised by An ant Safe place Their homes Sulaymān’s response A grateful prayer Pay attention to people and creatures you might overlook."
  ],
  "excellent_004": [
    "Dignity",
    "Teaching story · Fiction",
    "Pulled away Jacket Declined Coin Shared Book Everyone deserves a place without being judged by their clothes."
  ],
  "excellent_005": [
    "Guests",
    "Teaching story · Fiction",
    "For pouring Jug For catching water Basin For drying Towel A generous welcome includes giving people time."
  ],
  "excellent_006": [
    "Parents",
    "Teaching story · Fiction",
    "Their shared interest Birds Hamza offered Descriptions Mum recognised A whistle Differences in belief still leave room for kindness to parents."
  ],
  "excellent_007": [
    "Neighbours",
    "Teaching story · Fiction",
    "First meal Stew How she asked Privately Meal returned Soup Quiet help can protect a neighbour’s dignity."
  ],
  "excellent_008": [
    "Repentance",
    "Teaching story · Fiction",
    "One large stone Gate Many small stones Pebbles Hard to remember Exact places Small actions matter even when we forget them."
  ],
  "excellent_009": [
    "Mūsā",
    "Qur’an account",
    "Needed milk Mūsā Suggested a family His sister Found relief His mother The account connects an unexpected difficulty with a promised reunion."
  ],
  "excellent_010": [
    "ʿĪsā",
    "Qur’an account",
    "Pointed Maryam Spoke ʿĪsā Place of rest Cradle Listen to the meaning as well as the remarkable way it was delivered."
  ],
  "excellent_011": [
    "Zamzam",
    "Hadith account",
    "Listening place Marwah Source of water Zamzam Container Water skin Trust in Allah can accompany both careful listening and hard work."
  ],
  "excellent_012": [
    "The Prophet’s family",
    "Hadith account",
    "Narrator ʿĀ’ishah First to join Al-Ḥasan Garment Striped cloak The cloak helps us remember an occasion when the Prophet ﷺ gathered members of his family."
  ],
  "excellent_013": [
    "Caring for parents",
    "Teaching story · Fiction",
    "Outing Book fair Missed ride Bus New plan Tomorrow Caring for someone can mean making time when it is inconvenient."
  ],
  "excellent_014": [
    "Seeing and thinking",
    "Teaching story · Fiction",
    "Mirror surface Spoon Across the valley Mountain Tiny image Reflection Use your senses and think about what they show you."
  ],
  "excellent_015": [
    "Intention",
    "Teaching story · Fiction",
    "Role Referee Ordinary restart Throw-in Separate issue Teasing Pause before using authority to settle a personal score."
  ],
  "excellent_016": [
    "Responsibility",
    "Teaching story · Fiction",
    "Colour Blue Tool Pencil New feature River Taking responsibility makes repair possible."
  ],
  "excellent_017": [
    "Friday prayer",
    "Teaching story · Fiction",
    "Goods Scarves Signal Call to prayer Paused activity Trading Plan work around worship."
  ],
  "excellent_018": [
    "Checking evidence",
    "Teaching story · Fiction",
    "Heard Crash Seen rolling Football Found on floor Tray Separate what you know from what you guess."
  ],
  "excellent_019": [
    "Care at home",
    "Teaching story · Fiction",
    "Waiting Visitor Turning pages Host Enjoying the book Mother A pause in a conversation can hide a kindness."
  ],
  "excellent_020": [
    "Teamwork",
    "Teaching story · Fiction",
    "Lunch Sandwiches Drink Water Last task Cleaning up Useful work includes the tasks people forget to assign."
  ],
  "excellent_021": [
    "Sūrat al-Fīl",
    "Qur’an account",
    "Opening animal Elephant Flew in groups Birds Final image Chewed stalks Even an enormous force cannot overcome Allah’s power."
  ],
  "excellent_022": [
    "Trust during the Hijrah",
    "Qur’an account",
    "Shelter Cave People inside Two Gift of calm Tranquillity A companion can help someone remember Allah in a frightening moment."
  ],
  "excellent_023": [
    "Giving now",
    "Teaching story · Fiction",
    "At dusk Lantern Needed light Steps ahead Gift Books Give while there is an opportunity to help."
  ],
  "excellent_024": [
    "Respecting possessions",
    "Teaching story · Fiction",
    "Hidden object Ring Hiding place Lunch tin Missed ride Bus Respect other people’s belongings and time."
  ],
  "excellent_025": [
    "Hope in mercy",
    "Teaching story · Fiction",
    "Place of doubt Gate Wrong choice Copying Fresh start Blank sheet Hope can give us courage to put things right."
  ],
  "excellent_026": [
    "Bismillah",
    "Teaching story · Fiction",
    "Food Bread Time remembered Halfway through Bismillah In Allah’s name When you remember during a meal, you can still mention Allah’s name."
  ],
  "excellent_027": [
    "Trust and planning",
    "Teaching story · Fiction",
    "Hidden path Stepping stones Local advice Ranger Safe crossing Bridge Seek advice, make a sound decision and trust Allah."
  ],
  "excellent_028": [
    "Daily remembrance",
    "Teaching story · Fiction",
    "At the door Entering home At the table Beginning dinner Daily habit Remembrance Remember Allah when entering home and when eating."
  ],
  "excellent_029": [
    "In shā’ Allah",
    "Teaching story · Fiction",
    "Planned purchase Cow Place Market In shā’ Allah If Allah wills A plan for tomorrow depends on Allah’s will."
  ],
  "excellent_030": [
    "Effort and hope",
    "Teaching story · Fiction",
    "In the bag Date pits First sign of growth Green shoot Future shade Palm grove Make a hopeful plan and do the work it needs."
  ],
  "excellent_031": [
    "Gratitude",
    "Teaching story · Fiction",
    "Lost light Power cut Gift noticed Sister’s memory Alhamdulillah Praise be to Allah There can be reasons for gratitude on a difficult day."
  ],
  "excellent_032": [
    "Signs in creation",
    "Teaching story · Fiction",
    "Field clue Bird prints Above the field Sky On the hand Fingerprints Reflect on signs in the world and in yourself."
  ],
  "excellent_033": [
    "Reflection",
    "Teaching story · Fiction",
    "Material Wool Tool Spinning wheel Sky pattern Day and night The changing day and night invite careful thought."
  ],
  "excellent_034": [
    "Oneness of Allah",
    "Teaching story · Fiction",
    "Paper colour Gold Linked strips Chain Central teaching Allah is One Many teachers can pass on one clear teaching."
  ],
  "excellent_035": [
    "Allah’s knowledge",
    "Teaching story · Fiction",
    "Hiding place Curtain Sound heard Rustle Words kept inside Thoughts Allah knows what we say and what we keep inside."
  ],
  "excellent_036": [
    "Provision",
    "Teaching story · Fiction",
    "Passenger Ant Swimmer Frog Under the leaf Worm Allah can provide for a creature through the help of others."
  ],
  "excellent_037": [
    "Trust in provision",
    "Teaching story · Fiction",
    "Traveller Mum Carer Grandpa Tiny reminder Ant Trust Allah while arranging care for those who depend on you."
  ],
  "excellent_038": [
    "Doing what we can",
    "Teaching story · Fiction",
    "Difficulty Aching legs Adjustment More space Result Better attention Respect each person’s abilities when learning together."
  ],
  "excellent_039": [
    "Returning salām",
    "Teaching story · Fiction",
    "First wish Peace Added wish Mercy Neighbour’s delivery Bread Return a greeting with its equal or something better."
  ],
  "excellent_040": [
    "Small good deeds",
    "Teaching story · Fiction",
    "Carrier Lizard Water source for beetle Dew Destination Root Even a tiny good deed matters."
  ],
  "excellent_041": [
    "Ibrāhīm",
    "Qur’an account",
    "Prophet Ibrāhīm Threat Fire Source of safety Allah’s command Allah protected Ibrāhīm from the fire."
  ],
  "excellent_042": [
    "Pharaoh",
    "Qur’an account",
    "Pursuer Pharaoh Crossing Sea Sign for others Preserved body Take a warning seriously while there is time to change."
  ],
  "excellent_043": [
    "Recognising gifts",
    "Teaching story · Fiction",
    "Skill Reading aloud Effort Practice Gift Clear voice Recognise blessings from Allah and share their benefits."
  ],
  "excellent_044": [
    "Love for parents",
    "Teaching story · Fiction",
    "Resting parent Dad Quiet voice Whisper New play area Courtyard Caring for parents can express love for Allah."
  ],
  "excellent_045": [
    "Attention in prayer",
    "Teaching story · Fiction",
    "Distraction Puzzle Picture detail Blue boat Focus Words of prayer Approach prayer with humility and attention."
  ],
  "excellent_046": [
    "A fresh start",
    "Teaching story · Fiction",
    "Workplace Stall Task left behind Crates Time the brother stayed until Closing Leave room for people to choose better today."
  ],
  "excellent_047": [
    "Admitting a mistake",
    "Teaching story · Fiction",
    "Excuse Lost camel Actual activity Cards Repair Cleaning shift Admit a wrong, seek forgiveness and stop repeating it."
  ],
  "excellent_048": [
    "Duʿā and care",
    "Teaching story · Fiction",
    "Trusted adult Father Request to Allah Healing Person consulted Doctor Seeking care and making duʿā can go together."
  ],
  "excellent_049": [
    "Sincere giving",
    "Teaching story · Fiction",
    "Gift Flatbread Useful note Ingredients Intention Allah’s pleasure Give for Allah’s sake without expecting thanks."
  ],
  "excellent_050": [
    "Ādam and his wife",
    "Qur’an account",
    "Speakers Ādam and his wife Admission Wronging themselves Request Forgiveness and mercy Turn to Allah honestly when you have done wrong."
  ],
  "excellent_051": [
    "Wanting more",
    "Teaching story · Fiction",
    "Visitor Collector Display piece Golden apple Satisfying food Bread Wanting more can distract us from what we need."
  ],
  "excellent_052": [
    "Showing off",
    "Teaching story · Fiction",
    "Weather Rain Visitor Dog Change Louder voice Keep worship sincere even when someone might be watching."
  ],
  "excellent_053": [
    "Intention",
    "Teaching story · Fiction",
    "First mason Straight edge Second mason Family meal Third mason Place of prayer Think about the purpose behind an ordinary task."
  ],
  "excellent_054": [
    "Honest testimony",
    "Teaching story · Fiction",
    "Observed Rider with horse Reported Purchase Unknown to Naim Payment details Separate what you witnessed from what you were told."
  ],
  "excellent_055": [
    "Sincere repentance",
    "Teaching story · Fiction",
    "Reminder Pillar Overdue item Book Future safeguard Return date Sincere repentance can lead to repair and a change of habit."
  ],
  "excellent_056": [
    "Valuing effort",
    "Teaching story · Fiction",
    "Source Spring Container Flask Journey Desert crossing Appreciate the care behind a gift even when plans go wrong."
  ],
  "excellent_057": [
    "Words and deeds",
    "Teaching story · Fiction",
    "Disguise Robe Bait Grain Hidden danger Net Check whether actions match words."
  ],
  "excellent_058": [
    "Checking news",
    "Teaching story · Fiction",
    "Runner Baker Destination Bus Fact checker Shopkeeper Check a report before passing it on and causing harm."
  ],
  "excellent_059": [
    "Seeking knowledge",
    "Teaching story · Fiction",
    "Deadline Library closing Helper Librarian Visual aid Diagram Ask Allah for more knowledge and use the time you have to learn."
  ],
  "excellent_060": [
    "Practical kindness",
    "Teaching story · Fiction",
    "Heavy load Water bag Resting place Low wall Shared resource Tap Ask what a neighbour needs and follow through."
  ],
  "excellent_061": [
    "Self-control",
    "Teaching story · Fiction",
    "Feeling Anger Physical skill Wrestling Inner strength Self-control Self-control in anger is a form of strength."
  ],
  "excellent_062": [
    "Asking for help",
    "Teaching story · Fiction",
    "Question number Ten Helpful detail Exact word Other listeners Two pupils Ask someone knowledgeable when you are unsure."
  ],
  "excellent_063": [
    "Balance in worship",
    "Hadith account",
    "Daytime practice Fasting Night practice Prayer Need of the body Rest Leave room for rest and responsibilities alongside voluntary worship."
  ],
  "excellent_064": [
    "Making peace",
    "Teaching story · Fiction",
    "Artwork Mosaic Shared support Cloth Number of teams Four A fair solution can give each side a part to play."
  ],
  "excellent_065": [
    "Purpose",
    "Teaching story · Fiction",
    "View Lemon tree Sound Adhān Reading pause Bookmark An everyday choice can have a thoughtful intention."
  ],
  "excellent_066": [
    "Helping within reach",
    "Teaching story · Fiction",
    "Place Beach Animal Starfish Helpers Rescue team Helping one still matters when many need help."
  ],
  "excellent_067": [
    "Tawḥīd",
    "Teaching story · Fiction",
    "Arabic word Aḥad Meaning One Surah Al-Ikhlāṣ Speak about faith with courage and kindness."
  ],
  "excellent_068": [
    "Letting go",
    "Teaching story · Fiction",
    "Crossing Ford Stain Mud Time on hill Sunset Forgiving a small hurt can help us leave it behind."
  ],
  "excellent_069": [
    "Self-examination",
    "Teaching story · Fiction",
    "Exercise Role play Problem Interrupting New habit Waiting to reply Look at your own behaviour before judging a friend."
  ],
  "excellent_070": [
    "Making duʿā",
    "Teaching story · Fiction",
    "Guest’s need Water Quiet spot Window Concern Family at home Allah is near and hears those who call on Him."
  ],
  "excellent_071": [
    "Living for Allah",
    "Teaching story · Fiction",
    "Centre For Allah Games Fair play Chores Helping willingly Let devotion to Allah guide ordinary choices throughout the day."
  ],
  "excellent_072": [
    "Care for creatures",
    "Teaching story · Fiction",
    "Sound Chick calling Search spot Under the hedge Food Worm Notice the ways Allah provides for living creatures."
  ],
  "excellent_073": [
    "Sūrat Yā Sīn",
    "Qur’an account",
    "Starting point Far end of town Payment requested None His Lord’s gift Forgiveness Read closely for the reasons he gave and the good he wished for others."
  ],
  "excellent_074": [
    "Returning to Allah",
    "Teaching story · Fiction",
    "Reminder Shoes Hurt Cruel words Repair Apology Turn back to Allah and take a step towards repair."
  ],
  "excellent_075": [
    "Justice under pressure",
    "Teaching story · Fiction",
    "People seeking safety Families Offer Gold Decision makers Council Stand for justice when money or influence could sway you."
  ],
  "excellent_076": [
    "Wisdom and anger",
    "Teaching story · Fiction",
    "Pupils Nineteen Trigger Rumour First move Putting down the pen Pause before anger turns into an unfair decision."
  ],
  "excellent_077": [
    "Cooperation",
    "Teaching story · Fiction",
    "Group Caravan Volunteer’s business Guesthouse Shared job Washing up Everyone can contribute to a useful task."
  ],
  "excellent_078": [
    "Prayer for others",
    "Teaching story · Fiction",
    "Waiting for news Neighbour Starting school Friend Living far away Aunt Remember others in duʿā when they are away."
  ],
  "excellent_079": [
    "Fairness at home",
    "Teaching story · Fiction",
    "Total beads Nine Each bracelet Four beads Shared item Bookmark Look for fair ways to give to children without playing favourites."
  ],
  "excellent_080": [
    "Companionship",
    "Teaching story · Fiction",
    "Starting time Dawn Place of parting Fork Brief detour Farm road A small courtesy can honour time spent together."
  ],
  "excellent_081": [
    "Equal respect",
    "Teaching story · Fiction",
    "Person in charge Chair First sign of favour Grand title Proposed change Use both names Give both sides equal respect from the start."
  ],
  "excellent_082": [
    "Restraint and forgiveness",
    "Teaching story · Fiction",
    "Damaged work Map Pause Breath Tools Towels After controlling anger, look for a way to do good."
  ],
  "excellent_083": [
    "Patience in loss",
    "Teaching story · Fiction",
    "Fruit Plums Cause of loss Storm Help offered Clearing branches Patience can live alongside sadness and gratitude."
  ],
  "excellent_084": [
    "Pride",
    "Teaching story · Fiction",
    "Ends of the stick Geese Middle grip Frog Questioner Duck Pride can distract us from the task in front of us."
  ],
  "excellent_085": [
    "Examining our habits",
    "Teaching story · Fiction",
    "Picture Cage Bars represent Habits Change on paper One bar erased Look honestly at your habits and practise one change at a time."
  ]
};
  const items = [...document.querySelectorAll(".book-contents li")];
  for (const item of items) {
    const [topic, type, keywords] = tags[item.id];
    item.dataset.topic = topic + " · " + type;
    item.dataset.keywords = keywords;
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
  const key = "noorverse.excellent.bookmark";
  const resume = document.getElementById("resume-story");
  const picker = document.getElementById("night-picker");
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
