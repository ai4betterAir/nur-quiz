"use strict";
const STORIES = [
  {
    "id": "year_of_elephant",
    "title": "The People of the Elephant",
    "subtitle": "Sūrah al-Fīl and the traditional historical setting",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "year_of_elephant"
  },
  {
    "id": "creation_of_adam",
    "title": "The Creation of Adam and the First Test",
    "subtitle": "Knowledge, obedience, repentance and guidance",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "adam_story"
  },
  {
    "id": "qabil_and_habil",
    "title": "The Two Sons of Adam",
    "subtitle": "Sacrifice, restraint, murder and remorse",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "qabil_habil"
  },
  {
    "id": "prophet_idris",
    "title": "Prophet Idrīs",
    "subtitle": "A truthful prophet raised to a high station",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_idris"
  },
  {
    "id": "prophet_nuh",
    "title": "Prophet Nūḥ: The Call and the Ark",
    "subtitle": "Patient invitation, rejection, rescue and gratitude",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_nuh"
  },
  {
    "id": "prophet_hud",
    "title": "Prophet Hūd and the People of ʿĀd",
    "subtitle": "Strength, arrogance and trust in Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_hud"
  },
  {
    "id": "prophet_salih",
    "title": "Prophet Ṣāliḥ and the She-Camel",
    "subtitle": "A clear sign, a covenant broken and a warning fulfilled",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_salih"
  },
  {
    "id": "ibrahim_idols_and_fire",
    "title": "Ibrāhīm: The Idols, the Fire and the Clear Argument",
    "subtitle": "Respectful counsel, fearless reasoning and trust in Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "ibrahim_idols_fire"
  },
  {
    "id": "hajar_and_zamzam",
    "title": "Hājar, Ismāʿīl and Zamzam",
    "subtitle": "Trust in Allah in the uncultivated valley",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "hajar_zamzam"
  },
  {
    "id": "building_the_kaaba",
    "title": "Ibrāhīm and Ismāʿīl Build the Kaʿbah",
    "subtitle": "Service, prayer and an appeal for acceptance",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "building_kaaba"
  },
  {
    "id": "ibrahim_sacrifice",
    "title": "Ibrāhīm and the Sacrificial Test",
    "subtitle": "Submission, patience and a great ransom",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "ibrahim_sacrifice"
  },
  {
    "id": "glad_tidings_ishaq",
    "title": "The Glad Tidings of Isḥāq",
    "subtitle": "Honoured guests and a promise beyond expectation",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "glad_tidings_ishaq"
  },
  {
    "id": "prophet_lut",
    "title": "Prophet Lūṭ and His People",
    "subtitle": "Warning, protection of guests and rescue by night",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_lut"
  },
  {
    "id": "prophet_shuayb",
    "title": "Prophet Shuʿayb and Honest Dealings",
    "subtitle": "Worship, fair trade, reform and trust",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_shuayb"
  },
  {
    "id": "prophet_ismaeel",
    "title": "Prophet Ismāʿīl: True to His Promise",
    "subtitle": "Patience, prayer and care for his household",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_ismaeel"
  },
  {
    "id": "prophet_ishaq_legacy",
    "title": "Prophet Isḥāq: Blessing and Legacy",
    "subtitle": "A righteous prophet in Ibrāhīm’s family",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_ishaq_legacy"
  },
  {
    "id": "yusuf_dream_and_well",
    "title": "Yūsuf: The Dream, the Well and Egypt",
    "subtitle": "Envy, beautiful patience and Allah’s hidden plan",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "yusuf_dream_well"
  },
  {
    "id": "yusuf_trial_and_prison",
    "title": "Yūsuf: Integrity, Evidence and Prison",
    "subtitle": "Seeking Allah’s protection and calling to truth under pressure",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "yusuf_trial_prison"
  },
  {
    "id": "yusuf_king_dream_and_storehouses",
    "title": "Yūsuf: The King’s Dream and the Storehouses",
    "subtitle": "Knowledge, public planning and vindication before authority",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "yusuf_king_storehouses"
  },
  {
    "id": "yusuf_brothers_return",
    "title": "Yūsuf and His Brothers’ Return",
    "subtitle": "Famine, careful trust and hope in Allah’s mercy",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "yusuf_brothers_return"
  },
  {
    "id": "yusuf_forgiveness_and_reunion",
    "title": "Yūsuf: Forgiveness and Reunion",
    "subtitle": "No reproach, restored sight and a dream fulfilled",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "yusuf_forgiveness_reunion"
  },
  {
    "id": "prophet_ayyoob",
    "title": "Prophet Ayyūb: Patience Through Affliction",
    "subtitle": "Prayer, relief and returning continually to Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_ayyoob"
  },
  {
    "id": "dhul_kifl",
    "title": "Dhul-Kifl: Patient and Righteous",
    "subtitle": "A concise Qur’anic profile with an uncertain biography",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "dhul_kifl_profile"
  },
  {
    "id": "people_of_al_rass",
    "title": "The People of al-Rass",
    "subtitle": "A brief Qur’anic warning with an uncertain historical identity",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "people_al_rass"
  },
  {
    "id": "people_of_yaseen_town",
    "title": "The People of the Town in Sūrah Yā-Sīn",
    "subtitle": "Plain delivery, courageous faith and sincere concern",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "people_yaseen_town"
  },
  {
    "id": "prophet_yoonus",
    "title": "Prophet Yūnus: The Call in the Darkness",
    "subtitle": "Repentance, remembrance and deliverance from distress",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "prophet_yoonus"
  },
  {
    "id": "musa_birth_and_return",
    "title": "Mūsā: From the River Back to His Mother",
    "subtitle": "Trust in Allah, protection and a promise fulfilled",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_birth_return"
  },
  {
    "id": "musa_escape_to_madyan",
    "title": "Mūsā: Repentance and Refuge in Madyan",
    "subtitle": "Owning a mistake, seeking Allah’s help and acting with integrity",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_escape_madyan"
  },
  {
    "id": "musa_called_at_tuwa",
    "title": "Mūsā: Called in the Sacred Valley",
    "subtitle": "Revelation, two signs and a prayer for help",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_called_tuwa"
  },
  {
    "id": "musa_harun_before_pharaoh",
    "title": "Mūsā and Hārūn Before Pharaoh",
    "subtitle": "Gentle speech, clear truth and a public challenge",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_harun_pharaoh"
  },
  {
    "id": "musa_magicians_believe",
    "title": "The Magicians Recognize the Truth",
    "subtitle": "A public sign, immediate faith and courage under threat",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_magicians_believe"
  },
  {
    "id": "believer_pharaoh_family",
    "title": "The Believer from Pharaoh’s Family",
    "subtitle": "Truthful counsel, careful reasoning and trust in Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "believer_pharaoh_family"
  },
  {
    "id": "musa_patience",
    "title": "Mūsā and a People Under Pressure",
    "subtitle": "What would change if they were free?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_patience"
  },
  {
    "id": "musa_signs_egypt",
    "title": "Warnings in Egypt and a Broken Promise",
    "subtitle": "Who received the credit when the harvest was good?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_signs_egypt"
  },
  {
    "id": "pharaoh_boast",
    "title": "Pharaoh’s Boast",
    "subtitle": "Rivers, gold and the question of authority",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "pharaoh_boast"
  },
  {
    "id": "musa_night_departure",
    "title": "A Night Departure and a Path Through the Sea",
    "subtitle": "A frightened group sees its pursuers",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_night_departure"
  },
  {
    "id": "musa_after_crossing",
    "title": "After the Crossing",
    "subtitle": "What the people saw on the far shore",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_after_crossing"
  },
  {
    "id": "musa_provision",
    "title": "Water, Shade and Food in the Wilderness",
    "subtitle": "Each group knew where to drink",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_provision"
  },
  {
    "id": "musa_mountain",
    "title": "Forty Nights at the Mountain",
    "subtitle": "An appointment, a request and the tablets",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_mountain"
  },
  {
    "id": "musa_calf",
    "title": "Hārūn’s Warning and the Calf",
    "subtitle": "Why a sound was no proof of guidance",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_calf"
  },
  {
    "id": "musa_cow",
    "title": "The Cow and the Questions",
    "subtitle": "How each request for detail narrowed the choice",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_cow"
  },
  {
    "id": "musa_khidr",
    "title": "Mūsā on a Journey to Learn",
    "subtitle": "A lost fish, a damaged boat and a repaired wall",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musa_khidr"
  },
  {
    "id": "qarun_wealth",
    "title": "Qārūn and the Weight of Wealth",
    "subtitle": "What made the onlookers change their minds?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "qarun_wealth"
  },
  {
    "id": "musa_pilgrimage",
    "title": "Two Reports About Mūsā",
    "subtitle": "A traveller’s call and a final request",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "musa_pilgrimage"
  },
  {
    "id": "entering_the_gate",
    "title": "Entering the Gate",
    "subtitle": "A word of humility",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "entering_the_gate"
  },
  {
    "id": "ilyas_al_yasa",
    "title": "Ilyās and Al-Yasaʿ",
    "subtitle": "What the verses tell us about two messengers",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "ilyas_al_yasa"
  },
  {
    "id": "talut_river",
    "title": "Ṭālūt and the River",
    "subtitle": "What makes a leader fit to lead?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "talut_river"
  },
  {
    "id": "dawud_justice",
    "title": "Dāwūd and the Two Disputants",
    "subtitle": "Ninety-nine sheep and a single ewe",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "dawud_justice"
  },
  {
    "id": "sulayman_ant",
    "title": "Sulaymān in the Valley of the Ants",
    "subtitle": "A warning from a small voice",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "sulayman_ant"
  },
  {
    "id": "sulayman_hoopoe",
    "title": "The Hoopoe and the Queen of Sabaʾ",
    "subtitle": "How a report became a letter",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "sulayman_hoopoe"
  },
  {
    "id": "sulayman_throne",
    "title": "The Queen Recognises Her Throne",
    "subtitle": "Two surprises at the court of Sulaymān",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "sulayman_throne"
  },
  {
    "id": "sulayman_unseen",
    "title": "The Field and the Staff of Sulaymān",
    "subtitle": "What was understood and what remained hidden",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "sulayman_unseen"
  },
  {
    "id": "ruined_town",
    "title": "A Traveller and a Ruined Town",
    "subtitle": "A day, part of a day or a century?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "ruined_town"
  },
  {
    "id": "hijri_calendar",
    "title": "Choosing a Starting Point for the Calendar",
    "subtitle": "Two decisions about dates",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "hijri_calendar"
  },
  {
    "id": "competing_in_good",
    "title": "Competing in Good Deeds",
    "subtitle": "What would you like to be first to do?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "competing_in_good"
  },
  {
    "id": "year_of_delegations",
    "title": "The Year of Delegations",
    "subtitle": "Visitors from many communities",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "year_of_delegations"
  },
  {
    "id": "water_at_zawra",
    "title": "Water for the Travellers",
    "subtitle": "Reading two reports from Anas carefully",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "water_at_zawra"
  },
  {
    "id": "luqman_heart_tongue",
    "title": "Luqmān, the Heart and the Tongue",
    "subtitle": "How can the same two things be best and worst?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_heart_tongue"
  },
  {
    "id": "prophet_speech_smile",
    "title": "Clear Speech and a Welcoming Smile",
    "subtitle": "What listeners remembered about the Prophet",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "prophet_speech_smile"
  },
  {
    "id": "arabian_geography",
    "title": "Reading the Geography of Arabia",
    "subtitle": "Coasts, grazing land and caravan journeys",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "arabian_geography"
  },
  {
    "id": "learning_from_musa",
    "title": "How Mūsā Asked to Learn",
    "subtitle": "A lesson in asking permission",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "learning_from_musa"
  },
  {
    "id": "sea_and_stars",
    "title": "The Sea, the Stars and the Traveller",
    "subtitle": "Finding a way across land and water",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "sea_and_stars"
  },
  {
    "id": "angels_prayer_record",
    "title": "Angels Who Pray and Record",
    "subtitle": "Two responsibilities described in the Qur’an",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "angels_prayer_record"
  },
  {
    "id": "jinn_listen",
    "title": "The Jinn Who Listened",
    "subtitle": "A group describes what it heard",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "jinn_listen"
  },
  {
    "id": "ibrahim_migration_birds",
    "title": "Ibrāhīm’s Journey and the Four Birds",
    "subtitle": "Faith and a request for reassurance",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "ibrahim_migration_birds"
  },
  {
    "id": "zakariyya_yahya",
    "title": "Zakariyyā’s Quiet Prayer and the Gift of Yaḥyā",
    "subtitle": "A private request and a child given wisdom",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "zakariyya_yahya"
  },
  {
    "id": "maryam_sanctuary",
    "title": "Maryam in the Sanctuary",
    "subtitle": "A question about unexpected provision",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "maryam_sanctuary"
  },
  {
    "id": "maryam_palm",
    "title": "Maryam and the Date Palm",
    "subtitle": "Comfort, silence and a child’s words",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "maryam_palm"
  },
  {
    "id": "isa_signs",
    "title": "ʿĪsā and His Message",
    "subtitle": "Signs, scripture and the source of power",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isa_signs"
  },
  {
    "id": "isa_table",
    "title": "The Disciples and the Table",
    "subtitle": "A request for reassurance and a responsibility",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isa_table"
  },
  {
    "id": "dhul_qarnayn",
    "title": "Dhul-Qarnayn and the Two Mountains",
    "subtitle": "When a community offered payment, its visitor asked for help",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "dhul_qarnayn"
  },
  {
    "id": "companions_cave",
    "title": "The Young People of the Cave",
    "subtitle": "A silver coin and a question about time",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "companions_cave"
  },
  {
    "id": "two_vineyards",
    "title": "The Owner of Two Vineyards",
    "subtitle": "A conversation between friends about what lasts",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "two_vineyards"
  },
  {
    "id": "garden_harvest",
    "title": "The Garden Owners and the Early Harvest",
    "subtitle": "A whispered plan to exclude the poor",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "garden_harvest"
  },
  {
    "id": "sabbath_town",
    "title": "A Town by the Sea",
    "subtitle": "Why speak up when others might not listen?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "sabbath_town"
  },
  {
    "id": "luqman_advice",
    "title": "Luqmān’s Advice to His Son",
    "subtitle": "A mustard seed, a steady walk and a quieter voice",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_advice"
  },
  {
    "id": "people_ditch",
    "title": "The People of the Ditch",
    "subtitle": "What the opening of Sūrah al-Burūj asks us to notice",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "people_ditch"
  },
  {
    "id": "travellers_blocked_cave",
    "title": "Three Travellers and a Rock",
    "subtitle": "Three memories and a way out",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "travellers_blocked_cave"
  },
  {
    "id": "three_gratitude",
    "title": "Three Men and a Traveller in Need",
    "subtitle": "How a second visit revealed gratitude",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "three_gratitude"
  },
  {
    "id": "loan_thousand_dinars",
    "title": "A Thousand Dinars Across the Sea",
    "subtitle": "A promise, a piece of wood and an unexpected delivery",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "loan_thousand_dinars"
  },
  {
    "id": "jar_of_gold",
    "title": "The Jar of Gold",
    "subtitle": "A dispute in which both people wanted to give something away",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "jar_of_gold"
  },
  {
    "id": "reading_reports",
    "title": "When a Report Is Uncertain",
    "subtitle": "How to read an extra detail in a story",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "reading_reports"
  },
  {
    "id": "messengers_common_call",
    "title": "Many Messengers and a Shared Call",
    "subtitle": "What links the accounts of different communities?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "messengers_common_call"
  },
  {
    "id": "saba_gardens",
    "title": "Sabaʾ and the Two Gardens",
    "subtitle": "Gardens and well-spaced towns",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "saba_gardens"
  },
  {
    "id": "zamzam_rediscovered",
    "title": "Zamzam and the Family of ʿAbd al-Muṭṭalib",
    "subtitle": "A well reopened for pilgrims",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "zamzam_rediscovered"
  },
  {
    "id": "building_madinah_mosque",
    "title": "Building the Mosque in Madinah",
    "subtitle": "What Anas remembered about a shared task",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "building_madinah_mosque"
  },
  {
    "id": "recommending_fairly",
    "title": "Giving a Fair Recommendation",
    "subtitle": "When does helping a friend become unfair?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "recommending_fairly"
  },
  {
    "id": "fasting_meals",
    "title": "The Meals on Either Side of a Fast",
    "subtitle": "Why the discourse discusses both eating and abstaining",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "fasting_meals"
  },
  {
    "id": "merchant_questions",
    "title": "A Merchant Answers Questions About the Prophet",
    "subtitle": "The conversation of Abū Sufyān and the emperor",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "merchant_questions"
  },
  {
    "id": "rain_two_fridays",
    "title": "Rain on Two Fridays",
    "subtitle": "Why the second request was different",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "rain_two_fridays"
  },
  {
    "id": "zamzam_drinking_reports",
    "title": "What Ibn ʿAbbās Remembered About Zamzam",
    "subtitle": "Reading an observation without adding a rule",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "zamzam_drinking_reports"
  },
  {
    "id": "cave_shared_errand",
    "title": "One Errand for a Whole Group",
    "subtitle": "How the companions of the cave shared responsibility",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "cave_shared_errand"
  },
  {
    "id": "saadi_reading",
    "title": "Reading the Stories with Al-Saʿdī",
    "subtitle": "Where did these lessons come from?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "saadi_reading"
  },
  {
    "id": "saadi_adam",
    "title": "Ādam and the Limits of Knowledge",
    "subtitle": "What to say when we do not know",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_adam"
  },
  {
    "id": "saadi_nuh",
    "title": "Nūḥ and the People Others Overlooked",
    "subtitle": "Whose opinion counts?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_nuh"
  },
  {
    "id": "saadi_hud",
    "title": "Hūd and the Buildings on the Heights",
    "subtitle": "Why a familiar example can change a conversation",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_hud"
  },
  {
    "id": "saadi_salih",
    "title": "Ṣāliḥ and a Question About Ancestors",
    "subtitle": "Is an old custom proof?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_salih"
  },
  {
    "id": "saadi_ibrahim",
    "title": "Ibrāhīm’s Prayer for Those Who Came Later",
    "subtitle": "Looking beyond the work in front of you",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_ibrahim"
  },
  {
    "id": "saadi_guest",
    "title": "Ibrāhīm Brings the Meal Closer",
    "subtitle": "Small details of a generous welcome",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_guest"
  },
  {
    "id": "saadi_lut",
    "title": "Lūṭ Asks for Support",
    "subtitle": "What makes a bystander helpful?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_lut"
  },
  {
    "id": "saadi_market",
    "title": "Shuʿayb and the Market Stall",
    "subtitle": "When advice reaches the weighing scale",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_market"
  },
  {
    "id": "saadi_river",
    "title": "A Mother, a Sister and a Promise",
    "subtitle": "How trust shaped a family’s next step",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_river"
  },
  {
    "id": "saadi_work",
    "title": "Mūsā and the Offer of Work",
    "subtitle": "A kindness at the well leads to a conversation about trust",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_work"
  },
  {
    "id": "saadi_brothers",
    "title": "Two Brothers with One Task",
    "subtitle": "How Mūsā made room for Hārūn",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_brothers"
  },
  {
    "id": "saadi_yunus",
    "title": "Yūnus Before and After the Darkness",
    "subtitle": "A prayer with a history",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_yunus"
  },
  {
    "id": "saadi_dawud",
    "title": "Dāwūd and the Unexpected Visitors",
    "subtitle": "Listening fairly after a difficult interruption",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_dawud"
  },
  {
    "id": "saadi_sulayman",
    "title": "Sulaymān and the Queen’s Careful Answer",
    "subtitle": "How much can a leader learn from a reply?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_sulayman"
  },
  {
    "id": "saadi_ayyub",
    "title": "Ayyūb Speaks About His Pain",
    "subtitle": "Can a patient person ask for relief?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_ayyub"
  },
  {
    "id": "saadi_khidr",
    "title": "A Shared Meal and a Boat at Sea",
    "subtitle": "What small details reveal on the journey of Mūsā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_khidr"
  },
  {
    "id": "saadi_maryam",
    "title": "Maryam’s Guardian and the Helpers of ʿĪsā",
    "subtitle": "How care passes from one person to another",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_maryam"
  },
  {
    "id": "saadi_confidence",
    "title": "A Dream Shared in Confidence",
    "subtitle": "Why Yaʿqūb chose his words carefully",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_confidence"
  },
  {
    "id": "saadi_counsel",
    "title": "The Man Who Came Back to Yūsuf",
    "subtitle": "A forgotten favour and a generous answer",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_counsel"
  },
  {
    "id": "saadi_reunion",
    "title": "What Yūsuf Remembered at the Reunion",
    "subtitle": "A family finds words for grief and gratitude",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_reunion"
  },
  {
    "id": "saadi_cave",
    "title": "What the Cave Helped People Understand",
    "subtitle": "Choosing the question that matters",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "saadi_cave"
  },
  {
    "id": "saadi_review",
    "title": "From the First Question to the Last Prayer",
    "subtitle": "A closing review of the book",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "saadi_review"
  },
  {
    "id": "luqman_gem_opening",
    "title": "Why the Cover Says “500 Gems”",
    "subtitle": "Finding more than one lesson in a single saying",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_opening"
  },
  {
    "id": "luqman_gem_visitor",
    "title": "The Visitor Who Remembered a Shepherd",
    "subtitle": "How a familiar face led to a question about character",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_visitor"
  },
  {
    "id": "luqman_gem_thanks",
    "title": "Who Benefits When We Give Thanks?",
    "subtitle": "The opening words of Luqmān’s counsel",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "luqman_gem_thanks"
  },
  {
    "id": "luqman_gem_rain",
    "title": "Rain on a Dry Garden",
    "subtitle": "What can good company bring to life?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_rain"
  },
  {
    "id": "luqman_gem_crossing",
    "title": "A Bridge on the Way Home",
    "subtitle": "What a crossing can teach about priorities",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_crossing"
  },
  {
    "id": "luqman_gem_dawn",
    "title": "Before the House Wakes Up",
    "subtitle": "A rooster, an early start and a question about motives",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "luqman_gem_dawn"
  },
  {
    "id": "luqman_gem_pause",
    "title": "The Comment Left Unsent",
    "subtitle": "A moment to ask for forgiveness and reconsider",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_pause"
  },
  {
    "id": "luqman_gem_messenger",
    "title": "Who Should Carry the Message?",
    "subtitle": "Choosing a reliable messenger and keeping old friendships",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_messenger"
  },
  {
    "id": "luqman_gem_experience",
    "title": "Advice That Cost Someone Years",
    "subtitle": "Why an experienced person’s answer can be a gift",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_experience"
  },
  {
    "id": "luqman_gem_boat",
    "title": "A Boat for a Wide Ocean",
    "subtitle": "Two versions of a picture about faith and trust",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "luqman_gem_boat"
  },
  {
    "id": "luqman_gem_benefit",
    "title": "The Empty Chair at the Meeting",
    "subtitle": "What to think when someone has not arrived",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_benefit"
  },
  {
    "id": "luqman_gem_silver",
    "title": "When Silence Is Gold",
    "subtitle": "A short explanation, a fair decision and a moment to stop",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_silver"
  },
  {
    "id": "luqman_gem_fire",
    "title": "Can One Fire Put Out Another?",
    "subtitle": "A surprising answer to a hurtful remark",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_fire"
  },
  {
    "id": "luqman_gem_hope",
    "title": "How Can One Heart Hold Both?",
    "subtitle": "A son asks about hope and fear",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "luqman_gem_hope"
  },
  {
    "id": "luqman_gem_gathering",
    "title": "At the Edge of the Circle",
    "subtitle": "What a newcomer can learn before speaking",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_gathering"
  },
  {
    "id": "luqman_gem_small",
    "title": "The Small Promise Nobody Noticed",
    "subtitle": "How an ordinary choice can affect trust",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_small"
  },
  {
    "id": "luqman_gem_travel",
    "title": "The Travellers Unpack Together",
    "subtitle": "What happens when a long journey ends?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_travel"
  },
  {
    "id": "luqman_gem_road",
    "title": "A Pause at the Fork in the Road",
    "subtitle": "How to tell uncertainty from confidence",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_road"
  },
  {
    "id": "luqman_gem_manners",
    "title": "Two Unlikely Teachers",
    "subtitle": "What can we learn from behaviour we dislike?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_manners"
  },
  {
    "id": "luqman_gem_measure",
    "title": "What a Stranger Cannot See",
    "subtitle": "The difference between an appearance and a character",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_measure"
  },
  {
    "id": "luqman_gem_firewood",
    "title": "The Bundle That Would Not Tie",
    "subtitle": "Why collecting more lessons can wait",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_firewood"
  },
  {
    "id": "luqman_gem_fields",
    "title": "A Field Planted with Words",
    "subtitle": "How a sentence can keep growing after a conversation ends",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_fields"
  },
  {
    "id": "luqman_gem_limits",
    "title": "When Knowing the Answer Is a Test",
    "subtitle": "The last numbered saying asks why we learn",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_limits"
  },
  {
    "id": "luqman_gem_close",
    "title": "A Lesson to Take Home",
    "subtitle": "From a father’s affection to a choice of our own",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_gem_close"
  },
  {
    "id": "shamail_pages",
    "title": "Two Books of Blank Pages",
    "subtitle": "A meeting on the road to Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_pages"
  },
  {
    "id": "shamail_moon",
    "title": "A Companion Looks at the Moon",
    "subtitle": "Two memories of the Prophet’s appearance",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_moon"
  },
  {
    "id": "shamail_hair",
    "title": "What Anas and ʿĀʾishah Noticed",
    "subtitle": "Reading descriptions side by side",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_hair"
  },
  {
    "id": "shamail_father",
    "title": "A Father, a Son and a Question",
    "subtitle": "Noticing the conversation inside a description",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_father"
  },
  {
    "id": "shamail_garment",
    "title": "Gratitude for a New Garment",
    "subtitle": "What a shirt and a piece of linen brought to mind",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_garment"
  },
  {
    "id": "shamail_sandals",
    "title": "A Gift and a Pair of Sandals",
    "subtitle": "Three witnesses and the details they remembered",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_sandals"
  },
  {
    "id": "shamail_letters",
    "title": "The Letters That Needed a Seal",
    "subtitle": "How a ring became part of a correspondence",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "shamail_letters"
  },
  {
    "id": "shamail_pace",
    "title": "Keeping Pace with the Prophet",
    "subtitle": "What a crowd saw and what a household kept",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "shamail_pace"
  },
  {
    "id": "shamail_posture",
    "title": "The Moment He Sat Up",
    "subtitle": "A change of posture that listeners remembered",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_posture"
  },
  {
    "id": "shamail_barley",
    "title": "How Did You Make the Bread?",
    "subtitle": "A question about flour leads to a kitchen without sieves",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_barley"
  },
  {
    "id": "shamail_gourd",
    "title": "The Tailor’s Bowl of Broth",
    "subtitle": "How Anas came to love an ingredient",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_gourd"
  },
  {
    "id": "shamail_invitation",
    "title": "Come a Little Closer",
    "subtitle": "Learning the manners of a meal through a welcome",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_invitation"
  },
  {
    "id": "shamail_harvest",
    "title": "Who Gets the First Fruit?",
    "subtitle": "A cup, fresh dates and a gift for a child",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_harvest"
  },
  {
    "id": "shamail_fragrance",
    "title": "What a Host Remembered",
    "subtitle": "Three memories of drinks, a visit and perfume",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "shamail_fragrance"
  },
  {
    "id": "shamail_laughter",
    "title": "A Camel’s Mother",
    "subtitle": "How a playful answer could still be true",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_laughter"
  },
  {
    "id": "shamail_listening",
    "title": "One More Verse",
    "subtitle": "Listening to poems on a journey and stories at home",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_listening"
  },
  {
    "id": "shamail_bedtime",
    "title": "A Roof at the End of the Day",
    "subtitle": "What the bedtime prayers bring to mind",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_bedtime"
  },
  {
    "id": "shamail_night",
    "title": "A Night at Maymūnah’s Home",
    "subtitle": "What Ibn ʿAbbās noticed when the house grew quiet",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_night"
  },
  {
    "id": "shamail_morning",
    "title": "Eight Units in a Visitor’s Prayer",
    "subtitle": "What Umm Hāniʾ noticed about pace and completeness",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_morning"
  },
  {
    "id": "shamail_fasts",
    "title": "Watching a Month Go By",
    "subtitle": "How a pattern looks from different distances",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_fasts"
  },
  {
    "id": "shamail_recitation",
    "title": "Listen for the Pause",
    "subtitle": "What three listeners tell us about recitation",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "shamail_recitation"
  },
  {
    "id": "shamail_tears",
    "title": "Will You Recite for Me?",
    "subtitle": "Ibn Masʿūd discovers how much a listener can feel",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "shamail_tears"
  },
  {
    "id": "shamail_home",
    "title": "Time for Someone Else",
    "subtitle": "A mattress, a request in Madinah and work at home",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_home"
  },
  {
    "id": "shamail_neighbour",
    "title": "A Neighbour Remembers the Conversation",
    "subtitle": "How Zayd and Abū Saʿīd recognised character",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_neighbour"
  },
  {
    "id": "shamail_names",
    "title": "A Worker’s Fee and a Messenger’s Names",
    "subtitle": "Listening for what each question asks",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_names"
  },
  {
    "id": "shamail_dates",
    "title": "Shade, Dates and Cool Water",
    "subtitle": "A visit to Abū al-Haytham’s garden",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "shamail_dates"
  },
  {
    "id": "shamail_curtain",
    "title": "The Curtain Opened on Monday",
    "subtitle": "A timeline and the final glimpse that Anas remembered",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "shamail_curtain"
  },
  {
    "id": "shamail_legacy",
    "title": "A Plot of Land for Charity",
    "subtitle": "Three ways of describing what was left behind",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_legacy"
  },
  {
    "id": "shamail_dream",
    "title": "Can You Describe Whom You Saw?",
    "subtitle": "A question near the end of al-Shamāʾil",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_dream"
  },
  {
    "id": "shamail_family",
    "title": "A Biographer Looks Back",
    "subtitle": "How al-Nawawī brings family memories and dates together",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "shamail_family"
  },
  {
    "id": "shamail_service",
    "title": "A Pen, a Letter and a Call",
    "subtitle": "People who served the community in different ways",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "shamail_service"
  },
  {
    "id": "shamail_scope",
    "title": "Who Is This Passage About?",
    "subtitle": "Reading the final appendix with its notes",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_scope"
  },
  {
    "id": "early_editors",
    "title": "The Words Inside the Brackets",
    "subtitle": "How editors show where one account ends and another begins",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_editors"
  },
  {
    "id": "early_author",
    "title": "A Boy Who Learned from His Brother",
    "subtitle": "Ibn Kathīr’s early teachers and the choices he made as a historian",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "early_author"
  },
  {
    "id": "early_care",
    "title": "Who Looks After Creation?",
    "subtitle": "Reading three passages about Allah’s care",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_care"
  },
  {
    "id": "early_yemen",
    "title": "A Camel at the Gate",
    "subtitle": "The visitors who came with a question about beginnings",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_yemen"
  },
  {
    "id": "early_land",
    "title": "Only a Handspan?",
    "subtitle": "A small boundary in a much larger chapter",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "early_land"
  },
  {
    "id": "early_ships",
    "title": "When the Waves Rise",
    "subtitle": "Three moments in a voyage",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_ships"
  },
  {
    "id": "early_garden",
    "title": "One Stream, Different Flavours",
    "subtitle": "What grows in neighbouring plots",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_garden"
  },
  {
    "id": "early_look",
    "title": "Look Again",
    "subtitle": "An invitation to search the sky twice",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_look"
  },
  {
    "id": "early_clouds",
    "title": "A Letter About a Rainbow",
    "subtitle": "Following a question from one reader to another",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "early_clouds"
  },
  {
    "id": "early_rows",
    "title": "How Do the Angels Form a Row?",
    "subtitle": "A question the companions asked before prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "early_rows"
  },
  {
    "id": "early_hope",
    "title": "A Cloud on a Difficult Day",
    "subtitle": "The hope the Prophet ﷺ held for another generation",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "early_hope"
  },
  {
    "id": "early_gates",
    "title": "When the Scrolls Are Folded",
    "subtitle": "Two moments remembered by Abū Hurayrah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "early_gates"
  },
  {
    "id": "early_circle",
    "title": "The Visitor Who Came for Something Else",
    "subtitle": "An unexpected guest in a gathering of remembrance",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_circle"
  },
  {
    "id": "early_listeners",
    "title": "We Thought We Knew",
    "subtitle": "How the listeners in Sūrah al-Jinn reconsidered an assumption",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_listeners"
  },
  {
    "id": "early_refuge",
    "title": "Two Promises at the Collection Box",
    "subtitle": "What to remember when fear gets in the way of generosity",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_refuge"
  },
  {
    "id": "early_greeting",
    "title": "The Reply Ādam Listened For",
    "subtitle": "Two early exchanges about mercy",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_greeting"
  },
  {
    "id": "early_forgiveness",
    "title": "Fingers in Their Ears",
    "subtitle": "What Nūḥ wanted his people to hear",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_forgiveness"
  },
  {
    "id": "early_waves",
    "title": "When the Two Waters Met",
    "subtitle": "Following the Ark from boarding to disembarkation",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_waves"
  },
  {
    "id": "early_counsel",
    "title": "Do Fine Shoes Mean Pride?",
    "subtitle": "A question after Nūḥ’s advice to his son",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "early_counsel"
  },
  {
    "id": "early_rain",
    "title": "What ʿĀʾishah Noticed During a Storm",
    "subtitle": "A warning from Hūd and a memory of changing skies",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_rain"
  },
  {
    "id": "early_valley",
    "title": "The Travellers at al-Ḥijr",
    "subtitle": "A stop near the former dwellings of Thamūd",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "early_valley"
  },
  {
    "id": "early_provider",
    "title": "Where Should We Seek Our Provision?",
    "subtitle": "Ibrāhīm asks his people to think about everyday needs",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_provider"
  },
  {
    "id": "early_door",
    "title": "A Message at the Door",
    "subtitle": "The visitor who asked about meat and water",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_door"
  },
  {
    "id": "early_example",
    "title": "How One Person Can Be an Ummah",
    "subtitle": "Leadership, example and gratitude in Ibrāhīm’s life",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_example"
  },
  {
    "id": "early_plea",
    "title": "After the Good News",
    "subtitle": "Why Ibrāhīm kept speaking to his guests",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_plea"
  },
  {
    "id": "early_reply",
    "title": "Does Your Prayer Tell You That?",
    "subtitle": "Two questions from the people of Madyan",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_reply"
  },
  {
    "id": "early_caravan",
    "title": "Ask the People Who Travelled with Us",
    "subtitle": "How the brothers tried to make their account verifiable",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_caravan"
  },
  {
    "id": "early_reminder",
    "title": "The Greeting That Went Unanswered",
    "subtitle": "How a moment in the mosque led back to Yūnus",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_reminder"
  },
  {
    "id": "sirah_refuge",
    "title": "A King Who Listened",
    "subtitle": "Why the envoys wanted a quick answer",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_refuge"
  },
  {
    "id": "sirah_recital",
    "title": "A Recitation Before the King",
    "subtitle": "Jaʿfar speaks for the travellers",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_recital"
  },
  {
    "id": "sirah_nile",
    "title": "A Shirt Waving by the Nile",
    "subtitle": "How news reached the waiting families",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_nile"
  },
  {
    "id": "sirah_page",
    "title": "The Page in Fāṭimah’s House",
    "subtitle": "One report of ʿUmar’s change of heart",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_page"
  },
  {
    "id": "sirah_wheat",
    "title": "The Wheat That Belonged to Khadījah",
    "subtitle": "A family tie during the boycott",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_wheat"
  },
  {
    "id": "sirah_courtyard",
    "title": "People at the Courtyard",
    "subtitle": "Abū Bakr’s recitation in Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_courtyard"
  },
  {
    "id": "sirah_ease",
    "title": "A Question from Mūsā",
    "subtitle": "The concern behind repeated journeys",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_ease"
  },
  {
    "id": "sirah_friends",
    "title": "A Share for Old Friends",
    "subtitle": "How ʿĀʾishah came to know about Khadījah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_friends"
  },
  {
    "id": "sirah_grapes",
    "title": "A Plate of Grapes",
    "subtitle": "A conversation about Nineveh",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_grapes"
  },
  {
    "id": "sirah_wisdom",
    "title": "What Suwayd Brought to the Meeting",
    "subtitle": "Two readings at pilgrimage time",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_wisdom"
  },
  {
    "id": "sirah_unity",
    "title": "A Hope for a Divided Town",
    "subtitle": "The visitors from Khazraj",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_unity"
  },
  {
    "id": "sirah_pledge",
    "title": "Promises at the First Pledge",
    "subtitle": "What ʿUbādah remembered",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_pledge"
  },
  {
    "id": "sirah_friday",
    "title": "The Prayer His Son Kept Hearing",
    "subtitle": "A Friday memory of Asʿad",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_friday"
  },
  {
    "id": "sirah_listen",
    "title": "An Invitation to Sit Down",
    "subtitle": "How Muṣʿab answered an objection",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_listen"
  },
  {
    "id": "sirah_leaders",
    "title": "Who Would Take Responsibility?",
    "subtitle": "Representatives at the second pledge",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_leaders"
  },
  {
    "id": "sirah_family",
    "title": "A Family Separated",
    "subtitle": "Umm Salamah remembers leaving Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_family"
  },
  {
    "id": "sirah_escort",
    "title": "A Companion on the Road",
    "subtitle": "The courtesy of ʿUthmān ibn Ṭalḥah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_escort"
  },
  {
    "id": "sirah_bag",
    "title": "A Tie for the Travel Bag",
    "subtitle": "Asmāʾ finds a use for her waistband",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_bag"
  },
  {
    "id": "sirah_guide",
    "title": "Three Different Kinds of Help",
    "subtitle": "The people behind a journey",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_guide"
  },
  {
    "id": "sirah_shade",
    "title": "A Little Shade at Midday",
    "subtitle": "Abū Bakr remembers a rest on the road",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_shade"
  },
  {
    "id": "sirah_tent",
    "title": "The Last Person to Drink",
    "subtitle": "A visit to Umm Maʿbad’s tent",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_tent"
  },
  {
    "id": "sirah_cloak",
    "title": "When the Shade Moved",
    "subtitle": "Recognising the Prophet ﷺ on arrival",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_cloak"
  },
  {
    "id": "sirah_jug",
    "title": "A Broken Jug Upstairs",
    "subtitle": "How Abū Ayyūb and his wife cared for a guest",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_jug"
  },
  {
    "id": "sirah_valley",
    "title": "The Valley Bilāl Remembered",
    "subtitle": "Missing Makkah in a new city",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_valley"
  },
  {
    "id": "sirah_word",
    "title": "If All You Have Is a Kind Word",
    "subtitle": "An early address in Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_word"
  },
  {
    "id": "sirah_neighbours",
    "title": "What Neighbours Owe Each Other",
    "subtitle": "Reading the agreement in Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_neighbours"
  },
  {
    "id": "sirah_market",
    "title": "Show Me the Market",
    "subtitle": "A new livelihood for ʿAbd al-Raḥmān",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_market"
  },
  {
    "id": "sirah_palms",
    "title": "A Share in the Harvest",
    "subtitle": "What the Helpers offered in Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_palms"
  },
  {
    "id": "sirah_birth",
    "title": "A Baby Born in Qubāʾ",
    "subtitle": "Asmāʾ remembers the end of her journey",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_birth"
  },
  {
    "id": "sirah_voice",
    "title": "A Voice to Gather the People",
    "subtitle": "ʿAbd Allāh ibn Zayd’s dream",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_voice"
  },
  {
    "id": "sirah_turn",
    "title": "News During the Morning Prayer",
    "subtitle": "How a change reached Qubāʾ",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_turn"
  },
  {
    "id": "sirah_fast",
    "title": "Two Memories of Fasting",
    "subtitle": "From ʿĀshūrāʾ to the account of Ramaḍān",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_fast"
  },
  {
    "id": "sirah_turns",
    "title": "Everyone Takes a Turn",
    "subtitle": "Sharing the walking on the way to Badr",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_turns"
  },
  {
    "id": "sirah_necklace",
    "title": "The Necklace That Came Back",
    "subtitle": "A wedding gift remembered after Badr",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_necklace"
  },
  {
    "id": "sirah_names",
    "title": "Two Ways to Read a List",
    "subtitle": "Finding a name among the accounts of Badr",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_names"
  },
  {
    "id": "sirah_care",
    "title": "The Companion Who Stayed Behind",
    "subtitle": "Ruqayyah and ʿUthmān in the closing account of 2 AH",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_care"
  },
  {
    "id": "hearts_edition",
    "title": "Why Keep a Weak Report?",
    "subtitle": "The revision team explains its choices",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_edition"
  },
  {
    "id": "hearts_invitation",
    "title": "After the Merchant Spoke",
    "subtitle": "A letter read before Heraclius",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_invitation"
  },
  {
    "id": "hearts_envoys",
    "title": "Two Letters, Two Receptions",
    "subtitle": "A route through Bahrain and a welcome in Alexandria",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_envoys"
  },
  {
    "id": "hearts_key",
    "title": "Whose Key Was It?",
    "subtitle": "A trust returned in Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_key"
  },
  {
    "id": "hearts_pillars",
    "title": "The Question He Forgot",
    "subtitle": "What Ibn ʿUmar learned from Bilāl",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_pillars"
  },
  {
    "id": "hearts_sanctuary",
    "title": "A Plant with a Special Use",
    "subtitle": "Listening closely to an address in Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_sanctuary"
  },
  {
    "id": "hearts_consent",
    "title": "Was Everyone in Agreement?",
    "subtitle": "A difficult choice for Hawāzin",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_consent"
  },
  {
    "id": "hearts_helpers",
    "title": "Which Valley Would He Choose?",
    "subtitle": "A conversation with the Anṣār",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_helpers"
  },
  {
    "id": "hearts_sister",
    "title": "A Seat on His Mantle",
    "subtitle": "The visit of al-Shaymāʾ",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_sister"
  },
  {
    "id": "hearts_tears",
    "title": "Why Did They Turn Back in Tears?",
    "subtitle": "An account of people who lacked a way to travel",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_tears"
  },
  {
    "id": "hearts_food",
    "title": "A Handful on a Leather Mat",
    "subtitle": "Sharing the food that remained",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_food"
  },
  {
    "id": "hearts_aylah",
    "title": "A Promise for Ships and Caravans",
    "subtitle": "Reading the document for Aylah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_aylah"
  },
  {
    "id": "hearts_truth",
    "title": "The Excuse Kaʿb Could Have Made",
    "subtitle": "Telling the truth after Tabūk",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_truth"
  },
  {
    "id": "hearts_learner",
    "title": "When the Others Came Back",
    "subtitle": "A young visitor from Thaqīf",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_learner"
  },
  {
    "id": "hearts_announcers",
    "title": "Who Led and Who Announced?",
    "subtitle": "Three roles at the pilgrimage of 9 AH",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_announcers"
  },
  {
    "id": "hearts_patience",
    "title": "The Visitor Who Took His Time",
    "subtitle": "Al-Ashajj arrives with ʿAbd al-Qays",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_patience"
  },
  {
    "id": "hearts_trust",
    "title": "Send Someone We Can Trust",
    "subtitle": "A request from Najrān",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_trust"
  },
  {
    "id": "hearts_questions",
    "title": "Checking the Envoy’s Message",
    "subtitle": "Ḍimām asks for confirmation",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_questions"
  },
  {
    "id": "hearts_cushion",
    "title": "Who Took the Cushion?",
    "subtitle": "Two moments that stayed with ʿAdī ibn Ḥātim",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_cushion"
  },
  {
    "id": "hearts_jarir",
    "title": "Why Was Everyone Looking?",
    "subtitle": "Jarīr hears about the words that preceded him",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_jarir"
  },
  {
    "id": "hearts_dates",
    "title": "A Camel for Dates",
    "subtitle": "The bargain remembered by Ṭāriq’s travelling party",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_dates"
  },
  {
    "id": "hearts_rain",
    "title": "What Happened Back Home?",
    "subtitle": "A report about Banū Murrah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_rain"
  },
  {
    "id": "hearts_colleagues",
    "title": "A Visit Across the Boundary",
    "subtitle": "Two colleagues in Yemen",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_colleagues"
  },
  {
    "id": "hearts_giving",
    "title": "Who Receives the Collection?",
    "subtitle": "Instructions entrusted to Muʿādh",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_giving"
  },
  {
    "id": "hearts_talbiyah",
    "title": "A Pilgrim Answers the Call",
    "subtitle": "The meaning of the Talbiyah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_talbiyah"
  },
  {
    "id": "hearts_crowd",
    "title": "As Far as Jābir Could See",
    "subtitle": "Learning in a moving crowd",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_crowd"
  },
  {
    "id": "hearts_hills",
    "title": "Between Two Hills",
    "subtitle": "The order Jābir remembered at Ṣafā and Marwah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_hills"
  },
  {
    "id": "hearts_witness",
    "title": "What Would the Listeners Say?",
    "subtitle": "A question in the address at ʿArafah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_witness"
  },
  {
    "id": "hearts_milk",
    "title": "A Bowl Settles a Question",
    "subtitle": "Umm al-Faḍl at ʿArafah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_milk"
  },
  {
    "id": "hearts_pace",
    "title": "Room on the Road",
    "subtitle": "Usāmah remembers leaving ʿArafah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_pace"
  },
  {
    "id": "hearts_drink",
    "title": "Why Serve a Drink Made with Dates?",
    "subtitle": "Ibn ʿAbbās answers a visitor",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_drink"
  },
  {
    "id": "hearts_responsibility",
    "title": "Who Answers for a Wrong?",
    "subtitle": "A question during the Farewell Pilgrimage",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_responsibility"
  },
  {
    "id": "hearts_rider",
    "title": "A Place Behind the Crowd",
    "subtitle": "Umm Salamah’s account of ṭawāf",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_rider"
  },
  {
    "id": "hearts_confidence",
    "title": "A Daughter Keeps a Confidence",
    "subtitle": "What ʿĀʾishah saw and what Fāṭimah later explained",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_confidence"
  },
  {
    "id": "hearts_waiting",
    "title": "The People Are Waiting",
    "subtitle": "How two accounts identify the people at prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_waiting"
  },
  {
    "id": "hearts_farewell",
    "title": "From a Quiet Farewell to the Mosque",
    "subtitle": "Abū Bakr speaks in a moment of grief",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_farewell"
  },
  {
    "id": "miracles_pledge",
    "title": "Two Gatherings and a Pledge",
    "subtitle": "Anas remembers the day after the Prophet’s passing",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_pledge"
  },
  {
    "id": "miracles_cloth",
    "title": "The Cloak That Was Set Aside",
    "subtitle": "How ʿĀʾishah clarified a detail",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_cloth"
  },
  {
    "id": "miracles_visit",
    "title": "Why Umm Ayman Wept",
    "subtitle": "A visit remembered by Anas",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_visit"
  },
  {
    "id": "miracles_son",
    "title": "A Visit to Little Ibrāhīm",
    "subtitle": "What Anas noticed in a smoky house",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_son"
  },
  {
    "id": "miracles_ship",
    "title": "The Man Called a Ship",
    "subtitle": "How Safīnah explained his name",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_ship"
  },
  {
    "id": "miracles_knowledge",
    "title": "Heavier Than a Mountain",
    "subtitle": "Two ways of seeing Ibn Masʿūd",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_knowledge"
  },
  {
    "id": "miracles_letters",
    "title": "Fifteen Days of Study",
    "subtitle": "Why Zayd learned to read a community’s letters",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_letters"
  },
  {
    "id": "miracles_cup",
    "title": "A Crack in a Wooden Cup",
    "subtitle": "What two observers remembered about a repair",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_cup"
  },
  {
    "id": "miracles_cheeks",
    "title": "A Morning Greeting",
    "subtitle": "Jābir ibn Samurah remembers a touch and a scent",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_cheeks"
  },
  {
    "id": "miracles_errand",
    "title": "A Pause by the Market",
    "subtitle": "How the Prophet ﷺ reminded Anas",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_errand"
  },
  {
    "id": "miracles_sheep",
    "title": "A Flock Between Two Mountains",
    "subtitle": "The message a visitor carried home",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_sheep"
  },
  {
    "id": "miracles_home",
    "title": "Before It Was Time to Pray",
    "subtitle": "Three questions about life at home",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_home"
  },
  {
    "id": "miracles_traveller",
    "title": "A Short Rest in the Shade",
    "subtitle": "Ibn Masʿūd offers to make a bed more comfortable",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_traveller"
  },
  {
    "id": "miracles_verse",
    "title": "One Verse Until Morning",
    "subtitle": "Abū Dharr recalls a night of prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_verse"
  },
  {
    "id": "miracles_date",
    "title": "The Date That Kept Him Awake",
    "subtitle": "What was known and what was uncertain",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_date"
  },
  {
    "id": "miracles_challenge",
    "title": "The Challenge in the Opening Pages",
    "subtitle": "How Ibn Kathīr introduces the Qur’an as a sign",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_challenge"
  },
  {
    "id": "miracles_moon",
    "title": "What Stayed in the Sky?",
    "subtitle": "How Ibn Kathīr checks a storyteller’s extra detail",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_moon"
  },
  {
    "id": "miracles_bags",
    "title": "Two Bags of Water",
    "subtitle": "What the travellers gave in return",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_bags"
  },
  {
    "id": "miracles_spring",
    "title": "A Stream as Thin as a Strap",
    "subtitle": "Muʿādh remembers the spring at Tabūk",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_spring"
  },
  {
    "id": "miracles_bread",
    "title": "Ten Guests at a Time",
    "subtitle": "The bread Anas carried to the mosque",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_bread"
  },
  {
    "id": "miracles_debt",
    "title": "A Harvest and a Debt",
    "subtitle": "Jābir seeks help for his father’s obligations",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_debt"
  },
  {
    "id": "miracles_trunk",
    "title": "Three Steps and a Sound",
    "subtitle": "A change in the mosque on Friday",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_trunk"
  },
  {
    "id": "miracles_bird",
    "title": "Back to the Tree",
    "subtitle": "Two chicks on a journey",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_bird"
  },
  {
    "id": "miracles_camel",
    "title": "The Camel That Came Back",
    "subtitle": "A surprising end to Jābir’s sale",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_camel"
  },
  {
    "id": "miracles_conscience",
    "title": "Before Wābiṣah Asked",
    "subtitle": "A question about right and wrong",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_conscience"
  },
  {
    "id": "miracles_timing",
    "title": "Was a Year Promised?",
    "subtitle": "A question about returning to Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_timing"
  },
  {
    "id": "miracles_palms",
    "title": "Which Land Had the Palms?",
    "subtitle": "A remembered dream about migration",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_palms"
  },
  {
    "id": "miracles_road",
    "title": "The Road from al-Ḥīrah",
    "subtitle": "What ʿAdī had heard and what he later saw",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_road"
  },
  {
    "id": "miracles_well",
    "title": "The Volunteer at the Gate",
    "subtitle": "Abū Mūsā spends a day at the well of Arīs",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_well"
  },
  {
    "id": "miracles_peace",
    "title": "A Grandson and a Promise of Peace",
    "subtitle": "Al-Ḥasan ibn ʿAlī and the work of reconciliation",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_peace"
  },
  {
    "id": "miracles_garden",
    "title": "The Handhold in the Garden",
    "subtitle": "A dream told by ʿAbdullāh ibn Salām",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_garden"
  },
  {
    "id": "miracles_century",
    "title": "A Hundred Years from Which Night?",
    "subtitle": "Reading Ibn ʿUmar and Jābir together",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_century"
  },
  {
    "id": "miracles_suffah",
    "title": "A Measure of Dates to Share",
    "subtitle": "Ṭalḥah remembers arriving in Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_suffah"
  },
  {
    "id": "miracles_daws",
    "title": "A Light on the Mountain Path",
    "subtitle": "Ṭufayl’s concern for the people of Daws",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_daws"
  },
  {
    "id": "miracles_lamps",
    "title": "When the Paths Separated",
    "subtitle": "Two companions walk home in the dark",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_lamps"
  },
  {
    "id": "miracles_meal",
    "title": "Two Accounts of Food",
    "subtitle": "Reading the closing comparison with care",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_meal"
  },
  {
    "id": "discourses_senses",
    "title": "Can an Ear See Colour?",
    "subtitle": "Choosing the right sense for a question",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_senses"
  },
  {
    "id": "discourses_table",
    "title": "Who Made the Table?",
    "subtitle": "From a visible surface to an unseen maker",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_table"
  },
  {
    "id": "discourses_experiment",
    "title": "What Can We Test?",
    "subtitle": "A question about science and revelation",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_experiment"
  },
  {
    "id": "discourses_judgement",
    "title": "Where Does Ijtihād Begin?",
    "subtitle": "How the speaker distinguishes different kinds of questions",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_judgement"
  },
  {
    "id": "discourses_moon",
    "title": "Looking Ahead from Rajab",
    "subtitle": "What a supplication asks for",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_moon"
  },
  {
    "id": "discourses_calendar",
    "title": "A Date on a Noticeboard",
    "subtitle": "What the accounts say about the Miʿrāj",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_calendar"
  },
  {
    "id": "discourses_fast",
    "title": "What Is Being Claimed About a Fast?",
    "subtitle": "Separating an action from a claim about its reward",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_fast"
  },
  {
    "id": "discourses_kindness",
    "title": "A Kind Way to Correct a Mistake",
    "subtitle": "The closing advice of the Rajab talk",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_kindness"
  },
  {
    "id": "discourses_guest",
    "title": "The Guest at the Door",
    "subtitle": "A picture of a passing intention",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_guest"
  },
  {
    "id": "discourses_company",
    "title": "The Same House Looked Different",
    "subtitle": "Ibn al-Mubārak and the habit of comparison",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_company"
  },
  {
    "id": "discourses_mills",
    "title": "Fifteen Years Between Visits",
    "subtitle": "A conversation with a mill owner",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_mills"
  },
  {
    "id": "discourses_envelope",
    "title": "A Small Envelope with a Job",
    "subtitle": "A family habit of giving",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_envelope"
  },
  {
    "id": "discourses_letter",
    "title": "A Letter That Was Thrown Away",
    "subtitle": "Can an unsuccessful recommendation still help teach something?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_letter"
  },
  {
    "id": "discourses_pressure",
    "title": "When Everyone Is Watching",
    "subtitle": "Why a public collection worried the speaker",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_pressure"
  },
  {
    "id": "discourses_conditions",
    "title": "Two Small Conditions in a Letter",
    "subtitle": "How to make room for an honest decision",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_conditions"
  },
  {
    "id": "discourses_choice",
    "title": "Was It Advice or a Command?",
    "subtitle": "The question Barīrah asked before deciding",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_choice"
  },
  {
    "id": "discourses_welcome",
    "title": "Before the Month Begins",
    "subtitle": "What does it mean to welcome Ramadan?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_welcome"
  },
  {
    "id": "discourses_fridge",
    "title": "The Closed Door",
    "subtitle": "What a private choice reveals about taqwā",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_fridge"
  },
  {
    "id": "discourses_habits",
    "title": "Three Things to Watch",
    "subtitle": "A month of practice with eyes, ears and speech",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_habits"
  },
  {
    "id": "discourses_anger",
    "title": "An Answer That Ends an Argument",
    "subtitle": "A reminder about speech while fasting",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_anger"
  },
  {
    "id": "discourses_work",
    "title": "Who Counts the Work at Home?",
    "subtitle": "Looking at the same task in two places",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_work"
  },
  {
    "id": "discourses_treasure",
    "title": "A Room Full of Treasure",
    "subtitle": "Why the owner could not buy a drink",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_treasure"
  },
  {
    "id": "discourses_care",
    "title": "What a Child Asks For",
    "subtitle": "A discussion of attention and affection",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_care"
  },
  {
    "id": "discourses_invitation",
    "title": "Was ʿĀʾishah Invited Too?",
    "subtitle": "What the host said and what the account leaves open",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_invitation"
  },
  {
    "id": "discourses_grief",
    "title": "Words for a Sad Day",
    "subtitle": "What Usmani learns from a father’s grief",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_grief"
  },
  {
    "id": "discourses_mina",
    "title": "Why Leave a Beloved Place?",
    "subtitle": "A pilgrim’s change of priorities",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_mina"
  },
  {
    "id": "discourses_visitor",
    "title": "Just as the Pen Touched the Page",
    "subtitle": "How a visitor interrupted a carefully planned day",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_visitor"
  },
  {
    "id": "discourses_thanks",
    "title": "A Grandfather’s Bedtime Habit",
    "subtitle": "How a small routine travelled across generations",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_thanks"
  },
  {
    "id": "discourses_food",
    "title": "Which Way Should the Meal Travel?",
    "subtitle": "A practical response to bereavement",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_food"
  },
  {
    "id": "discourses_tools",
    "title": "Is an Electric Fan a Religious Practice?",
    "subtitle": "Two meanings of the word innovation",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_tools"
  },
  {
    "id": "discourses_book",
    "title": "A Writer’s Prayer for Someone Else",
    "subtitle": "Distinguishing a chosen method from a claim of superiority",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_book"
  },
  {
    "id": "discourses_eid",
    "title": "Two Greetings After Eid",
    "subtitle": "What do the people exchanging a greeting believe about it?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_eid"
  },
  {
    "id": "times_editors",
    "title": "A Clue Beside a Poem",
    "subtitle": "The small details the editors added for readers",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_editors"
  },
  {
    "id": "times_path",
    "title": "Why Leave the Path Open?",
    "subtitle": "Two instructions at the sea",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_path"
  },
  {
    "id": "times_shore",
    "title": "A Sign for Those Who Followed",
    "subtitle": "What the text says about Pharaoh’s end",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_shore"
  },
  {
    "id": "times_seventy",
    "title": "Seventy at the Meeting",
    "subtitle": "A prayer in a moment of fear",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_seventy"
  },
  {
    "id": "times_mercy",
    "title": "A Prayer and Its Answer",
    "subtitle": "Following the change of speaker in Sūrah al-Aʿrāf",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_mercy"
  },
  {
    "id": "times_fairness",
    "title": "Which Judge Is Wise?",
    "subtitle": "Questions about judgement and learning",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "times_fairness"
  },
  {
    "id": "times_sparrow",
    "title": "A Sparrow on the Boat",
    "subtitle": "What a bird’s beak could hold",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_sparrow"
  },
  {
    "id": "times_companion",
    "title": "A Traveller Gets a Name",
    "subtitle": "How Ibn Kathīr identifies Mūsā’s young companion",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_companion"
  },
  {
    "id": "times_green",
    "title": "Where the Ground Turned Green",
    "subtitle": "A name, a report and a verse",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_green"
  },
  {
    "id": "times_thousands",
    "title": "Why Did Thousands Leave Home?",
    "subtitle": "Reading a brief verse alongside a longer account",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_thousands"
  },
  {
    "id": "times_chest",
    "title": "A Sign of Ṭālūt’s Kingship",
    "subtitle": "The chest and what it carried",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_chest"
  },
  {
    "id": "times_hands",
    "title": "A King’s Own Earnings",
    "subtitle": "Two ways the chapter speaks of hands",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_hands"
  },
  {
    "id": "times_night",
    "title": "The Last Part of Dāwūd’s Night",
    "subtitle": "How a report describes rest, prayer and fasting",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "times_night"
  },
  {
    "id": "times_wind",
    "title": "What Sulaymān Asked For First",
    "subtitle": "A prayer before a remarkable gift",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_wind"
  },
  {
    "id": "times_return",
    "title": "A City with People in Its Streets Again",
    "subtitle": "An account of rebuilding Jerusalem",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_return"
  },
  {
    "id": "times_peace",
    "title": "Three Days, Two Voices",
    "subtitle": "A comparison inside Sūrah Maryam",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_peace"
  },
  {
    "id": "times_screen",
    "title": "On the Other Side of the Screen",
    "subtitle": "Maryam asks for protection and receives news",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_screen"
  },
  {
    "id": "times_dust",
    "title": "Why Mention Ādam Here?",
    "subtitle": "How one account helps explain another",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_dust"
  },
  {
    "id": "times_scriptures",
    "title": "What Can a Timeline Show?",
    "subtitle": "Reading a report beside a verse about Ramadan",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_scriptures"
  },
  {
    "id": "times_brothers",
    "title": "Brothers with One Message",
    "subtitle": "How Ibn Kathīr explains a family comparison",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_brothers"
  },
  {
    "id": "times_sunset",
    "title": "Sunset at the Water’s Edge",
    "subtitle": "What Dhul-Qarnayn saw from the shore",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_sunset"
  },
  {
    "id": "times_tomorrow",
    "title": "A Promise About Tomorrow",
    "subtitle": "Remembering Allah when making plans",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "times_tomorrow"
  },
  {
    "id": "times_discovery",
    "title": "Why Were the Sleepers Found?",
    "subtitle": "What the people learnt from the cave",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_discovery"
  },
  {
    "id": "times_gifts",
    "title": "An Offer from the King’s Court",
    "subtitle": "A boy explains where healing comes from",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_gifts"
  },
  {
    "id": "times_jurayj",
    "title": "The Walls Jurayj Asked For",
    "subtitle": "An accusation, an unexpected witness and an apology",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_jurayj"
  },
  {
    "id": "times_village",
    "title": "One Handspan Nearer",
    "subtitle": "A journey begun in repentance",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_village"
  },
  {
    "id": "times_animals",
    "title": "A Shoe, a Well and a Closed Door",
    "subtitle": "Two reports about caring for animals",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "times_animals"
  },
  {
    "id": "times_kings",
    "title": "The King Who Made Bricks",
    "subtitle": "Why another ruler came looking for him",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_kings"
  },
  {
    "id": "times_submission",
    "title": "Ibrāhīm’s Answer",
    "subtitle": "A shared word in two different passages",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_submission"
  },
  {
    "id": "times_tubba",
    "title": "The Advice Tubbaʿ Heard",
    "subtitle": "A ruler of Yemen changes his plans",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_tubba"
  },
  {
    "id": "times_elephant",
    "title": "The Elephant in a Poem",
    "subtitle": "Two ways of remembering an event",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_elephant"
  },
  {
    "id": "times_council",
    "title": "The Door Opposite the Mosque",
    "subtitle": "How Makkah’s meeting house was used",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_council"
  },
  {
    "id": "times_basins",
    "title": "Water Before Zamzam Was Found Again",
    "subtitle": "How a city provided for its visitors",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_basins"
  },
  {
    "id": "times_guest",
    "title": "As Welcome as the First Guest",
    "subtitle": "Reading a poem about hospitality",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "times_guest"
  },
  {
    "id": "times_verses",
    "title": "A Hundred Verses on a Journey",
    "subtitle": "How a listener encouraged a reciter",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_verses"
  },
  {
    "id": "times_zayd",
    "title": "A Promise to Care for a Child",
    "subtitle": "Two reports about Zayd ibn ʿAmr",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_zayd"
  },
  {
    "id": "atlas_contents",
    "title": "Two Ways into a Book",
    "subtitle": "Why the contents give maps a column of their own",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_contents"
  },
  {
    "id": "atlas_contours",
    "title": "Making Hills Appear on Paper",
    "subtitle": "What a survey, a line and an edition note can tell us",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_contours"
  },
  {
    "id": "atlas_hijaz",
    "title": "A Name for a Barrier",
    "subtitle": "A mountain range between two regions of Arabia",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_hijaz"
  },
  {
    "id": "atlas_bahrain",
    "title": "When Bahrain Covered More Ground",
    "subtitle": "Why a place name can move across a map",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_bahrain"
  },
  {
    "id": "atlas_jazirah",
    "title": "An Island Without an Ocean",
    "subtitle": "How two rivers gave a region its name",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_jazirah"
  },
  {
    "id": "atlas_madain",
    "title": "Seven Cities Under One Name",
    "subtitle": "Reading both banks of the Tigris",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_madain"
  },
  {
    "id": "atlas_mosul",
    "title": "A Ruin and a Summer Capital",
    "subtitle": "Finding traces of two earlier cities",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_mosul"
  },
  {
    "id": "atlas_nishapur",
    "title": "A School in Nishapur",
    "subtitle": "A city of learning in historical Khorasan",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_nishapur"
  },
  {
    "id": "atlas_van",
    "title": "Orchards Beside a Salty Lake",
    "subtitle": "The towns and fields of eastern Anatolia",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_van"
  },
  {
    "id": "atlas_oxus",
    "title": "One River, Three Names",
    "subtitle": "Reading old and new labels in Central Asia",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_oxus"
  },
  {
    "id": "atlas_kabul",
    "title": "A Capital Changes Its Address",
    "subtitle": "Kabul’s river, roads and older spelling",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_kabul"
  },
  {
    "id": "atlas_bukhara",
    "title": "A Market and a Place to Rest",
    "subtitle": "How travellers left their mark near Bukhara",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_bukhara"
  },
  {
    "id": "atlas_damascus",
    "title": "Below Mount Qasiyun",
    "subtitle": "Looking for evidence of early life in Damascus",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_damascus"
  },
  {
    "id": "atlas_jordan",
    "title": "Two Rivers Going Different Ways",
    "subtitle": "Following the Jordan and al-ʿAsi through low ground",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_jordan"
  },
  {
    "id": "atlas_byblos",
    "title": "Two Towns with Two Names Each",
    "subtitle": "Following the Lebanese coast through the atlas notes",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_byblos"
  },
  {
    "id": "atlas_arish",
    "title": "White Sand and Date Palms",
    "subtitle": "Clues to a town on the coast of Sinai",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_arish"
  },
  {
    "id": "atlas_delta",
    "title": "A Letter at the Mouth of the Nile",
    "subtitle": "How the shape of a river became a geographical word",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_delta"
  },
  {
    "id": "atlas_fustat",
    "title": "The Tent People Used for Directions",
    "subtitle": "How a local landmark became a city name",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_fustat"
  },
  {
    "id": "atlas_fezzan",
    "title": "Two Photographs of Libya",
    "subtitle": "A city by the sea and a spring in the Sahara",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_fezzan"
  },
  {
    "id": "atlas_maghrib",
    "title": "How Wide Is the Maghrib?",
    "subtitle": "Three regional labels and a narrower use of one name",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_maghrib"
  },
  {
    "id": "atlas_gibraltar",
    "title": "The Rock That Named a Strait",
    "subtitle": "Following a name from land to water",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_gibraltar"
  },
  {
    "id": "atlas_cordoba",
    "title": "Palm Trees Made of Stone",
    "subtitle": "How a poet pictured the Great Mosque of Córdoba",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_cordoba"
  },
  {
    "id": "atlas_stones",
    "title": "A River of Stones",
    "subtitle": "What two cities called Guadalajara have in common",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_stones"
  },
  {
    "id": "atlas_mansura",
    "title": "When the Indus Changed Course",
    "subtitle": "Reading the story of a city through its water and books",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_mansura"
  },
  {
    "id": "atlas_crete",
    "title": "From Cyprus to Candia",
    "subtitle": "Two eastern islands and a capital with two names",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_crete"
  },
  {
    "id": "atlas_palermo",
    "title": "A Poet Looks Towards Sicily",
    "subtitle": "An island remembered from the deck of a ship",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_palermo"
  },
  {
    "id": "atlas_malta",
    "title": "Two Maps Side by Side",
    "subtitle": "How to tell Malta from the Balearic Islands",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_malta"
  },
  {
    "id": "atlas_idrisi",
    "title": "When South Is at the Top",
    "subtitle": "Learning to read al-Idrisi’s world",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_idrisi"
  },
  {
    "id": "atlas_bursa",
    "title": "Silk from the Mountain Slopes",
    "subtitle": "Two towns near the Sea of Marmara",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_bursa"
  },
  {
    "id": "atlas_bosphorus",
    "title": "A Sea Between Two Straits",
    "subtitle": "How three seas connect near Istanbul",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_bosphorus"
  },
  {
    "id": "atlas_edirne",
    "title": "An Emperor in a City Name",
    "subtitle": "Following Edirne and Plovdiv through old maps",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_edirne"
  },
  {
    "id": "atlas_azov",
    "title": "A City and a Sea Called Azov",
    "subtitle": "Fitting a delta, a peninsula and a strait together",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_azov"
  },
  {
    "id": "atlas_vizier",
    "title": "One Minister, Three Sultans",
    "subtitle": "How to follow a person through a change of reign",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_vizier"
  },
  {
    "id": "atlas_bornu",
    "title": "Lake Chad and an Island City",
    "subtitle": "Two African places on one page of the atlas",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_bornu"
  },
  {
    "id": "atlas_chronicle",
    "title": "The Letter That Arrived Too Soon",
    "subtitle": "How historians check dates when accounts disagree",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_chronicle"
  },
  {
    "id": "atlas_columns",
    "title": "Two Calendars, One Row",
    "subtitle": "Checking the columns and spotting a date that needs review",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_columns"
  },
  {
    "id": "atlas_aqiq",
    "title": "Saʿd’s Home in the Valley",
    "subtitle": "A small note opens a window onto life near Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_aqiq"
  },
  {
    "id": "atlas_benjamin",
    "title": "A Letter for Benjamin",
    "subtitle": "How a promise reached a community in Egypt",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_benjamin"
  },
  {
    "id": "atlas_calendars",
    "title": "Which New Year Comes First?",
    "subtitle": "Two tables that start from different dates",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_calendars"
  },
  {
    "id": "atlas_measures",
    "title": "A Field, a Road and a Coin",
    "subtitle": "Choosing the right reference table at the end of the atlas",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_measures"
  },
  {
    "id": "guide_islam_quran",
    "title": "Finding Your Way Around the Qur’an",
    "subtitle": "A contents page and a child’s dream",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "islam_quran"
  },
  {
    "id": "guide_islam_hadith",
    "title": "Who Passed On the Message?",
    "subtitle": "Learning the parts of a hadith",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "islam_hadith"
  },
  {
    "id": "guide_last_prophet_muhammad",
    "title": "From Makkah to Madinah",
    "subtitle": "People and places from the Prophet’s life",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "topicGuide": true,
    "questionCount": 13,
    "bankId": "last_prophet_muhammad"
  },
  {
    "id": "guide_seerah",
    "title": "A Timeline of the Seerah",
    "subtitle": "Putting people and events in their setting",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "seerah"
  },
  {
    "id": "guide_prophet_battles",
    "title": "Loss, Agreements and Reconciliation",
    "subtitle": "Events remembered in the Madinan years",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "prophet_battles"
  },
  {
    "id": "guide_islam_fiqh",
    "title": "Words Used in Worship",
    "subtitle": "Understanding fiqh, permission and preparation for prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "islam_fiqh"
  },
  {
    "id": "guide_companions",
    "title": "Names the Companions Carried",
    "subtitle": "A title, a responsibility and a memory",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "companions"
  },
  {
    "id": "guide_ummahat_al_muminin",
    "title": "Women in the Prophet’s Household",
    "subtitle": "Names, family ties and the advice of Umm Salamah",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "topicGuide": true,
    "questionCount": 12,
    "bankId": "ummahat_al_muminin"
  },
  {
    "id": "guide_islamic_history",
    "title": "A Letter and a Promise to Return",
    "subtitle": "How historical records mark time",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "islamic_history"
  },
  {
    "id": "guide_prophets",
    "title": "What the Prophets Were Given",
    "subtitle": "Knowledge, family service and patience",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "prophets"
  },
  {
    "id": "guide_iblis_rebellion",
    "title": "The Refusal of Iblis",
    "subtitle": "A command, a request and a warning",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "iblis_rebellion"
  },
  {
    "id": "guide_early_days_prophets",
    "title": "Reading Early Days with Care",
    "subtitle": "Nine short readings from creation to Yunus",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "topicGuide": true,
    "questionCount": 63,
    "bankId": "early_days_prophets"
  },
  {
    "id": "guide_idris_ibrahim",
    "title": "Idris and Ibrahim in the Sources",
    "subtitle": "How a name or location enters an account",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "idris_ibrahim"
  },
  {
    "id": "guide_ishaq_yaqub_yusuf",
    "title": "From Yusuf’s Dream to the Storehouses",
    "subtitle": "Following the clues in a family story",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "topicGuide": true,
    "questionCount": 16,
    "bankId": "ishaq_yaqub_yusuf"
  },
  {
    "id": "guide_musa",
    "title": "Musa and the People at the Water",
    "subtitle": "Signs in Egypt, at the sea and in the wilderness",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "musa"
  },
  {
    "id": "guide_ilyas_kifl_yusha_samuel_dawud_sulaiman",
    "title": "From Ilyas to Sulaiman",
    "subtitle": "Names, leadership and knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "ilyas_kifl_yusha_samuel_dawud_sulaiman"
  },
  {
    "id": "guide_islam_worship",
    "title": "A Day, a Month and a Pilgrimage",
    "subtitle": "Time and direction in worship",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "islam_worship"
  },
  {
    "id": "guide_islam_manners",
    "title": "Peace at the Door",
    "subtitle": "Putting a greeting, a kind word and a trust into practice",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "topicGuide": true,
    "questionCount": 10,
    "bankId": "islam_manners"
  },
  {
    "id": "luqman_more_pencils",
    "title": "Two Pencils and a Missing Difference",
    "subtitle": "What to do when the words on a page surprise you",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_more_pencils"
  },
  {
    "id": "luqman_more_labels",
    "title": "Before the Parcels Leave",
    "subtitle": "A promise, a favour and a clock that keeps ticking",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_more_labels"
  },
  {
    "id": "luqman_more_sound",
    "title": "The Voice Behind the Curtain",
    "subtitle": "What can we learn about a job we did not choose?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_more_sound"
  },
  {
    "id": "luqman_more_scorecard",
    "title": "The Boy Who Bought the Paint",
    "subtitle": "Can a kind gift change what a witness saw?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "luqman_more_scorecard"
  },
  {
    "id": "luqman_more_register",
    "title": "A Kind Way to Say No",
    "subtitle": "Gratitude, family ties and an honest answer",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "luqman_more_register"
  },
  {
    "id": "luqman_more_caption",
    "title": "The Caption Under the Picture",
    "subtitle": "What can a storyteller put in a speech bubble?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "luqman_more_caption"
  },
  {
    "id": "luqman_more_kites",
    "title": "The Kite That Flew on Sunday",
    "subtitle": "How trust in Allah can guide what we do after a setback",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "luqman_more_kites"
  },
  {
    "id": "luqman_more_train",
    "title": "One Ticket to the Kitchen",
    "subtitle": "How a grown-up can join a game and still help at home",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "luqman_more_train"
  },
  {
    "id": "miracles_more_barakah",
    "title": "A Life Across Two Migrations",
    "subtitle": "The family behind the name Umm Ayman",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_barakah"
  },
  {
    "id": "miracles_more_salma",
    "title": "Two Names Beside Each Other",
    "subtitle": "How a few letters help a reader tell two people apart",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_salma"
  },
  {
    "id": "miracles_more_vineyard",
    "title": "Anas Looks Back",
    "subtitle": "A family’s memories and the way Anas prayed",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_vineyard"
  },
  {
    "id": "miracles_more_bilal",
    "title": "Bilāl’s Other Responsibility",
    "subtitle": "A familiar voice and a quieter duty",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_bilal"
  },
  {
    "id": "miracles_more_reciter",
    "title": "Who Wrote When Ubayy Was Away?",
    "subtitle": "A statement about being first needs a place",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_reciter"
  },
  {
    "id": "miracles_more_house",
    "title": "One House in Two Life Stories",
    "subtitle": "How a place can link two biographies",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_house"
  },
  {
    "id": "miracles_more_notes",
    "title": "A Spokesman Takes Up a Pen",
    "subtitle": "What visitors could carry home after a meeting",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_notes"
  },
  {
    "id": "miracles_more_keeper",
    "title": "A Ring in Someone’s Care",
    "subtitle": "Muʿayqīb and the objects entrusted to him",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_keeper"
  },
  {
    "id": "miracles_more_courtesy",
    "title": "A Guest at the Table",
    "subtitle": "How much needs to be said?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_courtesy"
  },
  {
    "id": "miracles_more_wind",
    "title": "How Far Can a Gift Reach?",
    "subtitle": "Ibn ʿAbbās remembers Ramadan",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_wind"
  },
  {
    "id": "miracles_more_bundle",
    "title": "What al-ʿAbbās Could Carry",
    "subtitle": "A gift in the mosque and an estimate on the page",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_bundle"
  },
  {
    "id": "miracles_more_morning",
    "title": "A Prayer for the Giver",
    "subtitle": "What two angels ask Allah each morning",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_morning"
  },
  {
    "id": "miracles_more_laban",
    "title": "The Last Two at the Pot",
    "subtitle": "Abū Hurayrah serves the guests before taking a drink",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_laban"
  },
  {
    "id": "miracles_more_flock",
    "title": "A Young Shepherd’s Answer",
    "subtitle": "Ibn Masʿūd remembers a trust and a question",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_flock"
  },
  {
    "id": "miracles_more_peg",
    "title": "Did the Gift Arrive?",
    "subtitle": "Why Umm Sulaym went to check a delivery",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_peg"
  },
  {
    "id": "miracles_more_measures",
    "title": "Two Tellings of the Barley",
    "subtitle": "Reading two passages from Jābir side by side",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_measures"
  },
  {
    "id": "miracles_more_bowl",
    "title": "The Guests Who Waited",
    "subtitle": "Two descriptions of food that lasted",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_bowl"
  },
  {
    "id": "miracles_more_portion",
    "title": "Counting Everyone at Lunch",
    "subtitle": "How the people who missed a serving were remembered",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_portion"
  },
  {
    "id": "miracles_more_sack",
    "title": "A Sack on a Journey",
    "subtitle": "Abū Hurayrah’s travelling provisions",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_sack"
  },
  {
    "id": "miracles_more_key",
    "title": "The Last Visitors in Line",
    "subtitle": "What a visitor saw from near the end of the line",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "miracles_more_key"
  },
  {
    "id": "hearts_more_tent",
    "title": "Who Would Bring the News?",
    "subtitle": "The morning al-Mughīrah had the camels",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_tent"
  },
  {
    "id": "hearts_more_news",
    "title": "Two Replies to Good News",
    "subtitle": "Why a familiar exchange appears under two headings",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_news"
  },
  {
    "id": "hearts_more_voices",
    "title": "When the Conversation Grew Louder",
    "subtitle": "Two proposals about the riders of Banū Tamīm",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_voices"
  },
  {
    "id": "hearts_more_lesson",
    "title": "A Lesson to Carry Home",
    "subtitle": "A request from ʿAbd al-Qays",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_lesson"
  },
  {
    "id": "hearts_more_promise",
    "title": "A Promise Remembered",
    "subtitle": "What Jābir recalled when the money arrived",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_promise"
  },
  {
    "id": "hearts_more_seat",
    "title": "Room for Wāʾil",
    "subtitle": "A visitor from a family of rulers",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_seat"
  },
  {
    "id": "hearts_more_well",
    "title": "Why Families Had to Scatter",
    "subtitle": "A community describes a problem that returned every summer",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_well"
  },
  {
    "id": "hearts_more_doorway",
    "title": "On Either Side of a Doorway",
    "subtitle": "A visitor remembers walking in and walking out",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_doorway"
  },
  {
    "id": "hearts_more_visitors",
    "title": "Two Groups of Guests",
    "subtitle": "Bilāl’s part in two visits",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_visitors"
  },
  {
    "id": "hearts_more_friend",
    "title": "A Familiar Face in Madinah",
    "subtitle": "A meeting between Jabbār and Kaʿb",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_friend"
  },
  {
    "id": "hearts_more_family",
    "title": "What a Father Remembered",
    "subtitle": "A son’s care and a sister’s help",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_family"
  },
  {
    "id": "hearts_more_speech",
    "title": "A Visitor Who Knew Poetry",
    "subtitle": "What Qays told Banū Sulaym",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_speech"
  },
  {
    "id": "hearts_more_greeting",
    "title": "The Riders Who Sat Down",
    "subtitle": "A moment during an address",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_greeting"
  },
  {
    "id": "hearts_more_teacher",
    "title": "After the Visitors Left",
    "subtitle": "The next chapter for Banū al-Ḥārith ibn Kaʿb",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_teacher"
  },
  {
    "id": "hearts_more_letters",
    "title": "Messages on the Road to Yemen",
    "subtitle": "What al-Barāʾ saw when ʿAlī met Hamdān",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_letters"
  },
  {
    "id": "hearts_more_luggage",
    "title": "A Caravan That Brought Back a Memory",
    "subtitle": "A pack saddle, leather bags and rope reins",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_luggage"
  },
  {
    "id": "hearts_more_landmarks",
    "title": "A Prayer Place Changed by Rain",
    "subtitle": "How Sālim remembered stops along a journey",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_landmarks"
  },
  {
    "id": "hearts_more_stone",
    "title": "Following a Remembered Example",
    "subtitle": "Two explanations from ʿUmar during ṭawāf",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_stone"
  },
  {
    "id": "hearts_more_view",
    "title": "How Could the Crowd See?",
    "subtitle": "Ibn ʿAbbās explains a moment between Ṣafā and Marwah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_view"
  },
  {
    "id": "hearts_more_road",
    "title": "Two Voices on One Road",
    "subtitle": "Anas remembers a journey with the Prophet ﷺ",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_road"
  },
  {
    "id": "hearts_more_night",
    "title": "Before the Crowds Moved",
    "subtitle": "Two recollections from Muzdalifah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_night"
  },
  {
    "id": "hearts_more_listeners",
    "title": "The Listeners Beyond the Crowd",
    "subtitle": "A pause in the address on the Day of Sacrifice",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_listeners"
  },
  {
    "id": "hearts_more_water",
    "title": "A Task Worth Protecting",
    "subtitle": "Two ways of helping the people who served pilgrims",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_water"
  },
  {
    "id": "hearts_more_camp",
    "title": "Why Stop in This Valley?",
    "subtitle": "Different explanations for the stop after Minā",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "hearts_more_camp"
  },
  {
    "id": "sirah_more_king",
    "title": "The King They Prayed For",
    "subtitle": "A name, a title and a gathering for prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_king"
  },
  {
    "id": "sirah_more_honour",
    "title": "A Welcome Returned",
    "subtitle": "The day the Prophet ﷺ wished to serve his guests himself",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_honour"
  },
  {
    "id": "sirah_more_goodbye",
    "title": "A Surprising Goodbye",
    "subtitle": "Umm ʿAbd Allāh remembers an unexpected exchange",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_goodbye"
  },
  {
    "id": "sirah_more_cargo",
    "title": "What Would You Pack for Life’s Journey?",
    "subtitle": "An image from a poem attributed to al-Aʿshā",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_cargo"
  },
  {
    "id": "sirah_more_cups",
    "title": "What Stayed the Same in the Telling?",
    "subtitle": "Two descriptions of a choice on the Night Journey",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_cups"
  },
  {
    "id": "sirah_more_sisters",
    "title": "A Familiar Sound at the Door",
    "subtitle": "Two moments remembered in the story of Khadījah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_sisters"
  },
  {
    "id": "sirah_more_camps",
    "title": "The Boy Who Asked His Father",
    "subtitle": "Two speakers at the camps of Minā",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_camps"
  },
  {
    "id": "sirah_more_visitor",
    "title": "The Young Man Who Spoke Up",
    "subtitle": "A conversation with Iyās ibn Muʿādh",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_visitor"
  },
  {
    "id": "sirah_more_poet",
    "title": "How Did They Find Each Other?",
    "subtitle": "An introduction that Kaʿb ibn Mālik never forgot",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_poet"
  },
  {
    "id": "sirah_more_namesakes",
    "title": "Finding Two Women in a Long List",
    "subtitle": "Two ways of naming each participant at al-ʿAqabah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_namesakes"
  },
  {
    "id": "sirah_more_letter",
    "title": "A Letter Read More Than Once",
    "subtitle": "How Hishām came to see himself in a passage",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_letter"
  },
  {
    "id": "sirah_more_profit",
    "title": "A Different Kind of Profit",
    "subtitle": "What Ṣuhayb was willing to leave behind",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_profit"
  },
  {
    "id": "sirah_more_tents",
    "title": "A Poem Heard in Makkah",
    "subtitle": "What Asmāʾ learnt from a travelling song",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_tents"
  },
  {
    "id": "sirah_more_guides",
    "title": "Two Men Given a Fresh Start",
    "subtitle": "Saʿd’s story about a meeting on the road",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_guides"
  },
  {
    "id": "sirah_more_houses",
    "title": "Why Two Houses Appear in the Story",
    "subtitle": "Lodging, visiting and a late arrival in Qubāʾ",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_houses"
  },
  {
    "id": "sirah_more_girls",
    "title": "A Song for a New Neighbour",
    "subtitle": "A greeting from the girls of Banū al-Najjār",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_girls"
  },
  {
    "id": "sirah_more_tree",
    "title": "News from the Top of a Palm",
    "subtitle": "ʿAbdullāh ibn Salām hears of the Prophet’s arrival",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_tree"
  },
  {
    "id": "sirah_more_work",
    "title": "Words to Work By",
    "subtitle": "Listening to a chant at the building site",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_work"
  },
  {
    "id": "sirah_more_asad",
    "title": "Who Would Follow Asʿad?",
    "subtitle": "A community asks for a new leader",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_asad"
  },
  {
    "id": "sirah_more_roof",
    "title": "Before the Call at Dawn",
    "subtitle": "A neighbour remembers Bilāl’s morning routine",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_roof"
  },
  {
    "id": "sirah_more_earlier",
    "title": "What About the Earlier Prayers?",
    "subtitle": "How Ibn Kathīr reads two verses about the qiblah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_earlier"
  },
  {
    "id": "sirah_more_feast",
    "title": "Giving Before the Celebration",
    "subtitle": "A notice about the end of Ramadan in 2 AH",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_feast"
  },
  {
    "id": "sirah_more_carpet",
    "title": "Why Was the Carpet Missing?",
    "subtitle": "Jaʿfar notices a change in the king’s appearance",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_carpet"
  },
  {
    "id": "sirah_more_reception",
    "title": "Preparing for a Wedding Feast",
    "subtitle": "How ʿAlī planned to pay for a celebration",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sirah_more_reception"
  },
  {
    "id": "discourses_more_scale",
    "title": "The Jeweller’s Broken Scale",
    "subtitle": "A comparison Usmani borrows from Ibn Khaldūn",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_scale"
  },
  {
    "id": "discourses_more_record",
    "title": "The Missing Entry",
    "subtitle": "A computer, a library and a question about knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_record"
  },
  {
    "id": "discourses_more_honour",
    "title": "A Night Remembered",
    "subtitle": "Two questions about the Miʿrāj",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_more_honour"
  },
  {
    "id": "discourses_more_custom",
    "title": "Who Is Missing from the Gathering?",
    "subtitle": "How an invitation can turn into a test of belonging",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_custom"
  },
  {
    "id": "discourses_more_hotel",
    "title": "A Pocket Full of Riyals",
    "subtitle": "The traveller who thought he had planned enough",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_hotel"
  },
  {
    "id": "discourses_more_prize",
    "title": "The Invitation That Never Arrived",
    "subtitle": "A question a teacher put to himself after Fajr",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_prize"
  },
  {
    "id": "discourses_more_gifts",
    "title": "Two Gifts on the Same Table",
    "subtitle": "Two donors and a question the display cannot answer",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_gifts"
  },
  {
    "id": "discourses_more_favour",
    "title": "Does a Favour Create a Debt?",
    "subtitle": "What the person who speaks up can hope for",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_favour"
  },
  {
    "id": "discourses_more_hearing",
    "title": "The Other Side of the Story",
    "subtitle": "Why Usmani asks both people to be present",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_more_hearing"
  },
  {
    "id": "discourses_more_window",
    "title": "Why Is the Room Still Warm?",
    "subtitle": "Usmani’s air conditioner example",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_more_window"
  },
  {
    "id": "discourses_more_market",
    "title": "The Boxes Behind the Counter",
    "subtitle": "A question about fair dealing in Ramadan",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_market"
  },
  {
    "id": "discourses_more_morning",
    "title": "A Few Minutes Before Suḥūr",
    "subtitle": "Finding time for voluntary worship in Ramadan",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_more_morning"
  },
  {
    "id": "discourses_more_home",
    "title": "Before the Flour Was Ready",
    "subtitle": "The work behind an ordinary family meal",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_home"
  },
  {
    "id": "discourses_more_circle",
    "title": "A Place to Meet After School",
    "subtitle": "Advice Usmani remembered from his father",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_circle"
  },
  {
    "id": "discourses_more_ease",
    "title": "Which Path Takes More Effort?",
    "subtitle": "Choosing between two good ways to do a job",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_more_ease"
  },
  {
    "id": "discourses_more_bedside",
    "title": "A Different Kind of Evening",
    "subtitle": "When someone needs care at the usual time for recitation",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_bedside"
  },
  {
    "id": "discourses_more_water",
    "title": "The First Sip",
    "subtitle": "A teacher’s advice about noticing a blessing",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_more_water"
  },
  {
    "id": "discourses_more_gesture",
    "title": "A Gesture in a Sermon",
    "subtitle": "A small space and a large question about time",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "discourses_more_gesture"
  },
  {
    "id": "discourses_more_example",
    "title": "After the Speech",
    "subtitle": "What listeners notice when the talk is over",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "discourses_more_example"
  },
  {
    "id": "discourses_more_meeting",
    "title": "If the Meeting Moves to Saturday",
    "subtitle": "A regular study circle and a change of room",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "discourses_more_meeting"
  },
  {
    "id": "shamail_more_cloth",
    "title": "Three Memories of Cloth",
    "subtitle": "How much can we tell from a colour?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_more_cloth"
  },
  {
    "id": "shamail_more_cushion",
    "title": "Two Accounts of Leaning Back",
    "subtitle": "A small detail changes the question",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_more_cushion"
  },
  {
    "id": "shamail_more_bread",
    "title": "What Umm Hāniʾ Could Offer",
    "subtitle": "A guest asks what there is to eat",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_bread"
  },
  {
    "id": "shamail_more_guest",
    "title": "The Guest Who Stepped Back",
    "subtitle": "Abū Mūsā noticed a movement at the table",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_guest"
  },
  {
    "id": "shamail_more_breakfast",
    "title": "What Was in the House That Morning?",
    "subtitle": "Two exchanges that ʿĀʾishah remembered",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_more_breakfast"
  },
  {
    "id": "shamail_more_remember",
    "title": "Halfway Through a Meal",
    "subtitle": "What if someone remembers after the first bite?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_remember"
  },
  {
    "id": "shamail_more_milk",
    "title": "Whose Turn Comes Next?",
    "subtitle": "A choice at Maymūnah’s home",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_milk"
  },
  {
    "id": "shamail_more_jug",
    "title": "The Jug at al-Raḥbah",
    "subtitle": "Two companions teach through ordinary actions",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_more_jug"
  },
  {
    "id": "shamail_more_ride",
    "title": "Why Did the Rider Laugh?",
    "subtitle": "A question ʿAlī had once asked himself",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_more_ride"
  },
  {
    "id": "shamail_more_market",
    "title": "An Encounter in the Market",
    "subtitle": "How a joke ended with reassurance for Zāhir",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_market"
  },
  {
    "id": "shamail_more_poet",
    "title": "A Place for a Poet",
    "subtitle": "Two ways that verse entered a conversation",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "shamail_more_poet"
  },
  {
    "id": "shamail_more_watch",
    "title": "Zayd Watches a Night Prayer",
    "subtitle": "What Zayd noticed from close by",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_more_watch"
  },
  {
    "id": "shamail_more_seated",
    "title": "When the Reciter Stood Up",
    "subtitle": "What two listeners remembered about recitation in prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_more_seated"
  },
  {
    "id": "shamail_more_dawn",
    "title": "The Two Cycles Ibn ʿUmar Heard About",
    "subtitle": "How a companion made room for someone else’s memory",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_more_dawn"
  },
  {
    "id": "shamail_more_month",
    "title": "Two Questions About a Month",
    "subtitle": "What the follow-up question uncovered",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "shamail_more_month"
  },
  {
    "id": "shamail_more_voice",
    "title": "Two Memories of Recitation",
    "subtitle": "What two listeners remembered of the recitation",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "shamail_more_voice"
  },
  {
    "id": "shamail_more_welcome",
    "title": "When the Companions Stayed Seated",
    "subtitle": "Anas explains a greeting that visitors might misunderstand",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_welcome"
  },
  {
    "id": "shamail_more_service",
    "title": "What Anas Never Heard",
    "subtitle": "What Anas remembered about mistakes and unfinished tasks",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_service"
  },
  {
    "id": "shamail_more_door",
    "title": "The Visitor at the Door",
    "subtitle": "ʿĀʾishah notices a change in tone",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_door"
  },
  {
    "id": "shamail_more_tray",
    "title": "A Tray for the Prophet",
    "subtitle": "A visitor remembers a gift going both ways",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "shamail_more_tray"
  },
  {
    "id": "early_more_edition",
    "title": "The Book Before the Book",
    "subtitle": "Two prefaces tell the story of a shorter history",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "early_more_edition"
  },
  {
    "id": "early_more_sermon",
    "title": "A Day of Listening",
    "subtitle": "Prayers mark the pauses in two memories",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_more_sermon"
  },
  {
    "id": "early_more_pasture",
    "title": "What Follows the Rain?",
    "subtitle": "Following the water through two passages",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_more_pasture"
  },
  {
    "id": "early_more_rivers",
    "title": "Where Does the List End?",
    "subtitle": "A writer stops describing maps and starts counting gifts",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_more_rivers"
  },
  {
    "id": "early_more_eclipse",
    "title": "When the Light Changes",
    "subtitle": "A sermon about what people see in the sky",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "early_more_eclipse"
  },
  {
    "id": "early_more_horizon",
    "title": "Two Questions About Jibrīl",
    "subtitle": "What Masrūq learned from someone who had asked before",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_more_horizon"
  },
  {
    "id": "early_more_help",
    "title": "The Road to a Study Circle",
    "subtitle": "What happens on the way to learning",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "early_more_help"
  },
  {
    "id": "early_more_anger",
    "title": "When Voices Rose",
    "subtitle": "A witness remembers a quarrel and a moment to pause",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "early_more_anger"
  },
  {
    "id": "early_more_home",
    "title": "At the Door and at the Table",
    "subtitle": "Small moments of remembrance around the house",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "early_more_home"
  },
  {
    "id": "early_more_debate",
    "title": "What Was Mūsā Asking Ādam?",
    "subtitle": "A conversation followed by several explanations",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_more_debate"
  },
  {
    "id": "early_more_fruit",
    "title": "The Errand of Ādam’s Sons",
    "subtitle": "An old man speaking in Madinah and a search long ago",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_more_fruit"
  },
  {
    "id": "early_more_word",
    "title": "How Long Is a Qarn?",
    "subtitle": "The word that changes a calculation",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "early_more_word"
  },
  {
    "id": "early_more_worth",
    "title": "What the Leaders Could See",
    "subtitle": "How Nūḥ answered a judgement about his followers",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_more_worth"
  },
  {
    "id": "early_more_thanks",
    "title": "Three Ways to Say Thank You",
    "subtitle": "Why a poet appears in the chapter about Nūḥ",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "early_more_thanks"
  },
  {
    "id": "early_more_heights",
    "title": "Buildings on the Heights",
    "subtitle": "Hūd asks why a building is there",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_more_heights"
  },
  {
    "id": "early_more_orchard",
    "title": "Beyond the Garden Walls",
    "subtitle": "Ṣāliḥ asks how secure a good harvest can make a town",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_more_orchard"
  },
  {
    "id": "early_more_stone",
    "title": "As the Walls Grew Taller",
    "subtitle": "An object that mattered to builders and worshippers",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "early_more_stone"
  },
  {
    "id": "early_more_design",
    "title": "A Question About the Foundations",
    "subtitle": "Why ʿĀʾishah wondered about rebuilding the Kaʿbah",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_more_design"
  },
  {
    "id": "early_more_honour",
    "title": "What Did the Questioner Mean?",
    "subtitle": "One question about honour receives three answers",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "early_more_honour"
  },
  {
    "id": "early_more_near",
    "title": "How Far Away Is a Warning?",
    "subtitle": "Shuʿayb brings an earlier community close to his listeners",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_more_near"
  },
  {
    "id": "early_more_shirt",
    "title": "What the Brothers Brought Home",
    "subtitle": "A story, a piece of clothing and a father’s doubts",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_more_shirt"
  },
  {
    "id": "early_more_scent",
    "title": "Before the Messenger Arrived",
    "subtitle": "Yaʿqūb notices something before the news reaches him",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_more_scent"
  },
  {
    "id": "early_more_visitors",
    "title": "The Two Visitors",
    "subtitle": "A question one friend asked another",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "early_more_visitors"
  },
  {
    "id": "early_more_darkness",
    "title": "From the Depths to the Shore",
    "subtitle": "The settings on either side of Yūnus’s prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "early_more_darkness"
  },
  {
    "id": "times_more_answer",
    "title": "Which Term Did He Complete?",
    "subtitle": "A question travels from al-Ḥīrah to Ibn ʿAbbās",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_more_answer"
  },
  {
    "id": "times_more_meeting",
    "title": "Why Choose a Festival?",
    "subtitle": "A place where everyone could see",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "times_more_meeting"
  },
  {
    "id": "times_more_rich",
    "title": "When Is Someone Rich?",
    "subtitle": "Two questions about what a person possesses",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "times_more_rich"
  },
  {
    "id": "times_more_learn",
    "title": "A Question After a Sermon",
    "subtitle": "A speaker becomes a student",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_more_learn"
  },
  {
    "id": "times_more_names",
    "title": "How Many Names Can One Man Have?",
    "subtitle": "Following the evidence about al-Khiḍr",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_more_names"
  },
  {
    "id": "times_more_prayer",
    "title": "A Prayer Beyond the River",
    "subtitle": "What changed after Ṭālūt’s people crossed?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_more_prayer"
  },
  {
    "id": "times_more_voice",
    "title": "Before the Ride Was Ready",
    "subtitle": "Two memories of the gift of recitation",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_more_voice"
  },
  {
    "id": "times_more_basin",
    "title": "A Meal on a Grand Scale",
    "subtitle": "What size is a bowl that looks like a pool?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_more_basin"
  },
  {
    "id": "times_more_age",
    "title": "A Poet Looks at the Dawn",
    "subtitle": "Grey hair, morning light and a dry branch",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_more_age"
  },
  {
    "id": "times_more_name",
    "title": "A Question in Najrān",
    "subtitle": "Why an old name puzzled a group of listeners",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_more_name"
  },
  {
    "id": "times_more_waves",
    "title": "A House on a Wave",
    "subtitle": "Three pictures of wanting more",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "times_more_waves"
  },
  {
    "id": "times_more_teach",
    "title": "When Is a Learner Ready?",
    "subtitle": "A teacher has two decisions to make",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "times_more_teach"
  },
  {
    "id": "times_more_kind",
    "title": "The Ruler’s Reply",
    "subtitle": "The order of two promises",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_more_kind"
  },
  {
    "id": "times_more_threshold",
    "title": "The View from the Entrance",
    "subtitle": "Tracing the sunlight across the cave",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_more_threshold"
  },
  {
    "id": "times_more_garden",
    "title": "A Boast and a Pair of Empty Hands",
    "subtitle": "A conversation between two companions",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_more_garden"
  },
  {
    "id": "times_more_orchard",
    "title": "The Voice They Remembered",
    "subtitle": "What the garden owners said to one another",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_more_orchard"
  },
  {
    "id": "times_more_readers",
    "title": "Two Recitations",
    "subtitle": "When a familiar verse sounds different",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "times_more_readers"
  },
  {
    "id": "times_more_call",
    "title": "How Would People Know to Gather?",
    "subtitle": "Finding a signal the community would recognise",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "times_more_call"
  },
  {
    "id": "times_more_titles",
    "title": "When a Name Is a Title",
    "subtitle": "A question about Sabaʾ opens a discussion about rulers",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_more_titles"
  },
  {
    "id": "times_more_trees",
    "title": "The Changing Harvest",
    "subtitle": "Looking closely at what grew in Sabaʾ",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "times_more_trees"
  },
  {
    "id": "times_more_camels",
    "title": "An Unexpected Request",
    "subtitle": "A visitor sits down with Abrahah",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_more_camels"
  },
  {
    "id": "times_more_duties",
    "title": "Quṣayy’s Choice",
    "subtitle": "A father’s decision and a later agreement",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_more_duties"
  },
  {
    "id": "times_more_poets",
    "title": "Two Poets and a Purse",
    "subtitle": "What happens to money when you give it away?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_more_poets"
  },
  {
    "id": "times_more_table",
    "title": "An Invitation from the Rooftop",
    "subtitle": "How a poem changed a host’s menu",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "times_more_table"
  },
  {
    "id": "saadi_more_turn",
    "title": "The First Step Back",
    "subtitle": "What draws a person towards a wrong choice?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_more_turn"
  },
  {
    "id": "saadi_more_voice",
    "title": "Finding a Time to Be Heard",
    "subtitle": "How Nūḥ made room for different listeners",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_more_voice"
  },
  {
    "id": "saadi_more_gifts",
    "title": "What Did They Do with Their Gifts?",
    "subtitle": "Hūd’s people had more than impressive buildings",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "saadi_more_gifts"
  },
  {
    "id": "saadi_more_time",
    "title": "Time to Put Things Right",
    "subtitle": "A delay in the story of Ṣāliḥ",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_more_time"
  },
  {
    "id": "saadi_more_family",
    "title": "Three Gifts That Keep Giving",
    "subtitle": "How a prayer reaches across generations",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "saadi_more_family"
  },
  {
    "id": "saadi_more_guests",
    "title": "One Visit, Two Messages",
    "subtitle": "Why a chapter about Lūṭ pauses at Ibrāhīm’s home",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_more_guests"
  },
  {
    "id": "saadi_more_profit",
    "title": "What Is Left in the Till?",
    "subtitle": "Shuʿayb’s advice after a sale",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_more_profit"
  },
  {
    "id": "saadi_more_road",
    "title": "Which Way to Madyan?",
    "subtitle": "A traveller’s prayer and a student’s question",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_more_road"
  },
  {
    "id": "saadi_more_hire",
    "title": "Who Can Do the Job?",
    "subtitle": "Two things to check before handing over a task",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_more_hire"
  },
  {
    "id": "saadi_more_cry",
    "title": "From One Voice to Many",
    "subtitle": "How the account of Yūnus opens out",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "saadi_more_cry"
  },
  {
    "id": "saadi_more_strength",
    "title": "What Made Dāwūd Strong?",
    "subtitle": "A name to remember when hurtful words are spoken",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_more_strength"
  },
  {
    "id": "saadi_more_return",
    "title": "When a Favourite Activity Can Wait",
    "subtitle": "What to do when something enjoyable takes over",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "saadi_more_return"
  },
  {
    "id": "saadi_more_comfort",
    "title": "A Place Beside a Friend",
    "subtitle": "What can a story offer someone who is waiting?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_more_comfort"
  },
  {
    "id": "saadi_more_journey",
    "title": "Before the Journey Begins",
    "subtitle": "What a travelling companion needs to know",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_more_journey"
  },
  {
    "id": "saadi_more_wait",
    "title": "The Missing Reason",
    "subtitle": "Why it can be hard to wait for an explanation",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_more_wait"
  },
  {
    "id": "saadi_more_steadfast",
    "title": "What Maryam Believed",
    "subtitle": "Looking beyond the unusual events",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "saadi_more_steadfast"
  },
  {
    "id": "saadi_more_light",
    "title": "A Family Written in Light",
    "subtitle": "Why the lights in Yūsuf’s dream differ in size",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "saadi_more_light"
  },
  {
    "id": "saadi_more_load",
    "title": "How Much Can a Traveller Carry?",
    "subtitle": "Two questions at the storehouses of Egypt",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "saadi_more_load"
  },
  {
    "id": "saadi_more_thanks",
    "title": "Remembering the Harder Days",
    "subtitle": "What Yūsuf chose to remember at the reunion",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "saadi_more_thanks"
  },
  {
    "id": "saadi_more_refuge",
    "title": "When Fear Gave Way to Safety",
    "subtitle": "What changed outside the cave?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "saadi_more_refuge"
  },
  {
    "id": "atlas_more_coordinates",
    "title": "A Map Made from a List",
    "subtitle": "How al-Khwārizmī put thousands of places on a map",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_coordinates"
  },
  {
    "id": "atlas_more_market",
    "title": "A Morning in the Market",
    "subtitle": "What a caravan carried and what neighbours shared",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_market"
  },
  {
    "id": "atlas_more_hall",
    "title": "The Hall with an Open Side",
    "subtitle": "Drawing an īwān from a translator’s description",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_hall"
  },
  {
    "id": "atlas_more_hari",
    "title": "Following the Hari Rud",
    "subtitle": "A rug, a river and two towns a letter apart",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_hari"
  },
  {
    "id": "atlas_more_scholars",
    "title": "Two Places Called Juwayn",
    "subtitle": "How to choose between a district and a village",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_scholars"
  },
  {
    "id": "atlas_more_helmand",
    "title": "A River and a Scholar’s Home",
    "subtitle": "How the name Bust leads to a hadith scholar",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_helmand"
  },
  {
    "id": "atlas_more_oasis",
    "title": "A City in an Oasis",
    "subtitle": "Two journeys beginning in Damascus",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_oasis"
  },
  {
    "id": "atlas_more_move",
    "title": "When a Town Moves",
    "subtitle": "What a new lake can explain about an old name",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_move"
  },
  {
    "id": "atlas_more_canal",
    "title": "Water for the Fayyūm",
    "subtitle": "Following a branch of the Nile downhill",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_canal"
  },
  {
    "id": "atlas_more_kairouan",
    "title": "The Name Beside the Mosque",
    "subtitle": "A founder’s name and a later building project",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_kairouan"
  },
  {
    "id": "atlas_more_tower",
    "title": "A Ride up the Giralda",
    "subtitle": "Why a muezzin might climb a tower on horseback",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_tower"
  },
  {
    "id": "atlas_more_makran",
    "title": "Two Names for a Coast",
    "subtitle": "Reading a caption beside a traveller’s account",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_makran"
  },
  {
    "id": "atlas_more_sea",
    "title": "Which Sea Did the Writer Mean?",
    "subtitle": "Drawing the edges of Baḥr Ifrīqiyyah",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_sea"
  },
  {
    "id": "atlas_more_silver",
    "title": "The Map and the Book",
    "subtitle": "What remains of al-Idrīsī’s work in Sicily",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_silver"
  },
  {
    "id": "atlas_more_rivers",
    "title": "Two Meetings on the Danube",
    "subtitle": "Finding a city when only the rivers are labelled",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_rivers"
  },
  {
    "id": "atlas_more_ports",
    "title": "Two Cities on the Black Sea",
    "subtitle": "The year that belongs beside a population figure",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_ports"
  },
  {
    "id": "atlas_more_banks",
    "title": "A Capital on Two Banks",
    "subtitle": "How Budin, Buda and Pest fit on a map",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_banks"
  },
  {
    "id": "atlas_more_rulers",
    "title": "Two Selims and One Long Reign",
    "subtitle": "Following one family through a page of dates",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_rulers"
  },
  {
    "id": "atlas_more_reader",
    "title": "A Teacher and Two Dates",
    "subtitle": "Checking a biography against a calendar table",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_reader"
  },
  {
    "id": "atlas_more_units",
    "title": "A Journey in Arabic Miles",
    "subtitle": "A traveller compares two descriptions of a road",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "atlas_more_units"
  },
  {
    "id": "duha_morning",
    "title": "Morning Light and a Quiet Night",
    "subtitle": "What the first two verses invite us to notice",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "duha_morning"
  },
  {
    "id": "duha_promise",
    "title": "A Promise in a Difficult Moment",
    "subtitle": "What verses 3 to 5 say to the Prophet ﷺ",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "duha_promise"
  },
  {
    "id": "duha_gifts",
    "title": "Three Things to Remember",
    "subtitle": "Shelter, guidance and provision in three short verses",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "duha_gifts"
  },
  {
    "id": "duha_shelter",
    "title": "A Place on the Team",
    "subtitle": "What a class captain learns from verses 6 and 9",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "duha_shelter"
  },
  {
    "id": "duha_asking",
    "title": "Two People at the Book Table",
    "subtitle": "What to say when someone asks for help",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "duha_asking"
  },
  {
    "id": "duha_thanks",
    "title": "The First Page I Could Read",
    "subtitle": "How to talk about a gift without boasting",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "duha_thanks"
  },
  {
    "id": "names_first",
    "title": "Before the Dinosaurs",
    "subtitle": "A timeline, a question and the meaning of Al-Awwal",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "names_first"
  },
  {
    "id": "names_hidden",
    "title": "A Spoonful of Cookie Dough",
    "subtitle": "Al-Bāṭin and the truth about a broken bowl",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "names_hidden"
  },
  {
    "id": "names_return",
    "title": "When a Nickname Hurts",
    "subtitle": "At-Tawwāb and the chance to change what happens next",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "names_return"
  },
  {
    "id": "names_inherit",
    "title": "A Question After Friday Prayer",
    "subtitle": "Al-Wārith and a conversation that continues over lunch",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "names_inherit"
  },
  {
    "id": "names_gather",
    "title": "The Doorbell Rings",
    "subtitle": "Al-Jāmiʿ and a family remembering someone they love",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "names_gather"
  },
  {
    "id": "names_wise",
    "title": "The Class Leader",
    "subtitle": "Al-Ḥakīm and the day someone else was chosen",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "names_wise"
  },
  {
    "id": "names_create",
    "title": "Planets on a T-Shirt",
    "subtitle": "Al-Khāliq and a visit to the museum",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "names_create"
  },
  {
    "id": "names_account",
    "title": "A Question That Follows Him Home",
    "subtitle": "A grandmother explains the Day of Judgement",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "names_account"
  },
  {
    "id": "names_honour",
    "title": "After the Bicycle Ride",
    "subtitle": "A question about majesty and honour",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "names_honour"
  },
  {
    "id": "names_mercy",
    "title": "A Kitten on the Move",
    "subtitle": "Ar-Raḥmān and the care a child notices",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "names_mercy"
  },
  {
    "id": "names_might",
    "title": "Tomorrow at Recess",
    "subtitle": "Al-ʿAzīz and the courage to ask for help",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "names_might"
  },
  {
    "id": "names_hear",
    "title": "The Missing Watch",
    "subtitle": "As-Samīʿ and a prayer in the park",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "names_hear"
  },
  {
    "id": "names_thanks",
    "title": "More Than a New Laptop",
    "subtitle": "Ash-Shakūr and the gifts we forget to count",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "names_thanks"
  },
  {
    "id": "names_need",
    "title": "While the Family Waits",
    "subtitle": "Aṣ-Ṣamad and the people we turn to",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "names_need"
  },
  {
    "id": "names_rain",
    "title": "What Makes Rain a Gift?",
    "subtitle": "A prayer for benefit and a family game",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "names_rain"
  },
  {
    "id": "lessons_welcome",
    "title": "The Welcome Table",
    "subtitle": "A greeting on each side of the table",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lessons_welcome"
  },
  {
    "id": "lessons_map",
    "title": "The Map on the Fridge",
    "subtitle": "How a second answer can sound",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lessons_map"
  },
  {
    "id": "lessons_clay",
    "title": "Clay Under the Nails",
    "subtitle": "What a clean towel revealed",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "lessons_clay"
  },
  {
    "id": "lessons_sleeve",
    "title": "A Stripe of Soup",
    "subtitle": "A clean shirt for tomorrow",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "lessons_sleeve"
  },
  {
    "id": "lessons_patch",
    "title": "The Star on the Pocket",
    "subtitle": "Choosing what to wear to the mosque",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "lessons_patch"
  },
  {
    "id": "lessons_bell",
    "title": "The Train Can Wait",
    "subtitle": "A pause in the middle of a project",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "lessons_bell"
  },
  {
    "id": "lessons_bread",
    "title": "Before the First Bite",
    "subtitle": "Finding blessings behind a slice of bread",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "lessons_bread"
  },
  {
    "id": "lessons_kite",
    "title": "Two Turns with One Kite",
    "subtitle": "Finding an agreement both children can accept",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lessons_kite"
  },
  {
    "id": "lessons_bridge",
    "title": "The Last Piece of the Bridge",
    "subtitle": "Making room for a friend’s idea",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lessons_bridge"
  },
  {
    "id": "lessons_pocket",
    "title": "The Note in the Side Pocket",
    "subtitle": "When a friend is out of the room",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lessons_pocket"
  },
  {
    "id": "lessons_melon",
    "title": "One Slice to Start",
    "subtitle": "A small first serving at the picnic",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "lessons_melon"
  },
  {
    "id": "lessons_show",
    "title": "A Laugh in the Front Row",
    "subtitle": "Who is the joke about?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lessons_show"
  },
  {
    "id": "golden_tower",
    "title": "The Tower That Tumbled",
    "subtitle": "A prayer for help, anger, envy, resentment and modesty",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_tower"
  },
  {
    "id": "golden_stall",
    "title": "The Watercolour Stall",
    "subtitle": "Character, intention, prayer, kindness and honest description",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_stall"
  },
  {
    "id": "golden_list",
    "title": "A Place on the List",
    "subtitle": "Love, speaking up, injustice, awareness of Allah and manners",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_list"
  },
  {
    "id": "golden_dates",
    "title": "The Last Date in the Box",
    "subtitle": "Eating, gentleness, small gifts, example and comfort in prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_dates"
  },
  {
    "id": "golden_call",
    "title": "A Call Across the Sea",
    "subtitle": "Welcome, kinship, blessings, the Sunnah and zakāh",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_call"
  },
  {
    "id": "golden_vase",
    "title": "The Broken Blue Vase",
    "subtitle": "Patience, giving, pride, character and thanks",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_vase"
  },
  {
    "id": "golden_pens",
    "title": "The Box with Two Labels",
    "subtitle": "Doubt, insults, mothers, worship and generosity",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_pens"
  },
  {
    "id": "golden_circle",
    "title": "The Reading Partners",
    "subtitle": "Mercy, teaching, study, directing others to good and peace",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_circle"
  },
  {
    "id": "golden_garden",
    "title": "The Garden Club Draw",
    "subtitle": "Encouragement, humility, justice, fairness and privacy",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_garden"
  },
  {
    "id": "golden_visit",
    "title": "A Guest on a Rainy Day",
    "subtitle": "Help, prayer, sneezing, religious claims and hospitality",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_visit"
  },
  {
    "id": "golden_path",
    "title": "The Shortcut to the Hall",
    "subtitle": "Public benefit, ʿAṣr, speech, understanding and respect",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_path"
  },
  {
    "id": "golden_clock",
    "title": "The Borrowed Clock",
    "subtitle": "Praise, trust, dignity, timely prayer and sincerity",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "golden_clock"
  },
  {
    "id": "adhkaar_lace",
    "title": "The Broken Shoelace",
    "subtitle": "Is anything too small to ask for?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_lace"
  },
  {
    "id": "adhkaar_tent",
    "title": "The Tent in the Corner",
    "subtitle": "Finding a quiet place to ask for guidance",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_tent"
  },
  {
    "id": "adhkaar_beads",
    "title": "The Mixed-Up Cards",
    "subtitle": "Recognising the meaning behind familiar words",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_beads"
  },
  {
    "id": "adhkaar_doors",
    "title": "Four Moments at Home",
    "subtitle": "Remembering what comes before and after",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_doors"
  },
  {
    "id": "adhkaar_night",
    "title": "The Night Watch",
    "subtitle": "One verse and four surahs at bedtime",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_night"
  },
  {
    "id": "adhkaar_pillow",
    "title": "The Other Side of the Pillow",
    "subtitle": "From the first fold of the blanket to the morning light",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_pillow"
  },
  {
    "id": "adhkaar_page",
    "title": "Two Lines on a Page",
    "subtitle": "A gift and a mistake can both be named",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_page"
  },
  {
    "id": "adhkaar_window",
    "title": "The View from the Window",
    "subtitle": "How wide can a prayer for well-being reach?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_window"
  },
  {
    "id": "adhkaar_call",
    "title": "The Call Across the Courtyard",
    "subtitle": "Listening carefully from the first words to the mosque door",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_call"
  },
  {
    "id": "adhkaar_coat",
    "title": "A Pocket for the Rain",
    "subtitle": "What is a coat for?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_coat"
  },
  {
    "id": "adhkaar_bus",
    "title": "The Return Ticket",
    "subtitle": "Three moments on one trip",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_bus"
  },
  {
    "id": "adhkaar_cloud",
    "title": "Three Pages of Weather",
    "subtitle": "What changed between the first and last drawings?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_cloud"
  },
  {
    "id": "adhkaar_note",
    "title": "A Card for Grandpa",
    "subtitle": "Words to share when someone is ill",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_note"
  },
  {
    "id": "adhkaar_garden",
    "title": "The Garden Tomorrow",
    "subtitle": "What we see today and what we plan for tomorrow",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_garden"
  },
  {
    "id": "adhkaar_frame",
    "title": "The Empty Frame",
    "subtitle": "A sad moment, a happy moment and a lasting reminder",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "adhkaar_frame"
  },
  {
    "id": "duas_kite",
    "title": "A Spool of Blue Thread",
    "subtitle": "How can you thank someone when you have nothing to give back?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "duas_kite"
  },
  {
    "id": "duas_shadow",
    "title": "The Shadow at Noon",
    "subtitle": "What can you ask for when a question puzzles you?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "duas_shadow"
  },
  {
    "id": "duas_button",
    "title": "The Crooked Button",
    "subtitle": "What does a tiny shirt bring back to mind?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "duas_button"
  },
  {
    "id": "duas_mirror",
    "title": "The Mirror Backstage",
    "subtitle": "What can a mirror tell you about your character?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "duas_mirror"
  },
  {
    "id": "akhlaq_dawn",
    "title": "A Twig by the Basin",
    "subtitle": "What belongs beside a toothbrush?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_dawn"
  },
  {
    "id": "akhlaq_shade",
    "title": "Three Leaves at Supper",
    "subtitle": "How many ways can you say thank you?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_shade"
  },
  {
    "id": "akhlaq_hands",
    "title": "What the Comb Missed",
    "subtitle": "Can one tool do every job?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_hands"
  },
  {
    "id": "akhlaq_path",
    "title": "The Rolling Pencils",
    "subtitle": "Where should a pencil go?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_path"
  },
  {
    "id": "akhlaq_tap",
    "title": "The Next Visitor",
    "subtitle": "Who will use the room next?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_tap"
  },
  {
    "id": "akhlaq_coat",
    "title": "The Coat with Two Jobs",
    "subtitle": "What does a coat do besides keeping you warm?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_coat"
  },
  {
    "id": "akhlaq_knock",
    "title": "The Closed Door",
    "subtitle": "Is a knock the same as permission?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_knock"
  },
  {
    "id": "akhlaq_row",
    "title": "The Long Way Round",
    "subtitle": "Can the shortest route be the wrong one?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_row"
  },
  {
    "id": "akhlaq_map",
    "title": "A Gold Star on the Map",
    "subtitle": "Why does one building have a gold star?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_map"
  },
  {
    "id": "akhlaq_thread",
    "title": "A Bead on the String",
    "subtitle": "What can a bead help you remember?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_thread"
  },
  {
    "id": "akhlaq_bee",
    "title": "The Little Door in the Tree",
    "subtitle": "What makes a hollow tree a home?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_bee"
  },
  {
    "id": "akhlaq_hall",
    "title": "A Voice in the Hall",
    "subtitle": "What can you do before asking for a snack?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_hall"
  },
  {
    "id": "akhlaq_circle",
    "title": "The Growing Circle",
    "subtitle": "Can a greeting change a game?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_circle"
  },
  {
    "id": "akhlaq_chair",
    "title": "The Chair by the Window",
    "subtitle": "Who would enjoy a little company?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_chair"
  },
  {
    "id": "akhlaq_seat",
    "title": "A Place at the Puzzle",
    "subtitle": "How can you offer a place without taking over?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_seat"
  },
  {
    "id": "akhlaq_camel",
    "title": "Two Things the Camel Needed",
    "subtitle": "Why did a quiet camel still need help?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_camel"
  },
  {
    "id": "akhlaq_letter",
    "title": "A Letter with a Smudge",
    "subtitle": "What belongs in a real apology?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_letter"
  },
  {
    "id": "akhlaq_stew",
    "title": "The Bowl of Green Stew",
    "subtitle": "Can you dislike a dish and still respect the cook?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_stew"
  },
  {
    "id": "akhlaq_milk",
    "title": "Where the Cup Began",
    "subtitle": "How far back can you trace a drink?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_milk"
  },
  {
    "id": "akhlaq_lamp",
    "title": "The Lamp and the Lunchbox",
    "subtitle": "Why does a lamp appear in a lesson on sharing?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_lamp"
  },
  {
    "id": "akhlaq_sneeze",
    "title": "The Third Speech Bubble",
    "subtitle": "Who speaks twice in a three-part exchange?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_sneeze"
  },
  {
    "id": "akhlaq_bench",
    "title": "One More on the Bench",
    "subtitle": "What does listening look like on a crowded bench?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_bench"
  },
  {
    "id": "akhlaq_chalk",
    "title": "The Chalk Score",
    "subtitle": "What if a mistake puts your team ahead?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_chalk"
  },
  {
    "id": "akhlaq_team",
    "title": "A Friend on Both Sides",
    "subtitle": "Can a good friend say no?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_team"
  },
  {
    "id": "akhlaq_voice",
    "title": "Before the Microphone Comes On",
    "subtitle": "Does every thought belong on a microphone?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_voice"
  },
  {
    "id": "akhlaq_page",
    "title": "The Folded Page",
    "subtitle": "What should you do when a page is unfinished?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_page"
  },
  {
    "id": "akhlaq_gate",
    "title": "Two Garden Gates",
    "subtitle": "How far does kindness travel?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_gate"
  },
  {
    "id": "akhlaq_wheel",
    "title": "The Missing Wheel",
    "subtitle": "When does helping become taking over?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_wheel"
  },
  {
    "id": "akhlaq_well",
    "title": "A Well and a Water Jug",
    "subtitle": "What happens when everyone thinks someone else will do it?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_well"
  },
  {
    "id": "akhlaq_night",
    "title": "Two Thoughts Before Sleep",
    "subtitle": "What would you like to remember tomorrow?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq_night"
  },
  {
    "id": "akhlaq4_badge",
    "title": "The Welcome Badge",
    "subtitle": "What does a visitor notice first?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_badge"
  },
  {
    "id": "akhlaq4_vase",
    "title": "Inside the Glass",
    "subtitle": "Can a spotless vase hide cloudy water?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_vase"
  },
  {
    "id": "akhlaq4_knitting",
    "title": "The Half-Finished Row",
    "subtitle": "How can you be present for two people at once?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_knitting"
  },
  {
    "id": "akhlaq4_visit",
    "title": "The Empty Living Room",
    "subtitle": "What could a host miss after offering a drink?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_visit"
  },
  {
    "id": "akhlaq4_drum",
    "title": "The Last Rehearsal",
    "subtitle": "What can a friendship cost when the group is watching?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_drum"
  },
  {
    "id": "akhlaq4_bridge",
    "title": "A Way Back into the Club",
    "subtitle": "How can someone start again after letting a group down?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_bridge"
  },
  {
    "id": "akhlaq4_print",
    "title": "The Name Below the Picture",
    "subtitle": "What belongs to an artist after the picture is returned?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_print"
  },
  {
    "id": "akhlaq4_list",
    "title": "Both Sides of the List",
    "subtitle": "How could telling the truth help both sides of a dispute?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_list"
  },
  {
    "id": "akhlaq4_chat",
    "title": "The Missing Banner",
    "subtitle": "How does a missing banner turn into a rumour?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_chat"
  },
  {
    "id": "akhlaq4_clock",
    "title": "The Clock in the Photograph",
    "subtitle": "Can a true sentence give a false impression?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_clock"
  },
  {
    "id": "akhlaq4_tune",
    "title": "The Song Nobody Had Heard",
    "subtitle": "If a friend shares something with you, who else can hear it?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_tune"
  },
  {
    "id": "akhlaq4_ticket",
    "title": "A Ticket with No Strings",
    "subtitle": "When can a generous act become hurtful?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_ticket"
  },
  {
    "id": "akhlaq4_ink",
    "title": "A Sea of Ink",
    "subtitle": "What can a good learner say when the answer runs out?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_ink"
  },
  {
    "id": "akhlaq4_pot",
    "title": "The Pots on the Windowsill",
    "subtitle": "Is being busy always the same as doing the job?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_pot"
  },
  {
    "id": "akhlaq4_stamp",
    "title": "One More Stamp",
    "subtitle": "What happens when “just once” becomes the usual excuse?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_stamp"
  },
  {
    "id": "akhlaq4_voice",
    "title": "A Prayer in Two Languages",
    "subtitle": "Can a child ask Allah for help in words they understand?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_voice"
  },
  {
    "id": "akhlaq4_box",
    "title": "The Tin of Spare Parts",
    "subtitle": "What else needs to happen after asking forgiveness?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_box"
  },
  {
    "id": "akhlaq4_gift",
    "title": "The Keys to the Studio",
    "subtitle": "Why might good news also be a test?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_gift"
  },
  {
    "id": "akhlaq4_captain",
    "title": "After the Vote",
    "subtitle": "What can you learn about a leader after the votes are counted?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "akhlaq4_captain"
  },
  {
    "id": "junior_kite",
    "title": "The Kite in the Margin",
    "subtitle": "Where did the picture come from?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "junior_kite"
  },
  {
    "id": "junior_tracks",
    "title": "Tracks Beside the Pond",
    "subtitle": "How many feet made that trail?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "junior_tracks"
  },
  {
    "id": "junior_quiet",
    "title": "A Voice Behind the Curtain",
    "subtitle": "Can a curtain hide a quiet request?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "junior_quiet"
  },
  {
    "id": "junior_ladder",
    "title": "The High Shelf",
    "subtitle": "Can I ask my uncle for help?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "junior_ladder"
  },
  {
    "id": "junior_case",
    "title": "The Empty Suitcase",
    "subtitle": "Does an empty case tell the whole story?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "junior_case"
  },
  {
    "id": "junior_visitor",
    "title": "The Visitor Who Knew",
    "subtitle": "Why ask if you already know?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "junior_visitor"
  },
  {
    "id": "junior_spines",
    "title": "Labels for the Library",
    "subtitle": "Who goes beside each title?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "junior_spines"
  },
  {
    "id": "junior_grain",
    "title": "A Mark Smaller Than a Seed",
    "subtitle": "Can a tiny mark matter?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "junior_grain"
  },
  {
    "id": "junior_mirror",
    "title": "Two Questions Before Prayer",
    "subtitle": "Who am I trying to please?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "junior_mirror"
  },
  {
    "id": "junior_ribbon",
    "title": "Two Ribbons in One Notebook",
    "subtitle": "Can two sources teach a similar lesson?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "junior_ribbon"
  },
  {
    "id": "junior_sleeve",
    "title": "Rolled Sleeves",
    "subtitle": "Where should the water reach?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "junior_sleeve"
  },
  {
    "id": "junior_camp",
    "title": "A Prayer Stop at Camp",
    "subtitle": "What if we forgot the prayer mats?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "junior_camp"
  },
  {
    "id": "junior_opening",
    "title": "The First Words",
    "subtitle": "Which words start the prayer?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "junior_opening"
  },
  {
    "id": "junior_pause",
    "title": "The Missing Pause",
    "subtitle": "What belongs between two dots?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "junior_pause"
  },
  {
    "id": "junior_ending",
    "title": "Where the Ribbon Ends",
    "subtitle": "Does the second bow mean we have finished?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "junior_ending"
  },
  {
    "id": "junior_pair",
    "title": "The Word We",
    "subtitle": "Who is speaking in the prayer?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "junior_pair"
  },
  {
    "id": "junior_blanket",
    "title": "After the Cave",
    "subtitle": "What helped after a frightening moment?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "junior_blanket"
  },
  {
    "id": "junior_ship",
    "title": "A Ship Off Course",
    "subtitle": "Why does the route turn west?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "junior_ship"
  },
  {
    "id": "junior_branches",
    "title": "Two Kinds of Family Labels",
    "subtitle": "Can someone have two labels?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "junior_branches"
  },
  {
    "id": "junior_names",
    "title": "Two Almost Matching Names",
    "subtitle": "Did the printer repeat a name?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "junior_names"
  },
  {
    "id": "junior_hall",
    "title": "One Hall and Two Jobs",
    "subtitle": "Who should I watch when the prayer begins?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "junior_hall"
  },
  {
    "id": "junior_path",
    "title": "A Path for Two Homes",
    "subtitle": "Where can the shopping bags go?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "junior_path"
  },
  {
    "id": "junior_whisper",
    "title": "The Story at Break Time",
    "subtitle": "Does it matter if the story is true?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "junior_whisper"
  },
  {
    "id": "junior_soup",
    "title": "Steam Above the Bowl",
    "subtitle": "Where should I pause for a breath?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "junior_soup"
  },
  {
    "id": "junior_moon",
    "title": "Two Circles on the Calendar",
    "subtitle": "Why are there two circles on the calendar?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "junior_moon"
  },
  {
    "id": "junior_scales",
    "title": "Light Words on a Heavy Scale",
    "subtitle": "Can words weigh anything?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "junior_scales"
  },
  {
    "id": "junior_wool",
    "title": "The Mountain and the Wool",
    "subtitle": "What could a mountain have in common with wool?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "junior_wool"
  },
  {
    "id": "junior_ladle",
    "title": "The Borrowed Ladle",
    "subtitle": "Can a little help feed a whole queue?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "junior_ladle"
  },
  {
    "id": "junior_clues",
    "title": "Three Clues by the Water",
    "subtitle": "Can the sea alone solve the puzzle?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "junior_clues"
  },
  {
    "id": "junior_door",
    "title": "A Door with Two Labels",
    "subtitle": "Which word belongs above the entrance?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "junior_door"
  },
  {
    "id": "tarbiyah3_lantern",
    "title": "A Lamp by the Bed",
    "subtitle": "Must a prayer start with a list of things we need?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "tarbiyah3_lantern"
  },
  {
    "id": "tarbiyah3_lunch",
    "title": "The Empty Seat at Lunch",
    "subtitle": "What can we really tell from a seat away?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "tarbiyah3_lunch"
  },
  {
    "id": "tarbiyah3_steps",
    "title": "Footsteps at the Door",
    "subtitle": "Should we run if the prayer has started?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "tarbiyah3_steps"
  },
  {
    "id": "tarbiyah3_pen",
    "title": "What the Pencil Remembered",
    "subtitle": "What can a pencil help us do tomorrow?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "tarbiyah3_pen"
  },
  {
    "id": "tarbiyah3_voices",
    "title": "Two Ways to Be Heard",
    "subtitle": "Would you ask a question in a crowded room?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "tarbiyah3_voices"
  },
  {
    "id": "tarbiyah3_dawn",
    "title": "Before the Curtains Open",
    "subtitle": "Which reminder belongs near the window?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "tarbiyah3_dawn"
  },
  {
    "id": "tarbiyah3_album",
    "title": "Seven Spaces in an Album",
    "subtitle": "Why are there more name slips than spaces?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "tarbiyah3_album"
  },
  {
    "id": "tarbiyah3_signal",
    "title": "Two Signals in the Hall",
    "subtitle": "Why do we hear two calls for one prayer?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "tarbiyah3_signal"
  },
  {
    "id": "tarbiyah3_fig",
    "title": "A Fig on the Noticeboard",
    "subtitle": "Can a picture remind us how to behave?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "tarbiyah3_fig"
  },
  {
    "id": "tarbiyah3_notes",
    "title": "A Note Worth Checking",
    "subtitle": "Can I say this in tomorrow’s talk?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "tarbiyah3_notes"
  },
  {
    "id": "tarbiyah3_rope",
    "title": "The Rainy Morning Plan",
    "subtitle": "Does trusting Allah mean leaving the banners in the rain?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "tarbiyah3_rope"
  },
  {
    "id": "tarbiyah3_cloth",
    "title": "Four Corners of a Cloth",
    "subtitle": "How could several groups share one honour?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "tarbiyah3_cloth"
  },
  {
    "id": "tarbiyah3_field",
    "title": "A Call Across the Field",
    "subtitle": "Who hears a call when the field looks empty?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "tarbiyah3_field"
  },
  {
    "id": "tarbiyah3_knot",
    "title": "The Tangled Thread",
    "subtitle": "Is there room for ease while something is still hard?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "tarbiyah3_knot"
  },
  {
    "id": "tarbiyah3_bucket",
    "title": "A Well for Tomorrow",
    "subtitle": "Can the same gift help again tomorrow?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "tarbiyah3_bucket"
  },
  {
    "id": "tarbiyah3_promise",
    "title": "A Promise at the Finish Line",
    "subtitle": "Do I have to make a bargain before I give?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "tarbiyah3_promise"
  },
  {
    "id": "tarbiyah3_satchel",
    "title": "Provisions for Ḥirāʾ",
    "subtitle": "Which happened more than once at Ḥirāʾ?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "tarbiyah3_satchel"
  },
  {
    "id": "tarbiyah3_shelter",
    "title": "A Prayer for Two Grandsons",
    "subtitle": "Which two families are connected by a prayer?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "tarbiyah3_shelter"
  },
  {
    "id": "tarbiyah3_walk",
    "title": "A Longer Walk Together",
    "subtitle": "What if someone walks more slowly than I do?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "tarbiyah3_walk"
  },
  {
    "id": "tarbiyah3_counter",
    "title": "At the Welcome Desk",
    "subtitle": "What can a child do when a visitor is brushed aside?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "tarbiyah3_counter"
  },
  {
    "id": "tarbiyah3_ticket",
    "title": "A Ticket in a Pocket",
    "subtitle": "What can a paper ticket actually do?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "tarbiyah3_ticket"
  },
  {
    "id": "tarbiyah3_cousin",
    "title": "The Visit to Waraqah",
    "subtitle": "Who listened after the first revelation?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "tarbiyah3_cousin"
  },
  {
    "id": "tarbiyah3_tiles",
    "title": "The Seventeen Tiles",
    "subtitle": "Where has the seventeenth tile gone?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "tarbiyah3_tiles"
  },
  {
    "id": "tarbiyah3_runner",
    "title": "A Runner at the Edge of Town",
    "subtitle": "Why did a man hurry across town?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "tarbiyah3_runner"
  },
  {
    "id": "tarbiyah3_prize",
    "title": "The Prize Envelope",
    "subtitle": "What should I do with a prize that belongs to someone else?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "tarbiyah3_prize"
  },
  {
    "id": "ilove2_brush",
    "title": "The Unsigned Picture",
    "subtitle": "Would you still help if nobody knew?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "ilove2_brush"
  },
  {
    "id": "ilove2_garden",
    "title": "The Garden Gate",
    "subtitle": "How much of the garden was open to them?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "ilove2_garden"
  },
  {
    "id": "ilove2_crow",
    "title": "The Crow in the Soil",
    "subtitle": "What could a bird teach a person?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "ilove2_crow"
  },
  {
    "id": "ilove2_peak",
    "title": "Two Mountains in Two Lines",
    "subtitle": "Why does a mountain appear twice?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "ilove2_peak"
  },
  {
    "id": "ilove2_table",
    "title": "Who Filled the Picnic Basket?",
    "subtitle": "Who filled the picnic basket?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "ilove2_table"
  },
  {
    "id": "ilove2_ticket",
    "title": "A Spare Turn",
    "subtitle": "Would you take the extra turn?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "ilove2_ticket"
  },
  {
    "id": "ilove2_seasons",
    "title": "The Winter Road and the Summer Road",
    "subtitle": "Why are there camels on the next page?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "ilove2_seasons"
  },
  {
    "id": "ilove2_names",
    "title": "Two Names for One Messenger",
    "subtitle": "Do we need another page in the album?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "ilove2_names"
  },
  {
    "id": "ilove2_mat",
    "title": "A Place Beside Grandfather",
    "subtitle": "Why did Grandfather make room on the mat?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "ilove2_mat"
  },
  {
    "id": "ilove2_stall",
    "title": "Both Sides of the Stall",
    "subtitle": "Can a buyer help make a sale honest?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "ilove2_stall"
  },
  {
    "id": "ilove2_partners",
    "title": "The Parcel from Syria",
    "subtitle": "What mattered more than a profitable trip?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "ilove2_partners"
  },
  {
    "id": "ilove2_wait",
    "title": "A Little Rider",
    "subtitle": "Why was this prostration taking so long?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "ilove2_wait"
  },
  {
    "id": "ilove2_tap",
    "title": "The Jug Beside the Tap",
    "subtitle": "Where did all that water go?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "ilove2_tap"
  },
  {
    "id": "ilove2_pattern",
    "title": "The Zigzag Pattern",
    "subtitle": "Why did a zigzag keep coming to mind?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "ilove2_pattern"
  },
  {
    "id": "ilove2_coach",
    "title": "A Question After Three Tries",
    "subtitle": "What changed when the learner asked for help?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "ilove2_coach"
  },
  {
    "id": "ilove2_sip",
    "title": "The Forgotten Sip",
    "subtitle": "What if you remember a moment too late?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "ilove2_sip"
  },
  {
    "id": "ilove2_arrows",
    "title": "Arrows Across the World",
    "subtitle": "How can two arrows point different ways and both be right?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "ilove2_arrows"
  },
  {
    "id": "ilove2_home",
    "title": "Two Names on the Map",
    "subtitle": "Why is one town getting two stickers?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "ilove2_home"
  },
  {
    "id": "ilove2_route",
    "title": "The Night Journey Map",
    "subtitle": "Why does one map need only two pins?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "ilove2_route"
  },
  {
    "id": "ilove2_hero",
    "title": "A Hero in the Kitchen",
    "subtitle": "What did the hero do before leaving home?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "ilove2_hero"
  },
  {
    "id": "ilove2_pouch",
    "title": "The Secret Inside the Pouch",
    "subtitle": "Why leave a tiny detail off the notice?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "ilove2_pouch"
  },
  {
    "id": "ilove2_post",
    "title": "The Unanswered Postcard",
    "subtitle": "Whose turn is it to write?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "ilove2_post"
  },
  {
    "id": "ilove2_group",
    "title": "One Name Missing",
    "subtitle": "Can a friend give permission for the whole group?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "ilove2_group"
  },
  {
    "id": "ilove2_turn",
    "title": "The Last Boat Ride",
    "subtitle": "What can you learn on the way to a ride?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "ilove2_turn"
  },
  {
    "id": "ilove2_room",
    "title": "The Clear Strip of Carpet",
    "subtitle": "Where did the floor go?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "ilove2_room"
  },
  {
    "id": "faith1_need",
    "title": "The Last Drop in the Bottle",
    "subtitle": "Who needs the water?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith1_need"
  },
  {
    "id": "faith1_orchard",
    "title": "Three Colours in One Basket",
    "subtitle": "Can the same rain feed different fruits?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith1_orchard"
  },
  {
    "id": "faith1_tent",
    "title": "The Spare Tent Peg",
    "subtitle": "Does another peg mean another pillar?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith1_tent"
  },
  {
    "id": "faith1_volume",
    "title": "The Quiet Minute",
    "subtitle": "Can a quiet person still miss the words?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_volume"
  },
  {
    "id": "faith1_voices",
    "title": "Two Ways to Say Rain",
    "subtitle": "Which word belongs on the weather chart?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_voices"
  },
  {
    "id": "faith1_shade",
    "title": "The Second Trip Down the Well",
    "subtitle": "Why climb down again?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_shade"
  },
  {
    "id": "faith1_three",
    "title": "The Tidy Desk Puzzle",
    "subtitle": "Can a tidy desk hide a problem?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith1_three"
  },
  {
    "id": "faith1_soap",
    "title": "A Missing Step on the Poster",
    "subtitle": "What belongs between these two pictures?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith1_soap"
  },
  {
    "id": "faith1_cloth",
    "title": "Which Side First?",
    "subtitle": "Which side of a drawing is the right hand?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith1_cloth"
  },
  {
    "id": "faith1_start",
    "title": "Two Bookmarks at the Start",
    "subtitle": "Why keep both bookmarks?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith1_start"
  },
  {
    "id": "faith1_words",
    "title": "The Label That Fell Off",
    "subtitle": "Which label belongs above both lines?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith1_words"
  },
  {
    "id": "faith1_fold",
    "title": "The Foldout Card",
    "subtitle": "How can a whole lesson fit on a little card?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith1_fold"
  },
  {
    "id": "faith1_sour",
    "title": "The Lemon in the Soup",
    "subtitle": "How can Yusuf say no to another bowl?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_sour"
  },
  {
    "id": "faith1_quilt",
    "title": "A Crumb Under the Quilt",
    "subtitle": "Which half of the page needs a sunrise?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_quilt"
  },
  {
    "id": "faith1_bench",
    "title": "The Bench at the Far End",
    "subtitle": "Should the greeting stop at the first friend?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_bench"
  },
  {
    "id": "faith1_echo",
    "title": "The Backwards Sneeze Puzzle",
    "subtitle": "Can a mirror help with a sneeze?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_echo"
  },
  {
    "id": "faith1_outside",
    "title": "Either Side of the Door",
    "subtitle": "Why is a river on the toilet etiquette page?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith1_outside"
  },
  {
    "id": "faith1_puddle",
    "title": "The Next Pair of Socks",
    "subtitle": "What will happen to the next pair of socks?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_puddle"
  },
  {
    "id": "faith1_zip",
    "title": "The Zip That Would Not Move",
    "subtitle": "Can you return a kindness without buying anything?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_zip"
  },
  {
    "id": "faith1_wheel",
    "title": "The Loose Wheel",
    "subtitle": "Where does the last month lead?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith1_wheel"
  },
  {
    "id": "faith1_tomorrow",
    "title": "A Promise About Saturday",
    "subtitle": "What can Maryam promise about the weather?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith1_tomorrow"
  },
  {
    "id": "faith1_sky",
    "title": "The Window After Dark",
    "subtitle": "What can a window show about the beginning?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith1_sky"
  },
  {
    "id": "faith1_names",
    "title": "The Missing Word Game",
    "subtitle": "What can you say when you do not know a word?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith1_names"
  },
  {
    "id": "faith1_family",
    "title": "Looking Up from the Cradle",
    "subtitle": "Why does one line on the family tree go up twice?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith1_family"
  },
  {
    "id": "faith1_road",
    "title": "Two Journeys on One String",
    "subtitle": "Which journey needs a bundle of goods?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith1_road"
  },
  {
    "id": "faith1_comfort",
    "title": "The List Inside the Blanket",
    "subtitle": "How can a memory help someone who is afraid?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith1_comfort"
  },
  {
    "id": "faith1_brave",
    "title": "The Question That Took Courage",
    "subtitle": "Why does a question appear in two places?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith1_brave"
  },
  {
    "id": "faith1_ask",
    "title": "When the Companions Asked ʿĀʾishah",
    "subtitle": "When can a story change slots?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith1_ask"
  },
  {
    "id": "faith2_envelope",
    "title": "The Unopened Envelope",
    "subtitle": "Can a sealed letter hide a feeling?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith2_envelope"
  },
  {
    "id": "faith2_line",
    "title": "A Line Behind the Curtain",
    "subtitle": "Who saw the last piece go up?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith2_line"
  },
  {
    "id": "faith2_seeds",
    "title": "Two Labels for One Tray",
    "subtitle": "Why do two lists of beliefs look different?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith2_seeds"
  },
  {
    "id": "faith2_minutes",
    "title": "Fifteen Minutes of Daylight",
    "subtitle": "Is a quarter of an hour enough to learn something?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith2_minutes"
  },
  {
    "id": "faith2_basket",
    "title": "A Handle on Each Side",
    "subtitle": "What can a child do when a basket is too heavy?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith2_basket"
  },
  {
    "id": "faith2_boundary",
    "title": "Where Does the Garden End?",
    "subtitle": "Should the school map stop at the fence?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith2_boundary"
  },
  {
    "id": "faith2_drop",
    "title": "The Patch That Stayed Dry",
    "subtitle": "Can water reach the top and still miss a patch?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith2_drop"
  },
  {
    "id": "faith2_tower",
    "title": "The Clock Without a Voice",
    "subtitle": "If the clock is right, why do we need a caller?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith2_tower"
  },
  {
    "id": "faith2_light",
    "title": "Five Windows of Light",
    "subtitle": "Where should the afternoon window go?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith2_light"
  },
  {
    "id": "faith2_parcel",
    "title": "Two Eid Parcels",
    "subtitle": "Why are there two different notes on the fridge?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith2_parcel"
  },
  {
    "id": "faith2_knock",
    "title": "A Name at the Door",
    "subtitle": "Does “It’s me” tell Auntie enough?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith2_knock"
  },
  {
    "id": "faith2_pin",
    "title": "The Pin in the Hem",
    "subtitle": "Which repair will show in a mirror?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith2_pin"
  },
  {
    "id": "faith2_visit",
    "title": "The Shortest Story in the Bag",
    "subtitle": "Why take three stories and read only one?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith2_visit"
  },
  {
    "id": "faith2_rack",
    "title": "An Arrow on the Shoe Rack",
    "subtitle": "Why are there three stops on a very short walk?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith2_rack"
  },
  {
    "id": "faith2_tray",
    "title": "The Tray in the Middle",
    "subtitle": "How can everyone reach the dates at sunset?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith2_tray"
  },
  {
    "id": "faith2_days",
    "title": "The Missing Day Tiles",
    "subtitle": "Which tile fits just before Friday?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith2_days"
  },
  {
    "id": "faith2_friend",
    "title": "A Reply in the Margin",
    "subtitle": "Who is the last good wish for?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith2_friend"
  },
  {
    "id": "faith2_landing",
    "title": "A Prayer Before Land Appears",
    "subtitle": "Why ask about land while still aboard?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith2_landing"
  },
  {
    "id": "faith2_valley",
    "title": "A Family Prayer That Travels",
    "subtitle": "How far can a prayer reach?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith2_valley"
  },
  {
    "id": "faith2_hurt",
    "title": "When Words Weigh Heavily",
    "subtitle": "Can someone be brave and still feel hurt?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith2_hurt"
  },
  {
    "id": "faith2_ring",
    "title": "The Ring and the Gate",
    "subtitle": "Why are a ring and a gate on the same page?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith2_ring"
  },
  {
    "id": "faith2_steps",
    "title": "Footsteps Above the Cave",
    "subtitle": "What difference does one little word make?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith2_steps"
  },
  {
    "id": "faith2_safety",
    "title": "Three Ways to Safety",
    "subtitle": "Did everyone have to reach one house?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith2_safety"
  },
  {
    "id": "faith2_pot",
    "title": "Why Was the Pot Still on the Fire?",
    "subtitle": "Why did the children keep waiting for supper?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith2_pot"
  },
  {
    "id": "faith2_mill",
    "title": "The Last Counter in the Bowl",
    "subtitle": "Why is one counter left over?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith2_mill"
  },
  {
    "id": "faith3_voices",
    "title": "Two Voices in One Room",
    "subtitle": "Can you follow both sides of a conversation?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith3_voices"
  },
  {
    "id": "faith3_hoof",
    "title": "Why Did the Mare Lift Her Foot?",
    "subtitle": "Why would a horse pause in the middle of a step?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith3_hoof"
  },
  {
    "id": "faith3_thread",
    "title": "A Class That Spans Three Towns",
    "subtitle": "What holds three classes together?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith3_thread"
  },
  {
    "id": "faith3_date",
    "title": "A Question About Thursday",
    "subtitle": "What if the teacher and the notice say different things?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith3_date"
  },
  {
    "id": "faith3_sun",
    "title": "The Shadow Across the Fence",
    "subtitle": "How can a screen help one family and trouble another?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith3_sun"
  },
  {
    "id": "faith3_plate",
    "title": "The Unfinished Slice",
    "subtitle": "Can a generous host leave food on the plate?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith3_plate"
  },
  {
    "id": "faith3_dust",
    "title": "The Extra Handful",
    "subtitle": "Would more dust make the demonstration better?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith3_dust"
  },
  {
    "id": "faith3_tokens",
    "title": "One Piece Out of Forty",
    "subtitle": "What does one fortieth look like?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith3_tokens"
  },
  {
    "id": "faith3_tongue",
    "title": "The Message That Stayed Unsent",
    "subtitle": "Can a message matter during a fast?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith3_tongue"
  },
  {
    "id": "faith3_bag",
    "title": "What Cannot Fit in the Bag?",
    "subtitle": "Can a pilgrim pack patience?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith3_bag"
  },
  {
    "id": "faith3_space",
    "title": "Three Sketches by the Tap",
    "subtitle": "Why is there a little house beside the tap?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith3_space"
  },
  {
    "id": "faith3_jug",
    "title": "Who Is the Prayer For?",
    "subtitle": "Who is meant by “them” after a meal?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith3_jug"
  },
  {
    "id": "faith3_list",
    "title": "The Stall With Two Price Tags",
    "subtitle": "Can one scoop mean two different amounts?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith3_list"
  },
  {
    "id": "faith3_slope",
    "title": "The Road With Two Arrows",
    "subtitle": "Can the same hill have two different reminders?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith3_slope"
  },
  {
    "id": "faith3_box",
    "title": "When the Paints Arrived",
    "subtitle": "What can you do when one parcel arrives and another goes missing?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith3_box"
  },
  {
    "id": "faith3_count",
    "title": "Ten Dates for One Tray",
    "subtitle": "Can you read the labels on the date tray?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith3_count"
  },
  {
    "id": "faith3_reply",
    "title": "Two Notes for One Friend",
    "subtitle": "How can two messages both be right for the same friend?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith3_reply"
  },
  {
    "id": "faith3_helper",
    "title": "A Brother for a Difficult Task",
    "subtitle": "Can two people share a task without one disappearing?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith3_helper"
  },
  {
    "id": "faith3_table",
    "title": "A Meal for the First and Last",
    "subtitle": "Does everyone asking for a meal have the same reason?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith3_table"
  },
  {
    "id": "faith3_village",
    "title": "A Village for Two Children",
    "subtitle": "What might a mother wonder about on the journey home?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith3_village"
  },
  {
    "id": "faith3_sheep",
    "title": "A Flock Outside Makkah",
    "subtitle": "Why put a sheep beside a bundle of goods?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith3_sheep"
  },
  {
    "id": "faith3_dawn",
    "title": "Before the Cave",
    "subtitle": "Did the account begin at the entrance to Ḥirāʾ?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith3_dawn"
  },
  {
    "id": "faith3_hillside",
    "title": "A Warning From Ṣafā",
    "subtitle": "Why did the people on the hillside talk about riders?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith3_hillside"
  },
  {
    "id": "faith3_welcome",
    "title": "Two Welcomes Higher Up",
    "subtitle": "Why are there two names on the second step?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith3_welcome"
  },
  {
    "id": "faith3_wait",
    "title": "The Rider Who Asked for Peace",
    "subtitle": "How did a chase end with a written promise?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith3_wait"
  },
  {
    "id": "faith3_chapter",
    "title": "A Question in ʿUmar’s Gathering",
    "subtitle": "Why invite a younger person to a gathering of elders?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith3_chapter"
  },
  {
    "id": "faith3_caravan",
    "title": "The Bid Nobody Could Match",
    "subtitle": "Who could offer more than every trader in town?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith3_caravan"
  },
  {
    "id": "faith3_meal",
    "title": "A Second Invitation",
    "subtitle": "Would you invite the same guests a second time?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith3_meal"
  },
  {
    "id": "faith4_sprout",
    "title": "Who Kept the Bean Alive?",
    "subtitle": "What did the gardener need?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith4_sprout"
  },
  {
    "id": "faith4_whisper",
    "title": "The Words After the Whistle",
    "subtitle": "Does a quiet comment count?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith4_whisper"
  },
  {
    "id": "faith4_scroll",
    "title": "The Line Above the Names",
    "subtitle": "Why did the teacher ask for a longer strip of paper?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith4_scroll"
  },
  {
    "id": "faith4_chairs",
    "title": "An Extra Row Before Sunset",
    "subtitle": "Who should move the extra chairs?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith4_chairs"
  },
  {
    "id": "faith4_cry",
    "title": "The Sound Behind the Curtain",
    "subtitle": "Can a good plan change when a child cries?",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith4_cry"
  },
  {
    "id": "faith4_drawer",
    "title": "Room in the Top Drawer",
    "subtitle": "Does joining a family mean sharing everything?",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith4_drawer"
  },
  {
    "id": "faith4_pace",
    "title": "Three Lines Before Breakfast",
    "subtitle": "How could reading less help Maryam hear more?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith4_pace"
  },
  {
    "id": "faith4_tracks",
    "title": "A Trail Across the Hall",
    "subtitle": "How did the mark get past a clean doormat?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith4_tracks"
  },
  {
    "id": "faith4_shade",
    "title": "The Stop by the Shady Tree",
    "subtitle": "What is missing from the picnic map?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith4_shade"
  },
  {
    "id": "faith4_labels",
    "title": "The Trouble with Two Red Labels",
    "subtitle": "Should two different words get the same warning label?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith4_labels"
  },
  {
    "id": "faith4_once",
    "title": "Two Accounts at the Basin",
    "subtitle": "Did one of the readers lose a line?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith4_once"
  },
  {
    "id": "faith4_opening",
    "title": "Praise Before a Request",
    "subtitle": "Can a prayer begin without asking for anything?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith4_opening"
  },
  {
    "id": "faith4_rise",
    "title": "Listening for Praise",
    "subtitle": "Can the same idea appear in two different phrases?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith4_rise"
  },
  {
    "id": "faith4_circle",
    "title": "A Greeting That Travels",
    "subtitle": "How many names will fit on a page?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith4_circle"
  },
  {
    "id": "faith4_families",
    "title": "Two Names and Two Families",
    "subtitle": "Why did Kaʿb call a lesson a present?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith4_families"
  },
  {
    "id": "faith4_pardon",
    "title": "A Prayer in the First Person",
    "subtitle": "Who does “I” mean when a new person says the prayer?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith4_pardon"
  },
  {
    "id": "faith4_peace",
    "title": "After the Closing Greeting",
    "subtitle": "Which side of the closing greeting does this go on?",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith4_peace"
  },
  {
    "id": "faith4_year",
    "title": "Four Leaves on a Wheel",
    "subtitle": "Can a paper wheel help you read two Arabic words?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith4_year"
  },
  {
    "id": "faith4_map",
    "title": "A Compass on a Turning Page",
    "subtitle": "Does north move when you turn a map?",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith4_map"
  },
  {
    "id": "faith4_promise",
    "title": "Who Will Keep Watch?",
    "subtitle": "Is a big group the same as a good plan?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith4_promise"
  },
  {
    "id": "faith4_silver",
    "title": "What the Silver Could Never Measure",
    "subtitle": "Can a handful of coins tell you what a person is worth?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith4_silver"
  },
  {
    "id": "faith4_grain",
    "title": "The King’s Other Picture",
    "subtitle": "What did the class miss when everyone drew cows?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith4_grain"
  },
  {
    "id": "faith4_cup",
    "title": "A Reward on the Road",
    "subtitle": "Can an announcement tell you who took something?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith4_cup"
  },
  {
    "id": "faith4_wind",
    "title": "News on the Wind",
    "subtitle": "Which news arrived before the messenger?",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith4_wind"
  },
  {
    "id": "faith4_name",
    "title": "The Name on the Family Page",
    "subtitle": "Why did a name make the neighbours curious?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith4_name"
  },
  {
    "id": "faith4_words",
    "title": "What Could a Baby Hear?",
    "subtitle": "What did the village offer besides fresh food?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith4_words"
  },
  {
    "id": "faith4_seat",
    "title": "A Seat Beside Grandfather",
    "subtitle": "Would there still be room when the visitors arrived?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith4_seat"
  },
  {
    "id": "faith4_report",
    "title": "The Part Missing from the Ledger",
    "subtitle": "What could a travelling companion tell Khadījah that figures could not?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith4_report"
  },
  {
    "id": "faith4_support",
    "title": "A Wish and a Promise",
    "subtitle": "Why did Waraqah speak about being young again?",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith4_support"
  },
  {
    "id": "faith4_quiet",
    "title": "A Home Without Clamour",
    "subtitle": "What would the promised home sound like?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith4_quiet"
  },
  {
    "id": "faith4_honour",
    "title": "One Title for Two People",
    "subtitle": "Why did ʿUmar use the same title for two people?",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith4_honour"
  },
  {
    "id": "faith5_arrows",
    "title": "Which Way Do the Arrows Point?",
    "subtitle": "Belief in messengers",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith5_arrows"
  },
  {
    "id": "faith5_speck",
    "title": "A Speck on the Scale",
    "subtitle": "The Last Day",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith5_speck"
  },
  {
    "id": "faith5_wind",
    "title": "When the Wind Changed",
    "subtitle": "Divine decree and effort",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith5_wind"
  },
  {
    "id": "faith5_shelf",
    "title": "The Shelf That Stayed",
    "subtitle": "The Hereafter",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith5_shelf"
  },
  {
    "id": "faith5_score",
    "title": "One Point Too Many",
    "subtitle": "Truthfulness",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith5_score"
  },
  {
    "id": "faith5_keys",
    "title": "The Gate at Nine",
    "subtitle": "Keeping promises",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith5_keys"
  },
  {
    "id": "faith5_lens",
    "title": "A Camera for One Job",
    "subtitle": "Trustworthiness",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith5_lens"
  },
  {
    "id": "faith5_line",
    "title": "A Toe Over the Line",
    "subtitle": "Justice",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith5_line"
  },
  {
    "id": "faith5_bridge",
    "title": "The Bridge With a Bent Rail",
    "subtitle": "Compassion and forgiveness",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith5_bridge"
  },
  {
    "id": "faith5_pencils",
    "title": "The Tin of Good Pencils",
    "subtitle": "Generosity",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith5_pencils"
  },
  {
    "id": "faith5_clock",
    "title": "The Clock in the Quiet Room",
    "subtitle": "Preparing for prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith5_clock"
  },
  {
    "id": "faith5_cards",
    "title": "The Card That Belonged Outside",
    "subtitle": "Parts of prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith5_cards"
  },
  {
    "id": "faith5_turns",
    "title": "Which Right Is Right?",
    "subtitle": "Practising the closing greeting",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith5_turns"
  },
  {
    "id": "faith5_greeting",
    "title": "A Greeting That Could Wait",
    "subtitle": "Actions that interrupt prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith5_greeting"
  },
  {
    "id": "faith5_row",
    "title": "Read Across the Right Row",
    "subtitle": "Counting units of prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith5_row"
  },
  {
    "id": "faith5_fold",
    "title": "A Fold in the Prayer Chart",
    "subtitle": "Reading a prayer sequence",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith5_fold"
  },
  {
    "id": "faith5_odd",
    "title": "The Unpaired Counter",
    "subtitle": "Witr prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith5_odd"
  },
  {
    "id": "faith5_bookmark",
    "title": "The Bookmark at the Second Unit",
    "subtitle": "Prostrations of forgetfulness",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith5_bookmark"
  },
  {
    "id": "faith5_journey",
    "title": "A Different Date on the Calendar",
    "subtitle": "Who fasts in Ramadan?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith5_journey"
  },
  {
    "id": "faith5_dawn",
    "title": "Two Lines Before Breakfast",
    "subtitle": "The parts of a fast",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith5_dawn"
  },
  {
    "id": "faith5_sip",
    "title": "The Sip She Forgot",
    "subtitle": "What breaks a fast?",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith5_sip"
  },
  {
    "id": "faith5_calls",
    "title": "Two Calls in One Morning",
    "subtitle": "Adhān and iqāmah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith5_calls"
  },
  {
    "id": "faith5_verbs",
    "title": "Three Words on the Bookmark",
    "subtitle": "Understanding qunūt",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith5_verbs"
  },
  {
    "id": "faith5_circles",
    "title": "A Prayer With Wider Circles",
    "subtitle": "Model supplications",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith5_circles"
  },
  {
    "id": "faith5_moon",
    "title": "Two Nights in the Sky Diary",
    "subtitle": "The crescent and an eclipse",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith5_moon"
  },
  {
    "id": "faith5_rain",
    "title": "What Makes Rain Beneficial?",
    "subtitle": "Drought, rain and storms",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith5_rain"
  },
  {
    "id": "faith5_fig",
    "title": "A Whole City in One Fig",
    "subtitle": "First fruit of the season",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith5_fig"
  },
  {
    "id": "faith5_box",
    "title": "The Little Collar Box",
    "subtitle": "Difficulty and loss",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith5_box"
  },
  {
    "id": "faith5_tiles",
    "title": "The Tile With Two Labels",
    "subtitle": "Arabic colours and shapes",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith5_tiles"
  },
  {
    "id": "faith7a_hour",
    "title": "The Date That Spread at Lunch",
    "subtitle": "Signs of the Hour",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7a_hour"
  },
  {
    "id": "faith7a_roster",
    "title": "Who Should Hold the Keys?",
    "subtitle": "Minor signs and lost trust",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7a_roster"
  },
  {
    "id": "faith7a_opening",
    "title": "Ten Verses and a Footnote",
    "subtitle": "The trial of the Dajjāl",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7a_opening"
  },
  {
    "id": "faith7a_iron",
    "title": "Two Arrows on the Barrier",
    "subtitle": "Dhul-Qarnayn and Yaʾjūj and Maʾjūj",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7a_iron"
  },
  {
    "id": "faith7a_apology",
    "title": "The Apology in Drafts",
    "subtitle": "A final sign and repentance",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7a_apology"
  },
  {
    "id": "faith7a_shelves",
    "title": "Four Shelves in the Reading Room",
    "subtitle": "Taqlīd and the four Sunni schools",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_shelves"
  },
  {
    "id": "faith7a_judge",
    "title": "Two Marks in the Margin",
    "subtitle": "Ijtihād and scholarly judgement",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7a_judge"
  },
  {
    "id": "faith7a_questions",
    "title": "Two Questions About One Sky",
    "subtitle": "Kalām and theological reasoning",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7a_questions"
  },
  {
    "id": "faith7a_mirror",
    "title": "A Mirror Behind the Trophy",
    "subtitle": "Taṣawwuf and self-purification",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7a_mirror"
  },
  {
    "id": "faith7a_photo",
    "title": "Just Outside the Photograph",
    "subtitle": "Sincerity in a public deed",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7a_photo"
  },
  {
    "id": "faith7a_search",
    "title": "The Search Party Goes Back",
    "subtitle": "Hope and practical effort",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith7a_search"
  },
  {
    "id": "faith7a_chalk",
    "title": "The Correction in Blue Chalk",
    "subtitle": "Gentleness and clear feedback",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7a_chalk"
  },
  {
    "id": "faith7a_tray",
    "title": "The Tray That Came Back Full",
    "subtitle": "Hospitality and the guest’s choice",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith7a_tray"
  },
  {
    "id": "faith7a_whistle",
    "title": "After the Final Whistle",
    "subtitle": "Courage and self-control",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7a_whistle"
  },
  {
    "id": "faith7a_knock",
    "title": "The Door With a Loose Latch",
    "subtitle": "Bulūgh, responsibility and privacy",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_knock"
  },
  {
    "id": "faith7a_invitation",
    "title": "An Invitation Printed Too Soon",
    "subtitle": "Nikāḥ and free agreement",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_invitation"
  },
  {
    "id": "faith7a_basket",
    "title": "The Basket and the Receipt",
    "subtitle": "Nafaqah and everyday support",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_basket"
  },
  {
    "id": "faith7a_lastline",
    "title": "The Final Line of the Letter",
    "subtitle": "Ṭalāq and honourable conduct",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_lastline"
  },
  {
    "id": "faith7a_calendar",
    "title": "A Calendar Without a Countdown",
    "subtitle": "Understanding ʿiddah",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_calendar"
  },
  {
    "id": "faith7a_backpack",
    "title": "What Fits in a Care Plan?",
    "subtitle": "Ḥaḍānah and everyday care",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_backpack"
  },
  {
    "id": "faith7a_name",
    "title": "A Name on the Welcome Card",
    "subtitle": "Welcoming a newborn",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7a_name"
  },
  {
    "id": "faith7a_steady",
    "title": "The Prayer After Finding the Way",
    "subtitle": "Revision of supplications",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7a_steady"
  },
  {
    "id": "faith7a_quiet",
    "title": "What Can We Say at the Door?",
    "subtitle": "After a death and care for the bereaved",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7a_quiet"
  },
  {
    "id": "faith7a_rows",
    "title": "Four Marks Above a Row",
    "subtitle": "The funeral prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith7a_rows"
  },
  {
    "id": "faith7a_path",
    "title": "The Path Between the Graves",
    "subtitle": "Burial, remembrance and visits",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith7a_path"
  },
  {
    "id": "faith7a_condition",
    "title": "The Heading Above the Fraction",
    "subtitle": "Inheritance and conditions",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_condition"
  },
  {
    "id": "faith7a_ledger",
    "title": "The Eight Missing Counters",
    "subtitle": "Inheritance arithmetic and a balance check",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7a_ledger"
  },
  {
    "id": "faith7b_city",
    "title": "The City That Changed Its Ending",
    "subtitle": "Yūnus and the people of Nineveh",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith7b_city"
  },
  {
    "id": "faith7b_deck",
    "title": "Between the Deck and the Shore",
    "subtitle": "Yūnus at sea",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith7b_deck"
  },
  {
    "id": "faith7b_turn",
    "title": "A Turn at the Water",
    "subtitle": "Ṣāliḥ and the she-camel",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith7b_turn"
  },
  {
    "id": "faith7b_voices",
    "title": "Who Is Speaking in the Courtyard?",
    "subtitle": "Ṣāliḥ and the voices of Thamūd",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith7b_voices"
  },
  {
    "id": "faith7b_stone",
    "title": "What a Label on a Rock Can Tell Us",
    "subtitle": "The Thamudic script supplement",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith7b_stone"
  },
  {
    "id": "faith7b_orchard",
    "title": "The Orchard Agreement",
    "subtitle": "Khaybar and cultivation",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith7b_orchard"
  },
  {
    "id": "faith7b_echo",
    "title": "An Echo in Makkah",
    "subtitle": "The entry into Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith7b_echo"
  },
  {
    "id": "faith7b_tomorrow",
    "title": "A Column Full of Tomorrows",
    "subtitle": "Kaʿb’s account of Tabūk",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith7b_tomorrow"
  },
  {
    "id": "faith7b_absent",
    "title": "A Message for the Empty Seat",
    "subtitle": "The Farewell Pilgrimage",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith7b_absent"
  },
  {
    "id": "faith7b_familiar",
    "title": "A Verse They Already Knew",
    "subtitle": "The death of the Prophet ﷺ",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith7b_familiar"
  },
  {
    "id": "faith7b_memory",
    "title": "A Memory Without a Meeting",
    "subtitle": "Khadījah in ʿĀʾishah’s account",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith7b_memory"
  },
  {
    "id": "faith7b_sheets",
    "title": "The Sheets That Came Back",
    "subtitle": "Ḥafṣah and the written collection",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith7b_sheets"
  },
  {
    "id": "faith7b_hands",
    "title": "The Ruler Left on the Table",
    "subtitle": "Zaynab bint Jaḥsh and charity",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith7b_hands"
  },
  {
    "id": "faith7b_visit",
    "title": "A Name at the Mosque Door",
    "subtitle": "Ṣafiyyah’s visit in Ramadan",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith7b_visit"
  },
  {
    "id": "faith7b_banner",
    "title": "Four Names Beside One Banner",
    "subtitle": "Khālid ibn al-Walīd at Muʾtah",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith7b_banner"
  },
  {
    "id": "faith7b_collect",
    "title": "Two Jobs for Zayd",
    "subtitle": "Preservation of the Qur’an",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7b_collect"
  },
  {
    "id": "faith7b_link",
    "title": "Why the Bookmarks Come in Pairs",
    "subtitle": "Explaining a verse with another passage",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7b_link"
  },
  {
    "id": "faith7b_except",
    "title": "The Poster That Ended Too Soon",
    "subtitle": "General wording and exceptions",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7b_except"
  },
  {
    "id": "faith7b_desk",
    "title": "Two Desks in the Reference Room",
    "subtitle": "Different strengths of tafsīr works",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith7b_desk"
  },
  {
    "id": "faith7b_margin",
    "title": "Whose Words Are in the Margin?",
    "subtitle": "Al-Jaṣṣāṣ and legal interpretation",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith7b_margin"
  },
  {
    "id": "faith7b_neighbours",
    "title": "A Notebook for Alternate Days",
    "subtitle": "Learning and passing on reports",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7b_neighbours"
  },
  {
    "id": "faith7b_chain",
    "title": "The Words and Their Journey",
    "subtitle": "Isnād and matn",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7b_chain"
  },
  {
    "id": "faith7b_routes",
    "title": "Five Copies of One Message",
    "subtitle": "Checking routes of transmission",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7b_routes"
  },
  {
    "id": "faith7b_index",
    "title": "Finding the Same Teaching Twice",
    "subtitle": "How hadith collections are organised",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith7b_index"
  },
  {
    "id": "faith7b_roll",
    "title": "The Last Roll of Blue Tape",
    "subtitle": "Integrity",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_roll"
  },
  {
    "id": "faith7b_screen",
    "title": "Behind the Lunchroom Screen",
    "subtitle": "Piety and suspicion",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_screen"
  },
  {
    "id": "faith7b_light",
    "title": "The Lamp at the Back Table",
    "subtitle": "Life and doing good",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_light"
  },
  {
    "id": "faith7b_stars",
    "title": "When the Star Chart Came Down",
    "subtitle": "Love of Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith7b_stars"
  },
  {
    "id": "faith7b_practice",
    "title": "One Line at a Time",
    "subtitle": "Worship and gentle teaching",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith7b_practice"
  },
  {
    "id": "faith7b_pause",
    "title": "The Captain Puts Down the Pencil",
    "subtitle": "Sincerity",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_pause"
  },
  {
    "id": "faith7b_knot",
    "title": "The Knot Beneath the Sail",
    "subtitle": "Pride",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_knot"
  },
  {
    "id": "faith7b_peaches",
    "title": "Two Peaches in a Paper Bag",
    "subtitle": "Generosity",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_peaches"
  },
  {
    "id": "faith7b_forecast",
    "title": "Tomorrow in Pencil",
    "subtitle": "Destiny and the unseen",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_forecast"
  },
  {
    "id": "faith7b_badges",
    "title": "The Two Sides of a Badge",
    "subtitle": "Fortitude and gratitude",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_badges"
  },
  {
    "id": "faith7b_cups",
    "title": "The Cup Beside the Microphone",
    "subtitle": "Reform",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_cups"
  },
  {
    "id": "faith7b_receipt",
    "title": "A Receipt Under the Till",
    "subtitle": "Truth and fair dealing",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_receipt"
  },
  {
    "id": "faith7b_window",
    "title": "The Window Before Dawn",
    "subtitle": "Faith, hope and fear",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith7b_window"
  },
  {
    "id": "faith7b_bench",
    "title": "Three Notes About a Small Bench",
    "subtitle": "Knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_bench"
  },
  {
    "id": "faith7b_detour",
    "title": "The Van That Would Not Start",
    "subtitle": "Trust in Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_detour"
  },
  {
    "id": "faith7b_aprons",
    "title": "The Aprons After the Ceremony",
    "subtitle": "Devotion",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_aprons"
  },
  {
    "id": "faith7b_cup",
    "title": "The Cup With a Chipped Handle",
    "subtitle": "Happiness and contentment",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_cup"
  },
  {
    "id": "faith7b_clock",
    "title": "The Clock That Ran Fast",
    "subtitle": "Wit and wise discussion",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_clock"
  },
  {
    "id": "faith7b_packing",
    "title": "The List Inside the Suitcase",
    "subtitle": "Foolishness and preparation",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith7b_packing"
  },
  {
    "id": "faith7b_shade",
    "title": "A Seat for the Next Class",
    "subtitle": "Wisdom and lasting benefit",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith7b_shade"
  },
  {
    "id": "isra_signs",
    "title": "A Night of Signs",
    "subtitle": "What the journey was for",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "isra_signs"
  },
  {
    "id": "isra_zamzam",
    "title": "Water and a Golden Tray",
    "subtitle": "Preparing for the journey",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "isra_zamzam"
  },
  {
    "id": "isra_stride",
    "title": "As Far as the Eye Could See",
    "subtitle": "The description of al-Burāq",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "isra_stride"
  },
  {
    "id": "isra_gathering",
    "title": "Who Stood at the Front?",
    "subtitle": "Prayer among the prophets",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "isra_gathering"
  },
  {
    "id": "isra_adam",
    "title": "A Smile and Tears",
    "subtitle": "Ādam and his descendants",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isra_adam"
  },
  {
    "id": "isra_cousins",
    "title": "Two Names Behind One Gate",
    "subtitle": "ʿĪsā and Yaḥyā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isra_cousins"
  },
  {
    "id": "isra_welcome",
    "title": "The Words That Kept Coming Back",
    "subtitle": "The welcomes of Yūsuf and Idrīs",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isra_welcome"
  },
  {
    "id": "isra_brothers",
    "title": "Two Brothers on Different Pages",
    "subtitle": "Hārūn and Mūsā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isra_brothers"
  },
  {
    "id": "isra_house",
    "title": "The House Beside Ibrāhīm",
    "subtitle": "The seventh heaven",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isra_house"
  },
  {
    "id": "isra_visitors",
    "title": "A New Gathering Every Day",
    "subtitle": "Angels at al-Bayt al-Maʿmūr",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "isra_visitors"
  },
  {
    "id": "isra_tree",
    "title": "A Leaf Too Big for the Page",
    "subtitle": "Sidrat al-Muntahā",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "isra_tree"
  },
  {
    "id": "isra_prayers",
    "title": "Five Circles and Fifty Dots",
    "subtitle": "The gift of daily prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "isra_prayers"
  },
  {
    "id": "isra_intention",
    "title": "The Parcel Still by the Door",
    "subtitle": "Intending to do good",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "isra_intention"
  },
  {
    "id": "isra_pearls",
    "title": "The Page for the Senses",
    "subtitle": "A glimpse of Paradise",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "isra_pearls"
  },
  {
    "id": "isra_questions",
    "title": "Jerusalem in View",
    "subtitle": "Questions from Quraysh",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "isra_questions"
  },
  {
    "id": "isra_closing",
    "title": "When the First and Last Pages Meet",
    "subtitle": "Remembering the signs",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "isra_closing"
  },
  {
    "id": "nightwork_learn",
    "title": "A Question on the First Page",
    "subtitle": "Asking for knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "nightwork_learn"
  },
  {
    "id": "nightwork_comfort",
    "title": "The Visitor and the Empty Chair",
    "subtitle": "Support in difficult times",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "nightwork_comfort"
  },
  {
    "id": "nightwork_verbs",
    "title": "Three Arrows on a Folded Map",
    "subtitle": "The journey, ascent and return",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "nightwork_verbs"
  },
  {
    "id": "nightwork_pens",
    "title": "The Sound of Pens",
    "subtitle": "Hearing, reading and imagining",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "nightwork_pens"
  },
  {
    "id": "nightwork_map",
    "title": "Three Postcards and a Map Key",
    "subtitle": "Mosques and their cities",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "nightwork_map"
  },
  {
    "id": "nightwork_stones",
    "title": "Words Beside the Foundations",
    "subtitle": "Building the Kaʿbah and calling people to Hajj",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "nightwork_stones"
  },
  {
    "id": "nightwork_compass",
    "title": "The Arrow That Stays in the Room",
    "subtitle": "Qiblah and the direction of prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "nightwork_compass"
  },
  {
    "id": "nightwork_cups",
    "title": "Who Said What About the Cups?",
    "subtitle": "A narrator, a response and a lesson",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "nightwork_cups"
  },
  {
    "id": "nightwork_doors",
    "title": "Seven Doors and Eight Name Cards",
    "subtitle": "Checking a sequence",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "nightwork_doors"
  },
  {
    "id": "nightwork_permission",
    "title": "A Missing Phrase on the Fact Card",
    "subtitle": "ʿĪsā and the signs Allah granted him",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "nightwork_permission"
  },
  {
    "id": "nightwork_seasons",
    "title": "A Calendar for the Storehouse",
    "subtitle": "Yūsuf’s plan for hard years",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "nightwork_seasons"
  },
  {
    "id": "nightwork_reply",
    "title": "A Greeting at the Classroom Door",
    "subtitle": "Respect in speech and writing",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "nightwork_reply"
  },
  {
    "id": "nightwork_gentle",
    "title": "A Firm Message in a Gentle Voice",
    "subtitle": "Mūsā and Hārūn before Pharaoh",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "nightwork_gentle"
  },
  {
    "id": "nightwork_sky",
    "title": "Three Cards for the Evening Sky",
    "subtitle": "Ibrāhīm’s argument about worship",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "nightwork_sky"
  },
  {
    "id": "nightwork_rivers",
    "title": "Four Branches on a Diagram",
    "subtitle": "The rivers in the journey report",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "nightwork_rivers"
  },
  {
    "id": "nightwork_words",
    "title": "Before the Story Travels Further",
    "subtitle": "Sorting actions and repairing harm",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "nightwork_words"
  },
  {
    "id": "nightwork_gifts",
    "title": "Three Envelopes for One Report",
    "subtitle": "Prayer, revelation and forgiveness",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "nightwork_gifts"
  },
  {
    "id": "nightwork_chart",
    "title": "A Week of Prayer Reminders",
    "subtitle": "Planning a prayer routine",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "nightwork_chart"
  },
  {
    "id": "nightwork_trust",
    "title": "Two Reports on the Noticeboard",
    "subtitle": "The return and Abū Bakr’s support",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "nightwork_trust"
  },
  {
    "id": "nightwork_message",
    "title": "A Message for Every Reader",
    "subtitle": "The Prophet’s mission",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "nightwork_message"
  },
  {
    "id": "moon_branches",
    "title": "Six Names on a Paper Ladder",
    "subtitle": "Tracing the paternal line",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "moon_branches"
  },
  {
    "id": "moon_cousins",
    "title": "Two Paths to One Grandfather",
    "subtitle": "Cousins and in-laws",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "moon_cousins"
  },
  {
    "id": "moon_aunts",
    "title": "The Fold Beneath Fāṭimah’s Name",
    "subtitle": "Daughters and grandchildren",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "moon_aunts"
  },
  {
    "id": "moon_circles",
    "title": "A Small Circle Inside Quraysh",
    "subtitle": "Lineage and respect",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "moon_circles"
  },
  {
    "id": "moon_council",
    "title": "A Meeting Room and Two Baskets",
    "subtitle": "Serving visitors in Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "moon_council"
  },
  {
    "id": "moon_routes",
    "title": "Two Arrows from Makkah",
    "subtitle": "Reading Sūrat Quraysh with a map",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "moon_routes"
  },
  {
    "id": "moon_shaybah",
    "title": "Three Cards for Two People",
    "subtitle": "Shaybah and his uncle",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "moon_shaybah"
  },
  {
    "id": "moon_well",
    "title": "One Well on Three Pages",
    "subtitle": "Zamzam over time",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "moon_well"
  },
  {
    "id": "moon_parents",
    "title": "Two Grandfather Labels",
    "subtitle": "The Prophet’s parents",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "moon_parents"
  },
  {
    "id": "moon_birth",
    "title": "What Fits on a Calendar?",
    "subtitle": "Reports about the Prophet’s birth",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "moon_birth"
  },
  {
    "id": "moon_fil",
    "title": "Five Windows into Sūrat al-Fīl",
    "subtitle": "The order of the verses",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "moon_fil"
  },
  {
    "id": "moon_names",
    "title": "Two Bookmarks for One Messenger",
    "subtitle": "Muḥammad and Aḥmad",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "moon_names"
  },
  {
    "id": "moon_care",
    "title": "Three Names Beside a Cradle",
    "subtitle": "Nursing and foster care",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "moon_care"
  },
  {
    "id": "moon_play",
    "title": "The Children Run for Help",
    "subtitle": "A report from Anas",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "moon_play"
  },
  {
    "id": "moon_shelter",
    "title": "A Road Home and a Place of Care",
    "subtitle": "Loss and guardianship",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "moon_shelter"
  },
  {
    "id": "moon_caravan",
    "title": "A Question Mark Beside the Caravan",
    "subtitle": "Checking a historical account",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "moon_caravan"
  },
  {
    "id": "exemplar_valley",
    "title": "A Prayer for a City",
    "subtitle": "Ibrāhīm’s hopes for Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "exemplar_valley"
  },
  {
    "id": "exemplar_wings",
    "title": "A Bird Above the Valley",
    "subtitle": "Checking a clue at Zamzam",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "exemplar_wings"
  },
  {
    "id": "exemplar_kindness",
    "title": "The Last Three Lines",
    "subtitle": "Remembering care and giving it",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "exemplar_kindness"
  },
  {
    "id": "exemplar_flock",
    "title": "Looking After Someone Else’s Sheep",
    "subtitle": "Humility in everyday work",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_flock"
  },
  {
    "id": "exemplar_zayd",
    "title": "A Name That Tells the Truth",
    "subtitle": "Care and family identity",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_zayd"
  },
  {
    "id": "exemplar_read",
    "title": "What Comes After “Read”?",
    "subtitle": "The opening of Sūrat al-ʿAlaq",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "exemplar_read"
  },
  {
    "id": "exemplar_comfort",
    "title": "What Khadījah Remembered",
    "subtitle": "Reassurance after Ḥirāʾ",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_comfort"
  },
  {
    "id": "exemplar_bilal",
    "title": "Two People Honoured in One Sentence",
    "subtitle": "Bilāl and Abū Bakr",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "exemplar_bilal"
  },
  {
    "id": "exemplar_boat",
    "title": "Good News for the People of the Boat",
    "subtitle": "Migration to Abyssinia",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "exemplar_boat"
  },
  {
    "id": "exemplar_greeting",
    "title": "A Greeting on the Way In",
    "subtitle": "Remembering Khadījah",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "exemplar_greeting"
  },
  {
    "id": "exemplar_hope",
    "title": "A Choice After Rejection",
    "subtitle": "Hope after Ṭāʾif",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_hope"
  },
  {
    "id": "exemplar_belt",
    "title": "A Knot for the Journey",
    "subtitle": "Asmāʾ prepares provisions",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_belt"
  },
  {
    "id": "exemplar_caravan",
    "title": "White Clothes on the Horizon",
    "subtitle": "A gift on the way to Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_caravan"
  },
  {
    "id": "exemplar_market",
    "title": "An Offer and a Different Request",
    "subtitle": "Brotherhood in Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "exemplar_market"
  },
  {
    "id": "exemplar_turn",
    "title": "The Rows at Dawn",
    "subtitle": "A change of qiblah at Qubāʾ",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "exemplar_turn"
  },
  {
    "id": "exemplar_milk",
    "title": "Who Was Still Waiting?",
    "subtitle": "The guests of the Ṣuffah",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "exemplar_milk"
  },
  {
    "id": "exemplar_shirt",
    "title": "The Search for a Shirt That Fit",
    "subtitle": "Dignity after Badr",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_shirt"
  },
  {
    "id": "exemplar_post",
    "title": "When the Plan Goes Wrong",
    "subtitle": "Responsibility after Uḥud",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "exemplar_post"
  },
  {
    "id": "exemplar_umamah",
    "title": "Up Again When He Stood",
    "subtitle": "Umāmah and her grandfather",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_umamah"
  },
  {
    "id": "exemplar_counsel",
    "title": "The Advice of Umm Salamah",
    "subtitle": "Leading by example at Ḥudaybiyah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_counsel"
  },
  {
    "id": "exemplar_days",
    "title": "Leaving When the Time Was Up",
    "subtitle": "Keeping the agreement for ʿUmrah",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "exemplar_days"
  },
  {
    "id": "exemplar_hand",
    "title": "Why ʿAmr Drew His Hand Back",
    "subtitle": "A question about forgiveness",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "exemplar_hand"
  },
  {
    "id": "exemplar_home",
    "title": "Would He Stay in Makkah?",
    "subtitle": "Reassurance for the Anṣār",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_home"
  },
  {
    "id": "exemplar_tears",
    "title": "A Father’s Tears",
    "subtitle": "Mercy and the loss of Ibrāhīm",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "exemplar_tears"
  },
  {
    "id": "exemplar_review",
    "title": "Two Numbers in the Margin",
    "subtitle": "The last Ramadan",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "exemplar_review"
  },
  {
    "id": "exemplar_pace",
    "title": "A Noise Behind the Pilgrims",
    "subtitle": "Calm on the day of ʿArafah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "exemplar_pace"
  },
  {
    "id": "exemplar_message",
    "title": "For Someone Who Was Away",
    "subtitle": "Passing on a teaching accurately",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "exemplar_message"
  },
  {
    "id": "exemplar_steady",
    "title": "A Verse the Community Knew",
    "subtitle": "Abū Bakr steadies the community",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "exemplar_steady"
  },
  {
    "id": "lifekids_ribbon",
    "title": "The Ribbon Through the Family Tree",
    "subtitle": "Family and care in Makkah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "lifekids_ribbon"
  },
  {
    "id": "lifekids_bowl",
    "title": "The Bowl That Filled Again",
    "subtitle": "Ḥalīmah’s household",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "lifekids_bowl"
  },
  {
    "id": "lifekids_basin",
    "title": "What Belongs in the Retelling?",
    "subtitle": "The childhood account from Anas",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "lifekids_basin"
  },
  {
    "id": "lifekids_hill",
    "title": "Would You Believe the Warning?",
    "subtitle": "Truthfulness at al-Ṣafā",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "lifekids_hill"
  },
  {
    "id": "lifekids_key",
    "title": "The Key with the Green Tag",
    "subtitle": "Truthfulness and keeping a trust",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lifekids_key"
  },
  {
    "id": "lifekids_cloak",
    "title": "A Tug on a Thick Cloak",
    "subtitle": "Gentleness when treated roughly",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "lifekids_cloak"
  },
  {
    "id": "lifekids_brothers",
    "title": "How Would He Know Them?",
    "subtitle": "Believers who came later",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "lifekids_brothers"
  },
  {
    "id": "lifekids_prayer",
    "title": "A Prayer Kept for His People",
    "subtitle": "Concern for the ummah",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "lifekids_prayer"
  },
  {
    "id": "lifekids_quiet",
    "title": "The Quiet End of the Lunch Table",
    "subtitle": "Noticing a need without embarrassing anyone",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lifekids_quiet"
  },
  {
    "id": "lifekids_tomorrow",
    "title": "One Small Step Before Sleep",
    "subtitle": "Trusting Allah and making an effort",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "lifekids_tomorrow"
  },
  {
    "id": "firstquran_begin",
    "title": "When Allah Wills",
    "subtitle": "The beginning of creation",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_begin"
  },
  {
    "id": "firstquran_names",
    "title": "The Names Ādam Learnt",
    "subtitle": "Ādam and the angels",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_names"
  },
  {
    "id": "firstquran_pride",
    "title": "The Comparison That Went Wrong",
    "subtitle": "The pride of Iblīs",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_pride"
  },
  {
    "id": "firstquran_river",
    "title": "A Pear on a Riverboat",
    "subtitle": "Water and the gifts around us",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_river"
  },
  {
    "id": "firstquran_bee",
    "title": "A Home in a Tree",
    "subtitle": "The bee in Sūrat al-Naḥl",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_bee"
  },
  {
    "id": "firstquran_return",
    "title": "Leaves in the Garden",
    "subtitle": "Ādam and his wife seek forgiveness",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_return"
  },
  {
    "id": "firstquran_ground",
    "title": "A Lesson from a Digging Bird",
    "subtitle": "The two sons of Ādam",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_ground"
  },
  {
    "id": "firstquran_ark",
    "title": "Before the Water Rose",
    "subtitle": "Nūḥ builds the Ark",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_ark"
  },
  {
    "id": "firstquran_cloud",
    "title": "A Cloud over the Valleys",
    "subtitle": "Hūd warns ʿĀd",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_cloud"
  },
  {
    "id": "firstquran_turns",
    "title": "The She-Camel’s Share of Water",
    "subtitle": "Ṣāliḥ and the she-camel",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_turns"
  },
  {
    "id": "firstquran_silent",
    "title": "The One Left Standing",
    "subtitle": "Ibrāhīm and the idols",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_silent"
  },
  {
    "id": "firstquran_setting",
    "title": "When the Brightest Light Set",
    "subtitle": "Ibrāhīm considers the sky",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_setting"
  },
  {
    "id": "firstquran_water",
    "title": "A Sound Near the Valley",
    "subtitle": "Hājar, Ismāʿīl and Zamzam",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "firstquran_water"
  },
  {
    "id": "firstquran_test",
    "title": "A Father Speaks to His Son",
    "subtitle": "Ibrāhīm and the great test",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_test"
  },
  {
    "id": "firstquran_meal",
    "title": "A Meal Left Untouched",
    "subtitle": "Ibrāhīm welcomes visitors",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_meal"
  },
  {
    "id": "firstquran_walls",
    "title": "A Prayer as the Walls Rose",
    "subtitle": "Ibrāhīm and Ismāʿīl at the Kaʿbah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "firstquran_walls"
  },
  {
    "id": "firstquran_roads",
    "title": "From Faraway Paths",
    "subtitle": "Ibrāhīm and the call to Hajj",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "firstquran_roads"
  },
  {
    "id": "firstquran_bucket",
    "title": "A Surprise in the Bucket",
    "subtitle": "Yūsuf and the caravan",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_bucket"
  },
  {
    "id": "firstquran_grain",
    "title": "Grain for Tomorrow",
    "subtitle": "Yūsuf explains the king’s dream",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_grain"
  },
  {
    "id": "firstquran_measure",
    "title": "The Missing Handful",
    "subtitle": "Shuʿayb and fair measures",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "firstquran_measure"
  },
  {
    "id": "firstquran_spring",
    "title": "Cool Water for Ayyūb",
    "subtitle": "Ayyūb asks Allah for mercy",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_spring"
  },
  {
    "id": "firstquran_shore",
    "title": "From Darkness to a Bare Shore",
    "subtitle": "Yūnus and the great fish",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_shore"
  },
  {
    "id": "firstquran_keys",
    "title": "Keys Too Heavy to Carry",
    "subtitle": "Qārūn and the watching crowd",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_keys"
  },
  {
    "id": "firstquran_years",
    "title": "How Long Was I Here?",
    "subtitle": "The traveller and the ruined town",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_years"
  },
  {
    "id": "firstquran_seed",
    "title": "A Seed Inside a Rock",
    "subtitle": "Luqmān’s advice to his son",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "firstquran_seed"
  },
  {
    "id": "firstquran_coin",
    "title": "A Silver Coin for Lunch",
    "subtitle": "The young believers in the cave",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_coin"
  },
  {
    "id": "firstquran_sanctuary",
    "title": "A Prayer Beside the Sanctuary",
    "subtitle": "Zakariyyā, Maryam and the news of Yaḥyā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_sanctuary"
  },
  {
    "id": "firstquran_dates",
    "title": "Fresh Dates Within Reach",
    "subtitle": "Maryam and the infant ʿĪsā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_dates"
  },
  {
    "id": "firstquran_table",
    "title": "A Table from Heaven",
    "subtitle": "ʿĪsā and his disciples",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_table"
  },
  {
    "id": "firstquran_gardens",
    "title": "The Garden He Thought Would Last",
    "subtitle": "The companions and the two vineyards",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_gardens"
  },
  {
    "id": "firstquran_sister",
    "title": "A Sister Watches from Afar",
    "subtitle": "Baby Mūsā and Pharaoh’s wife",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_sister"
  },
  {
    "id": "firstquran_shade",
    "title": "A Place in the Shade",
    "subtitle": "Mūsā at the water of Madyan",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_shade"
  },
  {
    "id": "firstquran_stick",
    "title": "What Is in Your Hand?",
    "subtitle": "Mūsā in the valley of Ṭuwā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_stick"
  },
  {
    "id": "firstquran_ropes",
    "title": "When the Experts Bowed",
    "subtitle": "Mūsā and the magicians",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_ropes"
  },
  {
    "id": "firstquran_crossing",
    "title": "When Both Sides Could See Each Other",
    "subtitle": "Mūsā and the sea crossing",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_crossing"
  },
  {
    "id": "firstquran_mountain",
    "title": "Ten More Nights",
    "subtitle": "Mūsā and the mountain",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_mountain"
  },
  {
    "id": "firstquran_calf",
    "title": "A Sound Without an Answer",
    "subtitle": "Hārūn warns the people while Mūsā is away",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_calf"
  },
  {
    "id": "firstquran_handful",
    "title": "A Handful at the River",
    "subtitle": "Ṭālūt, Dāwūd and Jālūt",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_handful"
  },
  {
    "id": "firstquran_ant",
    "title": "A Warning Underfoot",
    "subtitle": "Sulaymān in the valley of ants",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_ant"
  },
  {
    "id": "firstquran_letter",
    "title": "A Letter and a Glass Floor",
    "subtitle": "Sulaymān, the hoopoe and the Queen of Sabaʾ",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_letter"
  },
  {
    "id": "firstquran_staff",
    "title": "The Staff That Gave Way",
    "subtitle": "Sulaymān and the knowledge of the jinn",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "firstquran_staff"
  },
  {
    "id": "firstquran_barrier",
    "title": "Between Two Mountains",
    "subtitle": "Dhul-Qarnayn and the barrier",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "firstquran_barrier"
  },
  {
    "id": "isakids_begin",
    "title": "The Space Between Two Names",
    "subtitle": "ʿĪsā and the messengers",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isakids_begin"
  },
  {
    "id": "isakids_provision",
    "title": "What Belongs on the Plate?",
    "subtitle": "Maryam and her guardian Zakariyyā",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "isakids_provision"
  },
  {
    "id": "isakids_basket",
    "title": "The Trail from a Grape to a Cloud",
    "subtitle": "A fruit basket and gratitude",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "isakids_basket"
  },
  {
    "id": "isakids_news",
    "title": "News Beyond Expectation",
    "subtitle": "The angel’s message to Maryam",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isakids_news"
  },
  {
    "id": "isakids_palm",
    "title": "Three Clues on a Palm Leaf",
    "subtitle": "Maryam beside the date palm",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isakids_palm"
  },
  {
    "id": "isakids_home",
    "title": "Before the Crowd Knew",
    "subtitle": "The birth of ʿĪsā and Maryam’s return",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isakids_home"
  },
  {
    "id": "isakids_waiting",
    "title": "The Morning the Gate Stayed Shut",
    "subtitle": "Duʿā and patience",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "isakids_waiting"
  },
  {
    "id": "isakids_meal",
    "title": "The Little Card Beside the Bowl",
    "subtitle": "Bismillāh and gratitude at meals",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "isakids_meal"
  },
  {
    "id": "isakids_cradle",
    "title": "The Youngest Speaker",
    "subtitle": "What ʿĪsā said in the cradle",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isakids_cradle"
  },
  {
    "id": "isakids_clay",
    "title": "A Bird Shaped from Clay",
    "subtitle": "The signs given to ʿĪsā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isakids_clay"
  },
  {
    "id": "isakids_names",
    "title": "A Message Looking Back and Ahead",
    "subtitle": "Tawḥīd and the news of Aḥmad",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isakids_names"
  },
  {
    "id": "isakids_return",
    "title": "Two Cards for Two Times",
    "subtitle": "Allah raised ʿĪsā and he will return",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "isakids_return"
  },
  {
    "id": "musaisa_begin",
    "title": "A Promise in Two Parts",
    "subtitle": "Mūsā’s mother and a powerful ruler",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musaisa_begin"
  },
  {
    "id": "musaisa_shore",
    "title": "From the Current to the Shore",
    "subtitle": "Baby Mūsā and Āsiyah",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musaisa_shore"
  },
  {
    "id": "musaisa_watch",
    "title": "Two People Waiting for News",
    "subtitle": "Mūsā’s sister and the reunion",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musaisa_watch"
  },
  {
    "id": "musaisa_house",
    "title": "The Home Āsiyah Asked For",
    "subtitle": "Pharaoh’s wife and her prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "musaisa_house"
  },
  {
    "id": "musaisa_fight",
    "title": "When a Friend Calls for Help",
    "subtitle": "Mūsā takes responsibility",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "musaisa_fight"
  },
  {
    "id": "musaisa_well",
    "title": "Three Prayers on One Journey",
    "subtitle": "Mūsā on the road to Madyan",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musaisa_well"
  },
  {
    "id": "musaisa_agreement",
    "title": "Eight Stones and Two More",
    "subtitle": "An agreement in Madyan",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "musaisa_agreement"
  },
  {
    "id": "musaisa_fire",
    "title": "Warmth for a Travelling Family",
    "subtitle": "The fire near Mount Ṭūr",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musaisa_fire"
  },
  {
    "id": "musaisa_voice",
    "title": "So They Can Understand Me",
    "subtitle": "Mūsā asks for Hārūn’s help",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "musaisa_voice"
  },
  {
    "id": "musaisa_gentle",
    "title": "Gentle Words for a Difficult Meeting",
    "subtitle": "Mūsā and Hārūn approach Pharaoh",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "musaisa_gentle"
  },
  {
    "id": "musaisa_signs",
    "title": "What Changed and What Stayed the Same?",
    "subtitle": "Two signs given to Mūsā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musaisa_signs"
  },
  {
    "id": "musaisa_promise",
    "title": "After the Trouble Passed",
    "subtitle": "Pharaoh’s people break a promise",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "musaisa_promise"
  },
  {
    "id": "musaisa_passage",
    "title": "A Dry Path Through Water",
    "subtitle": "Mūsā leads the night journey across the sea",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "musaisa_passage"
  },
  {
    "id": "musaisa_springs",
    "title": "A Place for Every Group",
    "subtitle": "Mūsā and the twelve springs",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "musaisa_springs"
  },
  {
    "id": "musaisa_shade",
    "title": "Look Up, Then Look Around",
    "subtitle": "Shade, manna and quails for the Children of Israel",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "musaisa_shade"
  },
  {
    "id": "excellent_001",
    "title": "A Sound Beside the Pulpit",
    "subtitle": "Compassion",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "excellent_001"
  },
  {
    "id": "excellent_002",
    "title": "A Boast About Fire",
    "subtitle": "Pride",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "excellent_002"
  },
  {
    "id": "excellent_003",
    "title": "A Warning From Below",
    "subtitle": "Gratitude",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "excellent_003"
  },
  {
    "id": "excellent_004",
    "title": "A Seat on the Mat",
    "subtitle": "Dignity",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_004"
  },
  {
    "id": "excellent_005",
    "title": "The Jug That Stayed",
    "subtitle": "Guests",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_005"
  },
  {
    "id": "excellent_006",
    "title": "Mum’s Favourite Hour",
    "subtitle": "Parents",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_006"
  },
  {
    "id": "excellent_007",
    "title": "Dinner in Two Pots",
    "subtitle": "Neighbours",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_007"
  },
  {
    "id": "excellent_008",
    "title": "A Pocket Full of Pebbles",
    "subtitle": "Repentance",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_008"
  },
  {
    "id": "excellent_009",
    "title": "A Way Back to Mother",
    "subtitle": "Mūsā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "excellent_009"
  },
  {
    "id": "excellent_010",
    "title": "The Reply Nobody Expected",
    "subtitle": "ʿĪsā",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "excellent_010"
  },
  {
    "id": "excellent_011",
    "title": "Listening at Marwah",
    "subtitle": "Zamzam",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "excellent_011"
  },
  {
    "id": "excellent_012",
    "title": "Under One Cloak",
    "subtitle": "The Prophet’s family",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "excellent_012"
  },
  {
    "id": "excellent_013",
    "title": "The Bus He Let Go",
    "subtitle": "Caring for parents",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_013"
  },
  {
    "id": "excellent_014",
    "title": "A Mountain in a Spoon",
    "subtitle": "Seeing and thinking",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_014"
  },
  {
    "id": "excellent_015",
    "title": "Before Blowing the Whistle",
    "subtitle": "Intention",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_015"
  },
  {
    "id": "excellent_016",
    "title": "The Pencil Had No Choice",
    "subtitle": "Responsibility",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_016"
  },
  {
    "id": "excellent_017",
    "title": "The Stall at Midday",
    "subtitle": "Friday prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_017"
  },
  {
    "id": "excellent_018",
    "title": "The Sound Behind the Door",
    "subtitle": "Checking evidence",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_018"
  },
  {
    "id": "excellent_019",
    "title": "The Interrupted Visit",
    "subtitle": "Care at home",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_019"
  },
  {
    "id": "excellent_020",
    "title": "The Job Nobody Listed",
    "subtitle": "Teamwork",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_020"
  },
  {
    "id": "excellent_021",
    "title": "Five Verses About an Army",
    "subtitle": "Sūrat al-Fīl",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "excellent_021"
  },
  {
    "id": "excellent_022",
    "title": "Two in a Cave",
    "subtitle": "Trust during the Hijrah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "excellent_022"
  },
  {
    "id": "excellent_023",
    "title": "Carry the Light Ahead",
    "subtitle": "Giving now",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_023"
  },
  {
    "id": "excellent_024",
    "title": "A Ring in the Lunch Tin",
    "subtitle": "Respecting possessions",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_024"
  },
  {
    "id": "excellent_025",
    "title": "Stop at the Gate",
    "subtitle": "Hope in mercy",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_025"
  },
  {
    "id": "excellent_026",
    "title": "Halfway Through Lunch",
    "subtitle": "Bismillah",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "excellent_026"
  },
  {
    "id": "excellent_027",
    "title": "A Bridge Upstream",
    "subtitle": "Trust and planning",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_027"
  },
  {
    "id": "excellent_028",
    "title": "Two Moments at Home",
    "subtitle": "Daily remembrance",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "excellent_028"
  },
  {
    "id": "excellent_029",
    "title": "Tomorrow at the Cattle Market",
    "subtitle": "In shā’ Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_029"
  },
  {
    "id": "excellent_030",
    "title": "A Bag of Palm Trees",
    "subtitle": "Effort and hope",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_030"
  },
  {
    "id": "excellent_031",
    "title": "A Thank You in the Dark",
    "subtitle": "Gratitude",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_031"
  },
  {
    "id": "excellent_032",
    "title": "Tracks Across the Field",
    "subtitle": "Signs in creation",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "excellent_032"
  },
  {
    "id": "excellent_033",
    "title": "When the Wheel Stopped",
    "subtitle": "Reflection",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "excellent_033"
  },
  {
    "id": "excellent_034",
    "title": "The Golden Chain",
    "subtitle": "Oneness of Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "excellent_034"
  },
  {
    "id": "excellent_035",
    "title": "The Quietest Secret",
    "subtitle": "Allah’s knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_035"
  },
  {
    "id": "excellent_036",
    "title": "The Crumb Ferry",
    "subtitle": "Provision",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_036"
  },
  {
    "id": "excellent_037",
    "title": "A Grain Beside the Sea",
    "subtitle": "Trust in provision",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_037"
  },
  {
    "id": "excellent_038",
    "title": "Room to Stretch",
    "subtitle": "Doing what we can",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_038"
  },
  {
    "id": "excellent_039",
    "title": "A Greeting Around the Corner",
    "subtitle": "Returning salām",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_039"
  },
  {
    "id": "excellent_040",
    "title": "One Drop at a Time",
    "subtitle": "Small good deeds",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_040"
  },
  {
    "id": "excellent_041",
    "title": "Safety in the Fire",
    "subtitle": "Ibrāhīm",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "excellent_041"
  },
  {
    "id": "excellent_042",
    "title": "The Chase into the Sea",
    "subtitle": "Pharaoh",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "excellent_042"
  },
  {
    "id": "excellent_043",
    "title": "Why Was I Chosen?",
    "subtitle": "Recognising gifts",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_043"
  },
  {
    "id": "excellent_044",
    "title": "A Heart With Room",
    "subtitle": "Love for parents",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_044"
  },
  {
    "id": "excellent_045",
    "title": "The Last Piece of the Puzzle",
    "subtitle": "Attention in prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_045"
  },
  {
    "id": "excellent_046",
    "title": "The Brothers Change Places",
    "subtitle": "A fresh start",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_046"
  },
  {
    "id": "excellent_047",
    "title": "The Camel Excuse",
    "subtitle": "Admitting a mistake",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_047"
  },
  {
    "id": "excellent_048",
    "title": "Two Kinds of Help",
    "subtitle": "Duʿā and care",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_048"
  },
  {
    "id": "excellent_049",
    "title": "A Parcel Without a Name",
    "subtitle": "Sincere giving",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_049"
  },
  {
    "id": "excellent_050",
    "title": "A Prayer After a Mistake",
    "subtitle": "Ādam and his wife",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "excellent_050"
  },
  {
    "id": "excellent_051",
    "title": "Gold for Supper",
    "subtitle": "Wanting more",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_051"
  },
  {
    "id": "excellent_052",
    "title": "Footsteps in the Rain",
    "subtitle": "Showing off",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_052"
  },
  {
    "id": "excellent_053",
    "title": "Three Answers at the Building Site",
    "subtitle": "Intention",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_053"
  },
  {
    "id": "excellent_054",
    "title": "Who Saw the Sale?",
    "subtitle": "Honest testimony",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_054"
  },
  {
    "id": "excellent_055",
    "title": "Beside the Pillar",
    "subtitle": "Sincere repentance",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_055"
  },
  {
    "id": "excellent_056",
    "title": "A Gift Across the Desert",
    "subtitle": "Valuing effort",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_056"
  },
  {
    "id": "excellent_057",
    "title": "The Pigeons and the Net",
    "subtitle": "Words and deeds",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_057"
  },
  {
    "id": "excellent_058",
    "title": "Two Streets Running",
    "subtitle": "Checking news",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_058"
  },
  {
    "id": "excellent_059",
    "title": "One Hour Left",
    "subtitle": "Seeking knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_059"
  },
  {
    "id": "excellent_060",
    "title": "The Heavy Water Bag",
    "subtitle": "Practical kindness",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_060"
  },
  {
    "id": "excellent_061",
    "title": "The Strongest Player",
    "subtitle": "Self-control",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "excellent_061"
  },
  {
    "id": "excellent_062",
    "title": "The Tenth Question",
    "subtitle": "Asking for help",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_062"
  },
  {
    "id": "excellent_063",
    "title": "The Body Has a Right",
    "subtitle": "Balance in worship",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "excellent_063"
  },
  {
    "id": "excellent_064",
    "title": "Who Carries the Last Tile?",
    "subtitle": "Making peace",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_064"
  },
  {
    "id": "excellent_065",
    "title": "A Window for the Adhān",
    "subtitle": "Purpose",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_065"
  },
  {
    "id": "excellent_066",
    "title": "One Starfish",
    "subtitle": "Helping within reach",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_066"
  },
  {
    "id": "excellent_067",
    "title": "One Word on the Board",
    "subtitle": "Tawḥīd",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "excellent_067"
  },
  {
    "id": "excellent_068",
    "title": "Still at the River",
    "subtitle": "Letting go",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_068"
  },
  {
    "id": "excellent_069",
    "title": "The Other Chair",
    "subtitle": "Self-examination",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_069"
  },
  {
    "id": "excellent_070",
    "title": "A Traveller’s Request",
    "subtitle": "Making duʿā",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_070"
  },
  {
    "id": "excellent_071",
    "title": "The Centre of the Page",
    "subtitle": "Living for Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_071"
  },
  {
    "id": "excellent_072",
    "title": "A Cry in the Branches",
    "subtitle": "Care for creatures",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_072"
  },
  {
    "id": "excellent_073",
    "title": "From the Far End of Town",
    "subtitle": "Sūrat Yā Sīn",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "excellent_073"
  },
  {
    "id": "excellent_074",
    "title": "Shoes by the Door",
    "subtitle": "Returning to Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "excellent_074"
  },
  {
    "id": "excellent_075",
    "title": "A Mountain of Gold",
    "subtitle": "Justice under pressure",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_075"
  },
  {
    "id": "excellent_076",
    "title": "Questions for Nineteen",
    "subtitle": "Wisdom and anger",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_076"
  },
  {
    "id": "excellent_077",
    "title": "A Traveller Takes a Turn",
    "subtitle": "Cooperation",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_077"
  },
  {
    "id": "excellent_078",
    "title": "Before My Own Name",
    "subtitle": "Prayer for others",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "excellent_078"
  },
  {
    "id": "excellent_079",
    "title": "The Last Bead",
    "subtitle": "Fairness at home",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "excellent_079"
  },
  {
    "id": "excellent_080",
    "title": "A Few Steps Farther",
    "subtitle": "Companionship",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_080"
  },
  {
    "id": "excellent_081",
    "title": "Two Names at the Hearing",
    "subtitle": "Equal respect",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_081"
  },
  {
    "id": "excellent_082",
    "title": "The Spilled Jug",
    "subtitle": "Restraint and forgiveness",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_082"
  },
  {
    "id": "excellent_083",
    "title": "The Empty Basket",
    "subtitle": "Patience in loss",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_083"
  },
  {
    "id": "excellent_084",
    "title": "The Frog Wants Credit",
    "subtitle": "Pride",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_084"
  },
  {
    "id": "excellent_085",
    "title": "The Open Cage",
    "subtitle": "Examining our habits",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "excellent_085"
  },
  {
    "id": "sahaba_001",
    "title": "A Bag Tied in a Hurry",
    "subtitle": "Abū Bakr al-Ṣiddīq · Preparing for the Hijrah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_001"
  },
  {
    "id": "sahaba_002",
    "title": "A Glance Down at the Cave",
    "subtitle": "Abū Bakr al-Ṣiddīq · Reassurance",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_002"
  },
  {
    "id": "sahaba_003",
    "title": "A Change Remembered by Others",
    "subtitle": "ʿUmar ibn al-Khaṭṭāb · Embracing Islam",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "sahaba_003"
  },
  {
    "id": "sahaba_004",
    "title": "What Was in the Pot?",
    "subtitle": "ʿUmar ibn al-Khaṭṭāb · Caring for families",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_004"
  },
  {
    "id": "sahaba_005",
    "title": "The Well of Rūmah",
    "subtitle": "ʿUthmān ibn ʿAffān · Giving water",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "sahaba_005"
  },
  {
    "id": "sahaba_006",
    "title": "Pages Borrowed From Ḥafṣah",
    "subtitle": "ʿUthmān ibn ʿAffān · Preserving the Qur’an",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "sahaba_006"
  },
  {
    "id": "sahaba_007",
    "title": "The Flag and the Red Camels",
    "subtitle": "ʿAlī ibn Abī Ṭālib · Guidance at Khaybar",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_007"
  },
  {
    "id": "sahaba_008",
    "title": "The Responsibility of Staying",
    "subtitle": "ʿAlī ibn Abī Ṭālib · Serving Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_008"
  },
  {
    "id": "sahaba_009",
    "title": "What a Witness Saw",
    "subtitle": "Ṭalḥah ibn ʿUbaydullāh · Protection at Uḥud",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_009"
  },
  {
    "id": "sahaba_010",
    "title": "A Restless Night and a Gift",
    "subtitle": "Ṭalḥah ibn ʿUbaydullāh · Generosity",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_010"
  },
  {
    "id": "sahaba_011",
    "title": "The Ride His Son Remembered",
    "subtitle": "Al-Zubayr ibn al-ʿAwwām · A trusted messenger",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_011"
  },
  {
    "id": "sahaba_012",
    "title": "A Promise About Money",
    "subtitle": "Al-Zubayr ibn al-ʿAwwām · Repaying debts",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_012"
  },
  {
    "id": "sahaba_013",
    "title": "Directions to the Market",
    "subtitle": "ʿAbd al-Raḥmān ibn ʿAwf · Brotherhood in Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_013"
  },
  {
    "id": "sahaba_014",
    "title": "A Trace of Yellow",
    "subtitle": "ʿAbd al-Raḥmān ibn ʿAwf · Sharing wedding joy",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_014"
  },
  {
    "id": "sahaba_015",
    "title": "A Difficult Request at Home",
    "subtitle": "Saʿd ibn Abī Waqqāṣ · Kindness to parents",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_015"
  },
  {
    "id": "sahaba_016",
    "title": "Words He Never Forgot",
    "subtitle": "Saʿd ibn Abī Waqqāṣ · Encouragement at Uḥud",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_016"
  },
  {
    "id": "sahaba_017",
    "title": "A Memory Shared in Kufa",
    "subtitle": "Saʿīd ibn Zayd · Steadfastness",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "sahaba_017"
  },
  {
    "id": "sahaba_018",
    "title": "A Handspan of Land",
    "subtitle": "Saʿīd ibn Zayd · Respecting boundaries",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_018"
  },
  {
    "id": "sahaba_019",
    "title": "Chosen for a Journey",
    "subtitle": "Abū ʿUbaydah ibn al-Jarrāḥ · Trustworthiness",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_019"
  },
  {
    "id": "sahaba_020",
    "title": "When One Date Mattered",
    "subtitle": "Abū ʿUbaydah ibn al-Jarrāḥ · Sharing scarce food",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_020"
  },
  {
    "id": "sahaba_021",
    "title": "A Hand Held Before Advice",
    "subtitle": "Muʿādh ibn Jabal · Duʿā after prayer",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "sahaba_021"
  },
  {
    "id": "sahaba_022",
    "title": "What to Teach First",
    "subtitle": "Muʿādh ibn Jabal · Teaching in Yemen",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_022"
  },
  {
    "id": "sahaba_023",
    "title": "A Prayer in the Confusion",
    "subtitle": "Ḥudhayfah ibn al-Yamān · Forgiveness and grief",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_023"
  },
  {
    "id": "sahaba_024",
    "title": "A Different Kind of Question",
    "subtitle": "Ḥudhayfah ibn al-Yamān · Recognising harm",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_024"
  },
  {
    "id": "sahaba_025",
    "title": "A Poet at the Trench",
    "subtitle": "ʿAbdullāh ibn Rawāḥah · Words of encouragement",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_025"
  },
  {
    "id": "sahaba_026",
    "title": "The Third Name on the List",
    "subtitle": "ʿAbdullāh ibn Rawāḥah · Responsibility at Muʾtah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_026"
  },
  {
    "id": "sahaba_027",
    "title": "Lessons Before the Welcome",
    "subtitle": "Muṣʿab ibn ʿUmayr · Teaching the Qur’an",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "sahaba_027"
  },
  {
    "id": "sahaba_028",
    "title": "A Cloth Too Short",
    "subtitle": "Muṣʿab ibn ʿUmayr · Remembering a teacher",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_028"
  },
  {
    "id": "sahaba_029",
    "title": "The Last Taste of Butter",
    "subtitle": "Jaʿfar ibn Abī Ṭālib · Hospitality",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_029"
  },
  {
    "id": "sahaba_030",
    "title": "The People of the Ship",
    "subtitle": "Jaʿfar ibn Abī Ṭālib · Migration to Abyssinia",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_030"
  },
  {
    "id": "sahaba_031",
    "title": "One Word in Makkah",
    "subtitle": "Bilāl ibn Rabāḥ · Faith and freedom",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_031"
  },
  {
    "id": "sahaba_032",
    "title": "A Voice to Gather the City",
    "subtitle": "Bilāl ibn Rabāḥ · The adhān",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "sahaba_032"
  },
  {
    "id": "sahaba_033",
    "title": "A Question About a Wooden Idol",
    "subtitle": "ʿAmr ibn al-Jamūḥ · Thinking about worship",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "sahaba_033"
  },
  {
    "id": "sahaba_034",
    "title": "Listening to ʿAmr Himself",
    "subtitle": "ʿAmr ibn al-Jamūḥ · Dignity and disability",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_034"
  },
  {
    "id": "sahaba_035",
    "title": "A Question at Sea",
    "subtitle": "ʿIkrimah ibn Abī Jahl · A change of direction",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_035"
  },
  {
    "id": "sahaba_036",
    "title": "More Than a Family Name",
    "subtitle": "ʿIkrimah ibn Abī Jahl · Personal responsibility",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_036"
  },
  {
    "id": "sahaba_037",
    "title": "Umm Sulaym’s Answer",
    "subtitle": "Abū Ṭalḥah Zayd ibn Sahl · A choice of faith",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "sahaba_037"
  },
  {
    "id": "sahaba_038",
    "title": "The Garden He Loved Most",
    "subtitle": "Abū Ṭalḥah Zayd ibn Sahl · Giving what we cherish",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "sahaba_038"
  },
  {
    "id": "sahaba_039",
    "title": "Was My Name Mentioned?",
    "subtitle": "Ubayy ibn Kaʿb · Listening to the Qur’an",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "sahaba_039"
  },
  {
    "id": "sahaba_040",
    "title": "A Question About the Greatest Verse",
    "subtitle": "Ubayy ibn Kaʿb · Āyat al-Kursī",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "sahaba_040"
  },
  {
    "id": "umar_001",
    "title": "A Handful of Raisins",
    "subtitle": "Makkah and the Hijrah · Humility",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_001"
  },
  {
    "id": "umar_002",
    "title": "Two Seasons on the Road",
    "subtitle": "Makkah and the Hijrah · Life as a trader",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_002"
  },
  {
    "id": "umar_003",
    "title": "A Meeting Among the Trees",
    "subtitle": "Makkah and the Hijrah · Planning the Hijrah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "umar_003"
  },
  {
    "id": "umar_004",
    "title": "A Camel for a Friend",
    "subtitle": "Makkah and the Hijrah · Care during disagreement",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_004"
  },
  {
    "id": "umar_005",
    "title": "A Friday at ʿArafāt",
    "subtitle": "Revelation and giving · Remembering revelation",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "umar_005"
  },
  {
    "id": "umar_006",
    "title": "The Garden in the Question",
    "subtitle": "Revelation and giving · Learning from a parable",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "umar_006"
  },
  {
    "id": "umar_007",
    "title": "The Horse Offered for Sale",
    "subtitle": "Revelation and giving · Giving freely",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_007"
  },
  {
    "id": "umar_008",
    "title": "The Harvest That Kept Giving",
    "subtitle": "Revelation and giving · An endowment",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "umar_008"
  },
  {
    "id": "umar_009",
    "title": "The Answer He Almost Gave",
    "subtitle": "Learning from the Prophet ﷺ and the Companions · Encouraging learners",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "umar_009"
  },
  {
    "id": "umar_010",
    "title": "The Cup Passed to ʿUmar",
    "subtitle": "Learning from the Prophet ﷺ and the Companions · A dream about knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "umar_010"
  },
  {
    "id": "umar_011",
    "title": "When the Bucket Grew",
    "subtitle": "Learning from the Prophet ﷺ and the Companions · A dream about service",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "umar_011"
  },
  {
    "id": "umar_012",
    "title": "Who Else Had a Say?",
    "subtitle": "Learning from the Prophet ﷺ and the Companions · Consulting the community",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_012"
  },
  {
    "id": "umar_013",
    "title": "A Second Opinion About ʿUmar",
    "subtitle": "Becoming caliph · Choosing a successor",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_013"
  },
  {
    "id": "umar_014",
    "title": "A Trader With Less Time",
    "subtitle": "Becoming caliph · The public treasury",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_014"
  },
  {
    "id": "umar_015",
    "title": "Which Shaʿbān?",
    "subtitle": "Becoming caliph · Dating a document",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_015"
  },
  {
    "id": "umar_016",
    "title": "A Title That Would Keep Growing",
    "subtitle": "Becoming caliph · Amīr al-Muʾminīn",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_016"
  },
  {
    "id": "umar_017",
    "title": "The Reminder That Stopped an Argument",
    "subtitle": "A leader’s daily choices · Restraint",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_017"
  },
  {
    "id": "umar_018",
    "title": "The Scent Left on a Hand",
    "subtitle": "A leader’s daily choices · Avoiding special treatment",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_018"
  },
  {
    "id": "umar_019",
    "title": "Two Purses and One Request",
    "subtitle": "A leader’s daily choices · Public and private money",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_019"
  },
  {
    "id": "umar_020",
    "title": "The Woman Who Caught Up",
    "subtitle": "A leader’s daily choices · Listening in the marketplace",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_020"
  },
  {
    "id": "umar_021",
    "title": "Before Opening a Stall",
    "subtitle": "Families and the marketplace · Learning fair trade",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_021"
  },
  {
    "id": "umar_022",
    "title": "When Nobody Could See the Milk",
    "subtitle": "Families and the marketplace · Honesty in private",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_022"
  },
  {
    "id": "umar_023",
    "title": "A Rule Changed by a Baby’s Cry",
    "subtitle": "Families and the marketplace · Listening to families",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_023"
  },
  {
    "id": "umar_024",
    "title": "Four Days for a Fish",
    "subtitle": "Families and the marketplace · Kindness to animals",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_024"
  },
  {
    "id": "umar_025",
    "title": "The Visitor Who Went Home",
    "subtitle": "Listening and learning · Asking permission",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_025"
  },
  {
    "id": "umar_026",
    "title": "What Can We Really Know?",
    "subtitle": "Listening and learning · Actions and intentions",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_026"
  },
  {
    "id": "umar_027",
    "title": "When the Teachers Travelled",
    "subtitle": "Listening and learning · Sharing knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_027"
  },
  {
    "id": "umar_028",
    "title": "A Poet’s Choice of Words",
    "subtitle": "Listening and learning · Clear speech",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_028"
  },
  {
    "id": "umar_029",
    "title": "Between Two Oases",
    "subtitle": "Roads, water and food · Help for travellers",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_029"
  },
  {
    "id": "umar_030",
    "title": "A Channel Under the Sand",
    "subtitle": "Roads, water and food · Restoring a waterway",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_030"
  },
  {
    "id": "umar_031",
    "title": "The Plate Set Aside",
    "subtitle": "Roads, water and food · Sharing hardship",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_031"
  },
  {
    "id": "umar_032",
    "title": "A Spoonful at a Time",
    "subtitle": "Roads, water and food · Practical help",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_032"
  },
  {
    "id": "umar_033",
    "title": "Flour by Land and Sea",
    "subtitle": "Relief, prayer and consultation · Organising relief",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_033"
  },
  {
    "id": "umar_034",
    "title": "Asking for Rain",
    "subtitle": "Relief, prayer and consultation · Prayer in a drought",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "umar_034"
  },
  {
    "id": "umar_035",
    "title": "A Halt at Sargh",
    "subtitle": "Relief, prayer and consultation · Seeking advice",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_035"
  },
  {
    "id": "umar_036",
    "title": "Two Sides of a Valley",
    "subtitle": "Relief, prayer and consultation · Trust and choice",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_036"
  },
  {
    "id": "umar_037",
    "title": "Two Fields of the Same Size",
    "subtitle": "Land, records and justice · Measuring land fairly",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_037"
  },
  {
    "id": "umar_038",
    "title": "A Name and an Amount",
    "subtitle": "Land, records and justice · Keeping public records",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "umar_038"
  },
  {
    "id": "umar_039",
    "title": "A Fair Hearing",
    "subtitle": "Land, records and justice · Advice to judges",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_039"
  },
  {
    "id": "umar_040",
    "title": "Before the Traders Part",
    "subtitle": "Land, records and justice · A choice in a sale",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "umar_040"
  },
  {
    "id": "faith6_bridge",
    "title": "A Bridge of Two Colours",
    "subtitle": "The Companions",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith6_bridge"
  },
  {
    "id": "faith6_friends",
    "title": "The Name on the Envelope",
    "subtitle": "The friends of Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_friends"
  },
  {
    "id": "faith6_neighbour",
    "title": "Two Invitations",
    "subtitle": "Belief, disbelief and fairness",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_neighbour"
  },
  {
    "id": "faith6_ledger",
    "title": "The Unfinished Correction",
    "subtitle": "Major sins and repentance",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_ledger"
  },
  {
    "id": "faith6_voice",
    "title": "A Recording in the Roof",
    "subtitle": "Jinn and the unseen",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_voice"
  },
  {
    "id": "faith6_knot",
    "title": "The Knot by the Gate",
    "subtitle": "Sihr, protection and suspicion",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_knot"
  },
  {
    "id": "faith6_podium",
    "title": "The Other Name on the Poster",
    "subtitle": "Humility",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_podium"
  },
  {
    "id": "faith6_whistle",
    "title": "Seven Seconds on the Clock",
    "subtitle": "Self-control",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_whistle"
  },
  {
    "id": "faith6_lens",
    "title": "The Camera Already in the Cupboard",
    "subtitle": "Contentment",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_lens"
  },
  {
    "id": "faith6_curtain",
    "title": "A Gap in the Curtain",
    "subtitle": "Modesty and privacy",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_curtain"
  },
  {
    "id": "faith6_fund",
    "title": "Two Lines in the Accounts",
    "subtitle": "Zakat and its recipients",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith6_fund"
  },
  {
    "id": "faith6_forty",
    "title": "Forty Squares and One Coin",
    "subtitle": "Calculating zakat on savings",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith6_forty"
  },
  {
    "id": "faith6_ramp",
    "title": "An Empty Coin Purse",
    "subtitle": "Voluntary charity",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_ramp"
  },
  {
    "id": "faith6_ability",
    "title": "The Suitcase That Stayed Home",
    "subtitle": "The meaning of Hajj",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith6_ability"
  },
  {
    "id": "faith6_plain",
    "title": "The Missing Plain",
    "subtitle": "Essential rites of Hajj",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith6_plain"
  },
  {
    "id": "faith6_route",
    "title": "Postcards Without Dates",
    "subtitle": "Following the Hajj journey",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith6_route"
  },
  {
    "id": "faith6_seven",
    "title": "The Seventh Crossing",
    "subtitle": "Umrah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith6_seven"
  },
  {
    "id": "faith6_three",
    "title": "Three Pilgrims at One Table",
    "subtitle": "Ifrad, Qiran and Tamattu",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith6_three"
  },
  {
    "id": "faith6_gift",
    "title": "A Receipt From Mina",
    "subtitle": "Hady and sharing food",
    "subjectId": "islamic-history",
    "topicId": "islam_fiqh",
    "questionCount": 10,
    "bankId": "faith6_gift"
  },
  {
    "id": "faith6_visit",
    "title": "The Last Stop on the Ticket",
    "subtitle": "Ziyarah and visiting Madinah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith6_visit"
  },
  {
    "id": "faith6_birth",
    "title": "The Card Beside the Cradle",
    "subtitle": "Remembering Allah at an aqiqah",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith6_birth"
  },
  {
    "id": "faith6_ferry",
    "title": "The Ferry Pulls Away",
    "subtitle": "Farewell and travel prayers",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith6_ferry"
  },
  {
    "id": "faith6_town",
    "title": "The Lights Beyond the Hill",
    "subtitle": "Entering a town and seeking safety",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith6_town"
  },
  {
    "id": "faith6_keys",
    "title": "After the Hall Fell Silent",
    "subtitle": "Dua in difficulty and loss",
    "subjectId": "islamic-history",
    "topicId": "islam_worship",
    "questionCount": 10,
    "bankId": "faith6_keys"
  },
  {
    "id": "faith6_tent",
    "title": "A Picnic in Three Languages",
    "subtitle": "Arabic prepositions, ordinals and fractions",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_tent"
  },
  {
    "id": "faith6_columns",
    "title": "The Question Above the Valley",
    "subtitle": "Hud and the people of Ad",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith6_columns"
  },
  {
    "id": "faith6_cloud",
    "title": "What the Cloud Carried",
    "subtitle": "The warning to Ad",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith6_cloud"
  },
  {
    "id": "faith6_margin",
    "title": "The Question in the Margin",
    "subtitle": "Ayyub and patience",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith6_margin"
  },
  {
    "id": "faith6_spring",
    "title": "Water Beneath His Feet",
    "subtitle": "Allah’s mercy to Ayyub",
    "subjectId": "islamic-history",
    "topicId": "islam_prophets",
    "questionCount": 10,
    "bankId": "faith6_spring"
  },
  {
    "id": "faith6_badr",
    "title": "Two Paths to Badr",
    "subtitle": "Madinah and the Battle of Badr",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith6_badr"
  },
  {
    "id": "faith6_hill",
    "title": "The View From the Hill",
    "subtitle": "The Battle of Uhud",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith6_hill"
  },
  {
    "id": "faith6_trench",
    "title": "A Line Across Open Ground",
    "subtitle": "The Battle of the Trench",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith6_trench"
  },
  {
    "id": "faith6_treaty",
    "title": "A Journey That Ended Early",
    "subtitle": "The Treaty of Hudaybiyyah",
    "subjectId": "islamic-history",
    "topicId": "islam_seerah",
    "questionCount": 10,
    "bankId": "faith6_treaty"
  },
  {
    "id": "faith6_third",
    "title": "A Question About Giving",
    "subtitle": "Sa’d ibn Abi Waqqas",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith6_third"
  },
  {
    "id": "faith6_reciter",
    "title": "The Listener’s Tears",
    "subtitle": "Abdullah ibn Masud",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith6_reciter"
  },
  {
    "id": "faith6_visitor",
    "title": "Why Umm Ayman Wept",
    "subtitle": "Barakah, known as Umm Ayman",
    "subjectId": "islamic-history",
    "topicId": "islam_history",
    "questionCount": 10,
    "bankId": "faith6_visitor"
  },
  {
    "id": "faith6_victory",
    "title": "The Last Line of the Speech",
    "subtitle": "Surah an-Nasr",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_victory"
  },
  {
    "id": "faith6_boundary",
    "title": "The Translation That Changed the Poster",
    "subtitle": "Surah al-Kafirun",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_boundary"
  },
  {
    "id": "faith6_abundance",
    "title": "A Word Bigger Than the Box",
    "subtitle": "Surah al-Kawthar",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_abundance"
  },
  {
    "id": "faith6_loan",
    "title": "The Measuring Cup Next Door",
    "subtitle": "Surah al-Ma’un",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_loan"
  },
  {
    "id": "faith6_caravan",
    "title": "Two Seasons on a Map",
    "subtitle": "Surah Quraysh",
    "subjectId": "islamic-history",
    "topicId": "islam_quran",
    "questionCount": 10,
    "bankId": "faith6_caravan"
  },
  {
    "id": "faith6_return",
    "title": "The Compass on the Wrong Shelf",
    "subtitle": "Tawbah and making amends",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_return"
  },
  {
    "id": "faith6_mat",
    "title": "The Match After the Match",
    "subtitle": "Strength and restraint",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_mat"
  },
  {
    "id": "faith6_greeting",
    "title": "The Quiet End of the Table",
    "subtitle": "Ulfah and warmth between people",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_greeting"
  },
  {
    "id": "faith6_wheel",
    "title": "The Bicycle That Clicked",
    "subtitle": "Honesty in trade",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_wheel"
  },
  {
    "id": "faith6_signs",
    "title": "Three Ticks in a Notebook",
    "subtitle": "Recognising hypocrisy in conduct",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_signs"
  },
  {
    "id": "faith6_desk",
    "title": "The Desk by the Window",
    "subtitle": "Hubb and wanting good for others",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_desk"
  },
  {
    "id": "faith6_hands",
    "title": "Before You Press Send",
    "subtitle": "Keeping others safe from words and actions",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_hands"
  },
  {
    "id": "faith6_body",
    "title": "One Hand in a Sling",
    "subtitle": "Takaful and mutual care",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_body"
  },
  {
    "id": "faith6_path",
    "title": "A Question Worth the Walk",
    "subtitle": "Ilm and seeking knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_path"
  },
  {
    "id": "faith6_pair",
    "title": "A Pause in the Right Place",
    "subtitle": "Learning and teaching the Qur’an",
    "subjectId": "islamic-history",
    "topicId": "islam_hadith",
    "questionCount": 10,
    "bankId": "faith6_pair"
  },
  {
    "id": "faith6_pledge",
    "title": "The Last Signature",
    "subtitle": "Conviction under pressure",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_pledge"
  },
  {
    "id": "faith6_wit",
    "title": "A Riddle in the Rain",
    "subtitle": "Wit and careful questions",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_wit"
  },
  {
    "id": "faith6_shade",
    "title": "Room in the Shade",
    "subtitle": "Virtue and kindness to animals",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_shade"
  },
  {
    "id": "faith6_wings",
    "title": "A Feather on the Step",
    "subtitle": "Devotion through quiet service",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_wings"
  },
  {
    "id": "faith6_jewel",
    "title": "The Necklace in the Blue Box",
    "subtitle": "Accepting loss and returning a trust",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_jewel"
  },
  {
    "id": "faith6_legacy",
    "title": "The Inheritance in the Reading Room",
    "subtitle": "Passing knowledge on",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_legacy"
  },
  {
    "id": "faith6_honour",
    "title": "A Name on the Repair List",
    "subtitle": "Dignity and avoiding ridicule",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_honour"
  },
  {
    "id": "faith6_debt",
    "title": "The Payment Nobody Expected",
    "subtitle": "Integrity when repaying a debt",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_debt"
  },
  {
    "id": "faith6_tools",
    "title": "The Gate That Would Not Open",
    "subtitle": "Wisdom and practical knowledge",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_tools"
  },
  {
    "id": "faith6_widow",
    "title": "A Place at the Market",
    "subtitle": "Faith, effort and reliance on Allah",
    "subjectId": "islamic-history",
    "topicId": "islam_manners",
    "questionCount": 10,
    "bankId": "faith6_widow"
  }
];
const READING_BOOKS = [{"id":"saadi","title":"The Stories of the Prophets","page":"prophets.html","chapters":[{"title":"Introduction","lessons":["saadi_reading"]},{"title":"Ādam","lessons":["saadi_adam","saadi_more_turn"]},{"title":"Nūḥ","lessons":["saadi_nuh","saadi_more_voice"]},{"title":"Hūd","lessons":["saadi_hud","saadi_more_gifts"]},{"title":"Ṣāliḥ","lessons":["saadi_salih","saadi_more_time"]},{"title":"Ibrāhīm","lessons":["saadi_ibrahim","saadi_more_family","saadi_guest"]},{"title":"Lūṭ","lessons":["saadi_lut","saadi_more_guests"]},{"title":"Shuʿayb","lessons":["saadi_market","saadi_more_profit"]},{"title":"Mūsā and Hārūn","lessons":["saadi_river","saadi_more_road","saadi_work","saadi_more_hire","saadi_brothers"]},{"title":"Yūnus","lessons":["saadi_yunus","saadi_more_cry"]},{"title":"Dāwūd and Sulaymān","lessons":["saadi_dawud","saadi_more_strength","saadi_sulayman","saadi_more_return"]},{"title":"Ayyūb","lessons":["saadi_ayyub","saadi_more_comfort"]},{"title":"Al-Khiḍr and Mūsā","lessons":["saadi_more_journey","learning_from_musa","saadi_khidr","saadi_more_wait"]},{"title":"ʿĪsā, Maryam, Zakariyyā and Yaḥyā","lessons":["saadi_maryam","saadi_more_steadfast"]},{"title":"Yūsuf and Yaʿqūb","lessons":["saadi_confidence","saadi_more_light","saadi_counsel","saadi_more_load","saadi_reunion","saadi_more_thanks"]},{"title":"People of the Cave","lessons":["saadi_cave","cave_shared_errand","saadi_more_refuge"]},{"title":"Closing review","lessons":["saadi_review"]}],"newPrefix":"saadi_more_"},{"id":"luqman","title":"The Wisdom of Hakim Luqman","page":"luqman.html","chapters":[{"title":"Opening the book","lessons":["luqman_gem_opening","luqman_gem_visitor","luqman_heart_tongue"]},{"title":"A father’s counsel","lessons":["luqman_gem_thanks","luqman_advice"]},{"title":"Company and conversation","lessons":["luqman_gem_rain","luqman_gem_crossing","luqman_gem_dawn","luqman_gem_pause","luqman_more_pencils"]},{"title":"Friendship and priorities","lessons":["luqman_gem_messenger","luqman_more_labels","luqman_gem_experience","luqman_gem_boat","luqman_gem_benefit"]},{"title":"Everyday choices","lessons":["luqman_gem_silver","luqman_more_sound","luqman_gem_fire","luqman_more_scorecard","luqman_gem_hope","luqman_gem_gathering"]},{"title":"Responsibilities and travel","lessons":["luqman_gem_small","luqman_gem_travel","luqman_gem_road","luqman_more_register"]},{"title":"Questions and replies","lessons":["luqman_gem_manners","luqman_gem_measure","luqman_more_caption"]},{"title":"Pictures in words","lessons":["luqman_gem_firewood","luqman_gem_fields","luqman_gem_limits","luqman_more_kites","luqman_more_train"]},{"title":"Closing reflection","lessons":["luqman_gem_close"]}],"newPrefix":"luqman_more_"},{"id":"shamail","title":"The Sublime Beauty of the Prophet","page":"shamail.html","chapters":[{"title":"Meeting the compiler","lessons":["shamail_pages"]},{"title":"What witnesses noticed","lessons":["shamail_moon","shamail_hair","shamail_father"]},{"title":"Dress and daily life","lessons":["shamail_garment","shamail_more_cloth","shamail_sandals","shamail_letters","shamail_pace","shamail_posture","shamail_more_cushion"]},{"title":"At the table","lessons":["shamail_barley","shamail_more_bread","shamail_more_guest","shamail_gourd","shamail_more_breakfast","shamail_invitation","shamail_more_remember"]},{"title":"Fruit, drink and fragrance","lessons":["shamail_harvest","shamail_more_milk","zamzam_drinking_reports","shamail_more_jug","shamail_fragrance"]},{"title":"Words and laughter","lessons":["prophet_speech_smile","shamail_more_ride","shamail_laughter","shamail_more_market","shamail_more_poet","shamail_listening"]},{"title":"Worship through the day","lessons":["shamail_bedtime","shamail_night","shamail_more_watch","shamail_more_seated","shamail_more_dawn","shamail_morning","shamail_fasts","shamail_more_month","shamail_recitation","shamail_more_voice","shamail_tears"]},{"title":"Home and character","lessons":["shamail_home","shamail_more_welcome","shamail_neighbour","shamail_more_service","shamail_more_door","shamail_more_tray","shamail_names","shamail_dates"]},{"title":"Farewell and remembrance","lessons":["shamail_curtain","shamail_legacy","shamail_dream"]},{"title":"Reading the appendices","lessons":["shamail_family","shamail_service","shamail_scope"]}],"newPrefix":"shamail_more_"},{"id":"early-days","title":"Early Days by Ibn Kathīr","page":"early-days.html","chapters":[{"title":"Opening the book","lessons":["early_more_edition","early_editors","early_author","early_more_sermon"]},{"title":"Questions about creation","lessons":["early_care","early_more_pasture","early_yemen","early_land"]},{"title":"Water, gardens and the sky","lessons":["sea_and_stars","early_ships","early_more_rivers","early_garden","early_look","early_more_eclipse","early_clouds"]},{"title":"Angels and the people they meet","lessons":["early_rows","early_more_horizon","early_hope","angels_prayer_record","early_gates","early_circle","early_more_help"]},{"title":"Listening and seeking refuge","lessons":["jinn_listen","early_listeners","early_more_anger","early_refuge","early_more_home"]},{"title":"Ādam and the first generations","lessons":["creation_of_adam","early_more_debate","early_greeting","qabil_and_habil","early_more_fruit","prophet_idris"]},{"title":"Nūḥ and his family","lessons":["early_more_word","prophet_nuh","early_forgiveness","early_more_worth","early_waves","early_more_thanks","early_counsel"]},{"title":"Hūd and Ṣāliḥ","lessons":["prophet_hud","early_more_heights","early_rain","prophet_salih","early_more_orchard","early_valley"]},{"title":"Ibrāhīm and the Sacred House","lessons":["ibrahim_idols_and_fire","early_provider","ibrahim_migration_birds","hajar_and_zamzam","early_door","ibrahim_sacrifice","glad_tidings_ishaq","building_the_kaaba","early_more_stone","early_more_design","early_example","early_more_honour"]},{"title":"Lūṭ, Shuʿayb and the next generation","lessons":["early_plea","prophet_lut","prophet_shuayb","early_reply","early_more_near","prophet_ismaeel","prophet_ishaq_legacy"]},{"title":"Yūsuf and his family","lessons":["yusuf_dream_and_well","early_more_shirt","yusuf_trial_and_prison","yusuf_king_dream_and_storehouses","yusuf_brothers_return","early_caravan","early_more_scent","yusuf_forgiveness_and_reunion"]},{"title":"From Ayyūb to Yūnus","lessons":["prophet_ayyoob","early_more_visitors","dhul_kifl","people_of_al_rass","people_of_yaseen_town","prophet_yoonus","early_more_darkness","early_reminder"]}],"newPrefix":"early_more_"},{"id":"seerah","title":"The Life of the Prophet Muḥammad · Vol. II","page":"seerah.html","chapters":[{"title":"Refuge in Abyssinia","lessons":["sirah_refuge","sirah_recital","sirah_nile","sirah_more_king","sirah_more_honour"]},{"title":"Neighbours in Makkah","lessons":["sirah_more_goodbye","sirah_page","sirah_wheat","sirah_courtyard","sirah_more_cargo"]},{"title":"Prayer, memory and kindness","lessons":["sirah_more_cups","sirah_ease","sirah_friends","sirah_more_sisters","sirah_grapes"]},{"title":"Visitors at pilgrimage time","lessons":["sirah_more_camps","sirah_wisdom","sirah_more_visitor","sirah_unity","sirah_pledge"]},{"title":"Teaching and the second pledge","lessons":["sirah_friday","sirah_listen","sirah_more_poet","sirah_leaders","sirah_more_namesakes"]},{"title":"Families on the move","lessons":["sirah_family","sirah_escort","sirah_more_letter","sirah_more_profit","sirah_bag"]},{"title":"On the road to Madinah","lessons":["sirah_guide","sirah_shade","sirah_more_tents","sirah_tent","sirah_more_guides"]},{"title":"A new home","lessons":["sirah_cloak","sirah_more_houses","sirah_more_girls","sirah_jug","hijri_calendar","building_madinah_mosque","sirah_valley"]},{"title":"Building community","lessons":["sirah_more_tree","sirah_word","sirah_more_work","sirah_neighbours","sirah_market"]},{"title":"Sharing daily life","lessons":["sirah_palms","sirah_more_asad","sirah_birth","sirah_voice","sirah_more_roof"]},{"title":"Changes in the second year","lessons":["sirah_turn","sirah_more_earlier","sirah_fast","sirah_more_feast","sirah_turns"]},{"title":"Families and memories of Badr","lessons":["sirah_more_carpet","sirah_necklace","sirah_names","sirah_more_reception","sirah_care"]}],"newPrefix":"sirah_more_"},{"id":"hearts","title":"Winning Hearts & Souls","page":"hearts.html","chapters":[{"title":"Reading the book and its letters","lessons":["hearts_edition","merchant_questions","hearts_invitation","hearts_envoys"]},{"title":"Inside and around the Kaʿbah","lessons":["hearts_key","hearts_pillars","hearts_sanctuary"]},{"title":"Conversations at Jiʿrānah","lessons":["hearts_consent","hearts_helpers","hearts_sister"]},{"title":"Hardship on the journey to Tabūk","lessons":["hearts_tears","hearts_food","hearts_aylah"]},{"title":"Back in Madinah","lessons":["hearts_more_tent","hearts_truth","hearts_learner","hearts_announcers"]},{"title":"Questions from visiting groups","lessons":["year_of_delegations","hearts_more_news","hearts_more_voices","hearts_more_lesson","hearts_patience","hearts_trust","hearts_questions"]},{"title":"Welcoming visitors","lessons":["hearts_cushion","hearts_more_promise","hearts_jarir","hearts_more_seat","hearts_more_well","hearts_more_doorway","hearts_dates"]},{"title":"Rain, learning and service","lessons":["hearts_rain","hearts_more_visitors","hearts_more_friend","hearts_more_family","hearts_more_speech","hearts_more_greeting","hearts_more_teacher","hearts_colleagues","hearts_giving","hearts_more_letters"]},{"title":"Following the pilgrims","lessons":["hearts_more_luggage","hearts_talbiyah","hearts_crowd","hearts_hills","hearts_more_landmarks","hearts_more_stone","hearts_more_view"]},{"title":"Listening at ʿArafah","lessons":["hearts_witness","hearts_more_road","hearts_milk","hearts_pace","hearts_more_night"]},{"title":"Service on the pilgrimage","lessons":["hearts_drink","hearts_more_listeners","hearts_responsibility","hearts_more_water","hearts_more_camp","hearts_rider"]},{"title":"The final days","lessons":["hearts_confidence","hearts_waiting","hearts_farewell"]}],"newPrefix":"hearts_more_"},{"id":"miracles","title":"Miracles & Merits of Allah’s Messenger","page":"miracles.html","chapters":[{"title":"Remembering the Prophet ﷺ","lessons":["miracles_pledge","miracles_cloth","miracles_visit"]},{"title":"People close to him","lessons":["miracles_son","miracles_ship","miracles_more_barakah","miracles_more_salma","miracles_more_vineyard","miracles_more_bilal","miracles_knowledge"]},{"title":"A letter, a cup and a memory","lessons":["miracles_more_reciter","miracles_more_house","miracles_letters","miracles_more_notes","miracles_more_keeper","miracles_cup","miracles_cheeks"]},{"title":"Kindness in everyday life","lessons":["miracles_errand","miracles_more_courtesy","miracles_more_wind","miracles_sheep","miracles_more_bundle","miracles_more_morning","miracles_home"]},{"title":"Choices in private","lessons":["miracles_traveller","miracles_verse","miracles_date"]},{"title":"Reading the accounts of signs","lessons":["miracles_challenge","miracles_moon","rain_two_fridays","water_at_zawra","miracles_bags"]},{"title":"Enough to share","lessons":["miracles_spring","miracles_more_laban","miracles_more_flock","miracles_more_peg","miracles_more_measures","miracles_bread","miracles_more_bowl","miracles_more_portion","miracles_debt","miracles_more_sack","miracles_more_key"]},{"title":"A trunk, a bird and a camel","lessons":["miracles_trunk","miracles_bird","miracles_camel"]},{"title":"Questions and expectations","lessons":["miracles_conscience","miracles_timing","miracles_palms"]},{"title":"Hope for a community","lessons":["miracles_road","miracles_well","miracles_peace"]},{"title":"Listening for details","lessons":["miracles_garden","miracles_century","miracles_suffah"]},{"title":"Light and provision","lessons":["miracles_daws","miracles_lamps","miracles_meal"]}],"newPrefix":"miracles_more_"},{"id":"discourses","title":"Discourses on Islamic Way of Life · Vol. I","page":"discourses.html","chapters":[{"title":"The limits of reason","lessons":["discourses_senses","discourses_table","discourses_more_scale","discourses_more_record","discourses_experiment","discourses_judgement"]},{"title":"The month of Rajab","lessons":["discourses_moon","discourses_calendar","discourses_more_honour","discourses_fast","discourses_more_custom","discourses_kindness"]},{"title":"Being quick to do good","lessons":["discourses_guest","competing_in_good","discourses_company","discourses_mills","discourses_more_hotel","discourses_more_prize","discourses_more_gifts","discourses_envelope"]},{"title":"Making a recommendation","lessons":["discourses_more_favour","discourses_letter","recommending_fairly","discourses_more_hearing","discourses_pressure","discourses_conditions","discourses_choice"]},{"title":"What fasting teaches","lessons":["discourses_welcome","discourses_fridge","discourses_more_window","fasting_meals","discourses_habits","discourses_more_market","discourses_anger","discourses_more_morning"]},{"title":"Work, family and care","lessons":["discourses_more_home","discourses_work","discourses_treasure","discourses_care","discourses_more_circle","discourses_invitation"]},{"title":"Submission in everyday life","lessons":["discourses_more_ease","discourses_grief","discourses_more_bedside","discourses_mina","discourses_visitor","discourses_more_water","discourses_thanks"]},{"title":"Customs and worship","lessons":["discourses_more_gesture","discourses_food","discourses_more_example","discourses_tools","discourses_book","discourses_more_meeting","discourses_eid"]}],"newPrefix":"discourses_more_"},{"id":"messengers","title":"Life and Times of the Messengers","page":"messengers.html","chapters":[{"title":"Reading the book and leaving Egypt","lessons":["times_editors","musa_birth_and_return","musa_escape_to_madyan","times_more_answer","musa_called_at_tuwa","musa_harun_before_pharaoh","times_more_meeting","musa_magicians_believe","musa_patience","believer_pharaoh_family","musa_signs_egypt","pharaoh_boast","musa_night_departure","times_path","times_shore"]},{"title":"In the wilderness and on the water","lessons":["musa_after_crossing","musa_provision","musa_mountain","musa_calf","times_seventy","times_mercy","times_fairness","times_more_rich","musa_cow","times_more_learn","musa_khidr","times_sparrow","qarun_wealth","musa_pilgrimage"]},{"title":"Yūshaʿ and the Children of Israel","lessons":["times_companion","entering_the_gate","times_green","times_more_names","ilyas_al_yasa","times_thousands","talut_river","times_chest","times_more_prayer"]},{"title":"Dāwūd, Sulaymān and Jerusalem","lessons":["times_hands","times_night","times_more_voice","dawud_justice","sulayman_ant","sulayman_hoopoe","sulayman_throne","times_wind","times_more_basin","sulayman_unseen","ruined_town","times_return"]},{"title":"Yaḥyā, Maryam and the birth of ʿĪsā","lessons":["zakariyya_yahya","times_more_age","times_peace","maryam_sanctuary","times_screen","maryam_palm","times_more_name","times_dust"]},{"title":"Revelation and the messengers","lessons":["times_scriptures","isa_table","times_more_waves","times_more_teach","isa_signs","times_brothers"]},{"title":"Dhul-Qarnayn and the cave","lessons":["times_sunset","times_more_kind","dhul_qarnayn","companions_cave","times_more_threshold","times_tomorrow"]},{"title":"From a debate to a royal court","lessons":["times_discovery","two_vineyards","times_more_garden","garden_harvest","times_more_orchard","sabbath_town","luqman_advice","people_ditch","times_gifts"]},{"title":"Choices in earlier communities","lessons":["times_jurayj","travellers_blocked_cave","three_gratitude","loan_thousand_dinars","jar_of_gold","times_village","times_animals","times_kings","times_more_readers","times_more_call","reading_reports"]},{"title":"A common call and the people of Yemen","lessons":["messengers_common_call","times_submission","times_more_titles","saba_gardens","times_more_trees","times_tubba"]},{"title":"The Sacred House and its visitors","lessons":["times_more_camels","times_elephant","times_council","times_basins","times_more_duties"]},{"title":"Guests, poetry and the road to Zamzam","lessons":["times_guest","times_more_poets","times_more_table","times_verses","times_zayd","zamzam_rediscovered"]}],"newPrefix":"times_more_"},{"id":"atlas","title":"Atlas of the Islamic Conquests","page":"atlas.html","chapters":[{"title":"How to read the atlas","lessons":["atlas_contents","atlas_more_coordinates","atlas_contours","atlas_hijaz","arabian_geography","atlas_bahrain","atlas_more_market"]},{"title":"Between rivers and cities","lessons":["atlas_jazirah","atlas_madain","atlas_more_hall","atlas_mosul","atlas_nishapur","atlas_more_hari"]},{"title":"From Lake Van to Bukhara","lessons":["atlas_van","atlas_more_scholars","atlas_oxus","atlas_more_helmand","atlas_kabul","atlas_bukhara"]},{"title":"From Damascus to Sinai","lessons":["atlas_damascus","atlas_jordan","atlas_more_oasis","atlas_more_move","atlas_byblos","atlas_arish"]},{"title":"Egypt and North Africa","lessons":["atlas_more_canal","atlas_delta","atlas_fustat","atlas_fezzan","atlas_maghrib","atlas_more_kairouan"]},{"title":"Names from Spain to Sindh","lessons":["atlas_gibraltar","atlas_cordoba","atlas_stones","atlas_more_tower","atlas_more_makran","atlas_mansura"]},{"title":"Mediterranean islands and maps","lessons":["atlas_crete","atlas_palermo","atlas_malta","atlas_more_sea","atlas_idrisi","atlas_more_silver"]},{"title":"Ottoman cities and waterways","lessons":["atlas_bursa","atlas_bosphorus","atlas_edirne","atlas_more_rivers","atlas_more_ports","atlas_azov"]},{"title":"Reading across centuries","lessons":["atlas_vizier","atlas_more_banks","atlas_bornu","atlas_chronicle","atlas_columns","atlas_more_rulers"]},{"title":"People, calendars and measures","lessons":["atlas_aqiq","atlas_more_reader","atlas_benjamin","atlas_calendars","atlas_measures","atlas_more_units"]}],"newPrefix":"atlas_more_"},{"id":"duha","title":"Surah Ad-Duha","page":"duha.html","chapters":[{"title":"Comfort in Makkah · 1–5","lessons":["duha_morning","duha_promise"]},{"title":"Remembering care · 6–9","lessons":["duha_gifts","duha_shelter"]},{"title":"Kind words and gratitude · 10–11","lessons":["duha_asking","duha_thanks"]}]},{"id":"names","title":"I Know Allah by His Names · Volume 1","page":"names.html","chapters":[{"title":"Beginnings, honesty and repentance","lessons":["names_first","names_hidden","names_return"]},{"title":"What lasts and what lies ahead","lessons":["names_inherit","names_gather","names_wise"]},{"title":"Creation, judgement and majesty","lessons":["names_create","names_account","names_honour"]},{"title":"Mercy, might and hearing","lessons":["names_mercy","names_might","names_hear"]},{"title":"Gratitude, need and prayer","lessons":["names_thanks","names_need","names_rain"]}]},{"id":"lessons","title":"Islamic Lessons from the Qur’an · Part 1","page":"lessons.html","chapters":[{"title":"A welcome, a kind word and clean hands","lessons":["lessons_welcome","lessons_map","lessons_clay"]},{"title":"Preparing for prayer","lessons":["lessons_sleeve","lessons_patch","lessons_bell"]},{"title":"Gratitude and friendship","lessons":["lessons_bread","lessons_kite","lessons_bridge"]},{"title":"Privacy, moderation and respect","lessons":["lessons_pocket","lessons_melon","lessons_show"]}]},{"id":"golden","title":"60 Golden Hadiths for Children","page":"golden.html","chapters":[{"title":"Play Group · Entries 1–20","lessons":["golden_tower","golden_stall","golden_list","golden_dates"]},{"title":"Prep Group · Entries 21–40","lessons":["golden_call","golden_vase","golden_pens","golden_circle"]},{"title":"Nursery Group · Entries 41–60","lessons":["golden_garden","golden_visit","golden_path","golden_clock"]}]},{"id":"adhkaar","title":"Children’s Adhkaar & Ad’iyyah","page":"adhkaar.html","chapters":[{"title":"Asking Allah and remembering Him","lessons":["adhkaar_lace","adhkaar_tent","adhkaar_beads"]},{"title":"At home and at bedtime","lessons":["adhkaar_doors","adhkaar_night","adhkaar_pillow"]},{"title":"Morning and the call to prayer","lessons":["adhkaar_page","adhkaar_window","adhkaar_call"]},{"title":"Getting ready, travelling and rain","lessons":["adhkaar_coat","adhkaar_bus","adhkaar_cloud"]},{"title":"Illness, blessings and loss","lessons":["adhkaar_note","adhkaar_garden","adhkaar_frame"]}]},{"id":"duas","title":"Duʿā Flash Cards for Kids","page":"duas.html","chapters":[{"title":"When someone helps and when we learn","lessons":["duas_kite","duas_shadow"]},{"title":"Care for parents and good character","lessons":["duas_button","duas_mirror"]}]},{"id":"akhlaq","title":"Akhlaq Activity Book","page":"akhlaq.html","chapters":[{"title":"Waking up and keeping clean","lessons":["akhlaq_dawn","akhlaq_shade","akhlaq_hands","akhlaq_path","akhlaq_tap"]},{"title":"Clothes, privacy and the masjid","lessons":["akhlaq_coat","akhlaq_knock","akhlaq_row","akhlaq_map","akhlaq_thread"]},{"title":"Creation, home and family","lessons":["akhlaq_bee","akhlaq_hall","akhlaq_circle","akhlaq_chair","akhlaq_seat"]},{"title":"Kindness, food and sharing","lessons":["akhlaq_camel","akhlaq_letter","akhlaq_stew","akhlaq_milk","akhlaq_lamp"]},{"title":"Everyday words and friendships","lessons":["akhlaq_sneeze","akhlaq_bench","akhlaq_chalk","akhlaq_team","akhlaq_voice"]},{"title":"School, neighbours and responsibility","lessons":["akhlaq_page","akhlaq_gate","akhlaq_wheel","akhlaq_well","akhlaq_night"]}]},{"id":"akhlaq4","title":"Grade 4 Akhlaq","page":"akhlaq4.html","chapters":[{"title":"Character, family and guests","lessons":["akhlaq4_badge","akhlaq4_vase","akhlaq4_knitting","akhlaq4_visit","akhlaq4_drum"]},{"title":"Forgiveness, rights and community","lessons":["akhlaq4_bridge","akhlaq4_print","akhlaq4_list","akhlaq4_chat"]},{"title":"Honesty, charity and learning","lessons":["akhlaq4_clock","akhlaq4_tune","akhlaq4_ticket","akhlaq4_ink","akhlaq4_pot"]},{"title":"Accountability, prayer and faith","lessons":["akhlaq4_stamp","akhlaq4_voice","akhlaq4_box","akhlaq4_gift","akhlaq4_captain"]}]},{"id":"junior","title":"My First Islamic Studies Book · Junior Level","page":"junior.html","chapters":[{"title":"Belief and worship","lessons":["junior_kite","junior_tracks","junior_quiet","junior_ladder","junior_case"]},{"title":"Faith and revelation","lessons":["junior_visitor","junior_spines","junior_grain","junior_mirror","junior_ribbon"]},{"title":"Preparing for prayer","lessons":["junior_sleeve","junior_camp","junior_opening","junior_pause","junior_ending"]},{"title":"Prophets and Companions","lessons":["junior_pair","junior_blanket","junior_ship","junior_branches","junior_names"]},{"title":"Everyday manners and the calendar","lessons":["junior_hall","junior_path","junior_whisper","junior_soup","junior_moon"]},{"title":"Remembrance, reading and review","lessons":["junior_scales","junior_wool","junior_ladle","junior_clues","junior_door"]}]},{"id":"tarbiyah3","title":"Islamic Studies & Tarbiyah · Grade 3","page":"tarbiyah3.html","chapters":[{"title":"Asking Allah and learning with care","lessons":["tarbiyah3_lantern","tarbiyah3_lunch","tarbiyah3_steps","tarbiyah3_pen","tarbiyah3_voices"]},{"title":"Family, faith and good character","lessons":["tarbiyah3_dawn","tarbiyah3_album","tarbiyah3_signal","tarbiyah3_fig","tarbiyah3_notes"]},{"title":"Trust, fairness and generosity","lessons":["tarbiyah3_rope","tarbiyah3_cloth","tarbiyah3_field","tarbiyah3_knot","tarbiyah3_bucket"]},{"title":"Promises, revelation and responsibility","lessons":["tarbiyah3_promise","tarbiyah3_satchel","tarbiyah3_shelter","tarbiyah3_walk","tarbiyah3_counter"]},{"title":"Sincere worship and everyday choices","lessons":["tarbiyah3_ticket","tarbiyah3_cousin","tarbiyah3_tiles","tarbiyah3_runner","tarbiyah3_prize"]}]},{"id":"ilove2","title":"I Love Islam · International Edition 2","page":"ilove2.html","chapters":[{"title":"Faith in daily life","lessons":["ilove2_brush","ilove2_garden","ilove2_crow","ilove2_peak","ilove2_table","ilove2_ticket"]},{"title":"The Prophet’s life and example","lessons":["ilove2_seasons","ilove2_names","ilove2_mat","ilove2_stall","ilove2_partners","ilove2_wait"]},{"title":"Learning to worship","lessons":["ilove2_tap","ilove2_pattern","ilove2_coach","ilove2_sip"]},{"title":"Three special cities","lessons":["ilove2_arrows","ilove2_home","ilove2_route"]},{"title":"Good character at home and away","lessons":["ilove2_hero","ilove2_pouch","ilove2_post","ilove2_group","ilove2_turn","ilove2_room"]}]},{"id":"faith1","title":"My Faith Islam · Grade 1","page":"faith1.html","chapters":[{"title":"Beliefs","lessons":["faith1_need","faith1_orchard","faith1_tent"]},{"title":"Character","lessons":["faith1_volume","faith1_voices","faith1_shade"]},{"title":"Cleanliness and worship","lessons":["faith1_three","faith1_soap","faith1_cloth"]},{"title":"Daily prayers and manners","lessons":["faith1_start","faith1_words","faith1_fold","faith1_sour","faith1_quilt","faith1_bench","faith1_echo","faith1_outside","faith1_puddle","faith1_zip","faith1_wheel","faith1_tomorrow"]},{"title":"Stories of the prophets","lessons":["faith1_sky","faith1_names"]},{"title":"The life of Prophet Muḥammad ﷺ","lessons":["faith1_family","faith1_road","faith1_comfort"]},{"title":"Companions and teachers","lessons":["faith1_brave","faith1_ask"]}]},{"id":"faith2","title":"My Faith Islam · Grade 2","page":"faith2.html","chapters":[{"title":"Beliefs","lessons":["faith2_envelope","faith2_line","faith2_seeds"]},{"title":"Character","lessons":["faith2_minutes","faith2_basket","faith2_boundary"]},{"title":"Cleanliness and worship","lessons":["faith2_drop","faith2_tower","faith2_light","faith2_parcel"]},{"title":"Supplications and manners","lessons":["faith2_knock","faith2_pin","faith2_visit","faith2_rack","faith2_tray","faith2_days","faith2_friend"]},{"title":"Stories of the prophets","lessons":["faith2_landing","faith2_valley"]},{"title":"The life of Prophet Muḥammad ﷺ","lessons":["faith2_hurt","faith2_ring","faith2_steps","faith2_safety"]},{"title":"People in Islamic history","lessons":["faith2_pot","faith2_mill"]}]},{"id":"faith3","title":"My Faith Islam · Grade 3","page":"faith3.html","chapters":[{"title":"Beliefs","lessons":["faith3_voices","faith3_hoof","faith3_thread"]},{"title":"Character","lessons":["faith3_date","faith3_sun","faith3_plate"]},{"title":"Cleanliness and worship","lessons":["faith3_dust","faith3_tokens","faith3_tongue","faith3_bag"]},{"title":"Supplications and manners","lessons":["faith3_space","faith3_jug","faith3_list","faith3_slope","faith3_box","faith3_count","faith3_reply"]},{"title":"Stories of the prophets","lessons":["faith3_helper","faith3_table"]},{"title":"The life of Prophet Muḥammad ﷺ","lessons":["faith3_village","faith3_sheep","faith3_dawn","faith3_hillside","faith3_welcome","faith3_wait","faith3_chapter"]},{"title":"People in Islamic history","lessons":["faith3_caravan","faith3_meal"]}]},{"id":"faith4","title":"My Faith Islam · Grade 4","page":"faith4.html","chapters":[{"title":"Beliefs","lessons":["faith4_sprout","faith4_whisper","faith4_scroll"]},{"title":"Character","lessons":["faith4_chairs","faith4_cry","faith4_drawer"]},{"title":"Cleanliness and worship","lessons":["faith4_pace","faith4_tracks","faith4_shade","faith4_labels","faith4_once"]},{"title":"Supplications and manners","lessons":["faith4_opening","faith4_rise","faith4_circle","faith4_families","faith4_pardon","faith4_peace","faith4_year","faith4_map"]},{"title":"Stories of the prophets","lessons":["faith4_promise","faith4_silver","faith4_grain","faith4_cup","faith4_wind"]},{"title":"The life of Prophet Muḥammad ﷺ","lessons":["faith4_name","faith4_words","faith4_seat","faith4_report","faith4_support"]},{"title":"People in Islamic history","lessons":["faith4_quiet","faith4_honour"]}]},{"id":"faith5","title":"My Faith Islam · Grade 5","page":"faith5.html","chapters":[{"title":"Beliefs","lessons":["faith5_arrows","faith5_speck","faith5_wind","faith5_shelf"]},{"title":"Character","lessons":["faith5_score","faith5_keys","faith5_lens","faith5_line","faith5_bridge","faith5_pencils"]},{"title":"Prayer and fasting","lessons":["faith5_clock","faith5_cards","faith5_turns","faith5_greeting","faith5_row","faith5_fold","faith5_odd","faith5_bookmark","faith5_journey","faith5_dawn","faith5_sip"]},{"title":"Supplications, manners and Arabic","lessons":["faith5_calls","faith5_verbs","faith5_circles","faith5_moon","faith5_rain","faith5_fig","faith5_box","faith5_tiles"]}]},{"id":"faith6","title":"My Faith Islam · Grade 6","page":"faith6.html","chapters":[{"title":"Belief and responsibility","lessons":["faith6_bridge","faith6_friends","faith6_neighbour","faith6_ledger","faith6_voice","faith6_knot"]},{"title":"Character in everyday life","lessons":["faith6_podium","faith6_whistle","faith6_lens","faith6_curtain"]},{"title":"Giving and pilgrimage","lessons":["faith6_fund","faith6_forty","faith6_ramp","faith6_ability","faith6_plain","faith6_route","faith6_seven","faith6_three","faith6_gift","faith6_visit"]},{"title":"Supplications, manners and Arabic","lessons":["faith6_birth","faith6_ferry","faith6_town","faith6_keys","faith6_tent"]},{"title":"Stories of Hud and Ayyub","lessons":["faith6_columns","faith6_cloud","faith6_margin","faith6_spring"]},{"title":"The Prophet Muhammad ﷺ in Madinah","lessons":["faith6_badr","faith6_hill","faith6_trench","faith6_treaty"]},{"title":"People in Islamic history","lessons":["faith6_third","faith6_reciter","faith6_visitor"]},{"title":"Understanding the Qur’an","lessons":["faith6_victory","faith6_boundary","faith6_abundance","faith6_loan","faith6_caravan"]},{"title":"Hadith in daily life","lessons":["faith6_return","faith6_mat","faith6_greeting","faith6_wheel","faith6_signs","faith6_desk","faith6_hands","faith6_body","faith6_path","faith6_pair"]},{"title":"Choices and consequences","lessons":["faith6_pledge","faith6_wit","faith6_shade","faith6_wings","faith6_jewel","faith6_legacy","faith6_honour","faith6_debt","faith6_tools","faith6_widow"]}]},{"id":"faith7a","title":"My Faith Islaam · Book 7a","page":"faith7a.html","chapters":[{"title":"Beliefs and scholarship","lessons":["faith7a_hour","faith7a_roster","faith7a_opening","faith7a_iron","faith7a_apology","faith7a_shelves","faith7a_judge","faith7a_questions","faith7a_mirror"]},{"title":"Character","lessons":["faith7a_photo","faith7a_search","faith7a_chalk","faith7a_tray","faith7a_whistle"]},{"title":"Family life and responsibilities","lessons":["faith7a_knock","faith7a_invitation","faith7a_basket","faith7a_lastline","faith7a_calendar","faith7a_backpack","faith7a_name"]},{"title":"Supplications, funerals and inheritance","lessons":["faith7a_steady","faith7a_quiet","faith7a_rows","faith7a_path","faith7a_condition","faith7a_ledger"]}]},{"id":"faith7b","title":"My Faith Islaam · Book 7b","page":"faith7b.html","chapters":[{"title":"Stories of the prophets","lessons":["faith7b_city","faith7b_deck","faith7b_turn","faith7b_voices","faith7b_stone"]},{"title":"The life of Prophet Muḥammad ﷺ","lessons":["faith7b_orchard","faith7b_echo","faith7b_tomorrow","faith7b_absent","faith7b_familiar"]},{"title":"Islamic history","lessons":["faith7b_memory","faith7b_sheets","faith7b_hands","faith7b_visit","faith7b_banner"]},{"title":"The Qur’an and tafsīr","lessons":["faith7b_collect","faith7b_link","faith7b_except","faith7b_desk","faith7b_margin"]},{"title":"Hadith studies","lessons":["faith7b_neighbours","faith7b_chain","faith7b_routes","faith7b_index"]},{"title":"Short moral stories","lessons":["faith7b_roll","faith7b_screen","faith7b_light","faith7b_stars","faith7b_practice","faith7b_pause","faith7b_knot","faith7b_peaches","faith7b_forecast","faith7b_badges","faith7b_cups","faith7b_receipt","faith7b_window","faith7b_bench","faith7b_detour","faith7b_aprons","faith7b_cup","faith7b_clock","faith7b_packing","faith7b_shade"]}]},{"id":"isra","title":"Al Isra Wal Miʿraj · Story Book for Kids","page":"isra.html","chapters":[{"title":"The journey from Makkah to Jerusalem","lessons":["isra_signs","isra_zamzam","isra_stride","isra_gathering"]},{"title":"Welcomes in the seven heavens","lessons":["isra_adam","isra_cousins","isra_welcome","isra_brothers","isra_house","isra_visitors"]},{"title":"The Lote Tree and the gift of prayer","lessons":["isra_tree","isra_prayers","isra_intention"]},{"title":"The return to Makkah","lessons":["isra_pearls","isra_questions","isra_closing"]}]},{"id":"nightwork","title":"The Night Journey Workbook","page":"nightwork.html","chapters":[{"title":"Before and during the journey","lessons":["nightwork_learn","nightwork_comfort","nightwork_verbs","nightwork_pens"]},{"title":"Mosques, prayer and choices","lessons":["nightwork_map","nightwork_stones","nightwork_compass","nightwork_cups"]},{"title":"The prophets and their stories","lessons":["nightwork_doors","nightwork_permission","nightwork_seasons","nightwork_reply"]},{"title":"Signs and everyday conduct","lessons":["nightwork_gentle","nightwork_sky","nightwork_rivers","nightwork_words"]},{"title":"The gifts and the return","lessons":["nightwork_gifts","nightwork_chart","nightwork_trust","nightwork_message"]}]},{"id":"moon","title":"When the Moon Split · Chapter 1 Notebook","page":"moon.html","chapters":[{"title":"The family tree","lessons":["moon_branches","moon_cousins","moon_aunts","moon_circles"]},{"title":"Life in Makkah","lessons":["moon_council","moon_routes","moon_shaybah","moon_well"]},{"title":"Birth and names","lessons":["moon_parents","moon_birth","moon_fil","moon_names"]},{"title":"Childhood and care","lessons":["moon_care","moon_play","moon_shelter","moon_caravan"]}]},{"id":"exemplar","title":"Muhammad ﷺ · An Exemplar of Love, Humility and Compassion","page":"exemplar.html","chapters":[{"title":"Makkah and the early years","lessons":["exemplar_valley","exemplar_wings","exemplar_kindness","exemplar_flock"]},{"title":"Family and the first revelation","lessons":["exemplar_zayd","exemplar_read","exemplar_comfort","exemplar_bilal"]},{"title":"Hardship, hope and migration","lessons":["exemplar_boat","exemplar_greeting","exemplar_hope","exemplar_belt"]},{"title":"A community in Madinah","lessons":["exemplar_caravan","exemplar_market","exemplar_turn","exemplar_milk"]},{"title":"Care and leadership under pressure","lessons":["exemplar_shirt","exemplar_post","exemplar_umamah","exemplar_counsel"]},{"title":"Returning to Makkah and facing loss","lessons":["exemplar_days","exemplar_hand","exemplar_home","exemplar_tears"]},{"title":"The final Ramadan and farewell","lessons":["exemplar_review","exemplar_pace","exemplar_message","exemplar_steady"]}]},{"id":"lifekids","title":"Prophet Muhammad ﷺ Life Story for Kids","page":"lifekids.html","chapters":[{"title":"Family and early care","lessons":["lifekids_ribbon","lifekids_bowl"]},{"title":"Childhood and truthfulness","lessons":["lifekids_basin","lifekids_hill"]},{"title":"Honesty and gentleness","lessons":["lifekids_key","lifekids_cloak"]},{"title":"Love for the community","lessons":["lifekids_brothers","lifekids_prayer"]},{"title":"Kindness and trust at home","lessons":["lifekids_quiet","lifekids_tomorrow"]}]},{"id":"firstquran","title":"My First Quran Storybook","page":"firstquran.html","chapters":[{"title":"Creation and the first family","lessons":["firstquran_begin","firstquran_names","firstquran_pride","firstquran_river","firstquran_bee","firstquran_return"]},{"title":"Choices and warnings","lessons":["firstquran_ground","firstquran_ark","firstquran_cloud","firstquran_turns"]},{"title":"Ibrāhīm and his family","lessons":["firstquran_silent","firstquran_setting","firstquran_water","firstquran_test","firstquran_meal","firstquran_walls","firstquran_roads"]},{"title":"Trust through hardship","lessons":["firstquran_bucket","firstquran_grain","firstquran_measure","firstquran_spring","firstquran_shore","firstquran_keys","firstquran_years"]},{"title":"Wise words and unexpected gifts","lessons":["firstquran_seed","firstquran_coin","firstquran_sanctuary","firstquran_dates","firstquran_table","firstquran_gardens"]},{"title":"The journeys of Mūsā","lessons":["firstquran_sister","firstquran_shade","firstquran_stick","firstquran_ropes","firstquran_crossing","firstquran_mountain","firstquran_calf"]},{"title":"Power and gratitude","lessons":["firstquran_handful","firstquran_ant","firstquran_letter","firstquran_staff","firstquran_barrier"]}]},{"id":"isakids","title":"Story of Prophet Isa","page":"isakids.html","chapters":[{"title":"A messenger and his family","lessons":["isakids_begin","isakids_provision","isakids_basket"]},{"title":"Maryam and the birth of ʿĪsā","lessons":["isakids_news","isakids_palm","isakids_home"]},{"title":"Prayer, gratitude and the cradle","lessons":["isakids_waiting","isakids_meal","isakids_cradle"]},{"title":"Signs, message and return","lessons":["isakids_clay","isakids_names","isakids_return"]}]},{"id":"musaisa","title":"The Amazing Story of Prophet Musa and Isa","page":"musaisa.html","chapters":[{"title":"Mūsā · A family by the river","lessons":["musaisa_begin","musaisa_shore","musaisa_watch"]},{"title":"Mūsā · Courage and hard choices","lessons":["musaisa_house","musaisa_fight","musaisa_well"]},{"title":"Mūsā · Work, worship and a helper","lessons":["musaisa_agreement","musaisa_fire","musaisa_voice"]},{"title":"Mūsā · A message and its signs","lessons":["musaisa_gentle","musaisa_signs","musaisa_promise"]},{"title":"Mūsā · A path, water and food","lessons":["musaisa_passage","musaisa_springs","musaisa_shade"]},{"title":"ʿĪsā · A messenger and his family","lessons":["isakids_begin","isakids_provision","isakids_basket"]},{"title":"ʿĪsā · Maryam and the birth of ʿĪsā","lessons":["isakids_news","isakids_palm","isakids_home"]},{"title":"ʿĪsā · Prayer, gratitude and the cradle","lessons":["isakids_waiting","isakids_meal","isakids_cradle"]},{"title":"ʿĪsā · Signs, message and return","lessons":["isakids_clay","isakids_names","isakids_return"]}]},{"id":"excellent","title":"Excellent Stories · Volume 1","page":"excellent.html","chapters":[{"title":"Kindness and character","lessons":["excellent_001","excellent_002","excellent_003","excellent_004","excellent_005","excellent_006","excellent_007","excellent_008"]},{"title":"Four family stories","lessons":["excellent_009","excellent_010","excellent_011","excellent_012"]},{"title":"Choices at home and in the community","lessons":["excellent_013","excellent_014","excellent_015","excellent_016","excellent_017","excellent_018","excellent_019","excellent_020"]},{"title":"Trust, giving and remembrance","lessons":["excellent_021","excellent_022","excellent_023","excellent_024","excellent_025","excellent_026","excellent_027","excellent_028"]},{"title":"Plans, blessings and signs","lessons":["excellent_029","excellent_030","excellent_031","excellent_032","excellent_033","excellent_034","excellent_035","excellent_036","excellent_037","excellent_038","excellent_039"]},{"title":"Courage and second chances","lessons":["excellent_040","excellent_041","excellent_042","excellent_043","excellent_044","excellent_045","excellent_046","excellent_047","excellent_048"]},{"title":"The intention behind an action","lessons":["excellent_049","excellent_050","excellent_051","excellent_052","excellent_053","excellent_054","excellent_055","excellent_056","excellent_057","excellent_058"]},{"title":"Learning and self-control","lessons":["excellent_059","excellent_060","excellent_061","excellent_062","excellent_063","excellent_064","excellent_065","excellent_066","excellent_067"]},{"title":"Faith on the journey","lessons":["excellent_068","excellent_069","excellent_070","excellent_071","excellent_072","excellent_073","excellent_074","excellent_075","excellent_076","excellent_077"]},{"title":"Fairness, forgiveness and humility","lessons":["excellent_078","excellent_079","excellent_080","excellent_081","excellent_082","excellent_083","excellent_084","excellent_085"]}]},{"id":"sahaba","title":"Stories of Sahaba Ikram","page":"sahaba.html","chapters":[{"title":"Abū Bakr al-Ṣiddīq","lessons":["sahaba_001","sahaba_002"]},{"title":"ʿUmar ibn al-Khaṭṭāb","lessons":["sahaba_003","sahaba_004"]},{"title":"ʿUthmān ibn ʿAffān","lessons":["sahaba_005","sahaba_006"]},{"title":"ʿAlī ibn Abī Ṭālib","lessons":["sahaba_007","sahaba_008"]},{"title":"Ṭalḥah ibn ʿUbaydullāh","lessons":["sahaba_009","sahaba_010"]},{"title":"Al-Zubayr ibn al-ʿAwwām","lessons":["sahaba_011","sahaba_012"]},{"title":"ʿAbd al-Raḥmān ibn ʿAwf","lessons":["sahaba_013","sahaba_014"]},{"title":"Saʿd ibn Abī Waqqāṣ","lessons":["sahaba_015","sahaba_016"]},{"title":"Saʿīd ibn Zayd","lessons":["sahaba_017","sahaba_018"]},{"title":"Abū ʿUbaydah ibn al-Jarrāḥ","lessons":["sahaba_019","sahaba_020"]},{"title":"Muʿādh ibn Jabal","lessons":["sahaba_021","sahaba_022"]},{"title":"Ḥudhayfah ibn al-Yamān","lessons":["sahaba_023","sahaba_024"]},{"title":"ʿAbdullāh ibn Rawāḥah","lessons":["sahaba_025","sahaba_026"]},{"title":"Muṣʿab ibn ʿUmayr","lessons":["sahaba_027","sahaba_028"]},{"title":"Jaʿfar ibn Abī Ṭālib","lessons":["sahaba_029","sahaba_030"]},{"title":"Bilāl ibn Rabāḥ","lessons":["sahaba_031","sahaba_032"]},{"title":"ʿAmr ibn al-Jamūḥ","lessons":["sahaba_033","sahaba_034"]},{"title":"ʿIkrimah ibn Abī Jahl","lessons":["sahaba_035","sahaba_036"]},{"title":"Abū Ṭalḥah Zayd ibn Sahl","lessons":["sahaba_037","sahaba_038"]},{"title":"Ubayy ibn Kaʿb","lessons":["sahaba_039","sahaba_040"]}]},{"id":"umar","title":"ʿUmar ibn al-Khaṭṭāb · His Life & Times, Vol. 1","page":"umar.html","chapters":[{"title":"Makkah and the Hijrah","lessons":["umar_001","umar_002","umar_003","umar_004"]},{"title":"Revelation and giving","lessons":["umar_005","umar_006","umar_007","umar_008"]},{"title":"Learning from the Prophet ﷺ and the Companions","lessons":["umar_009","umar_010","umar_011","umar_012"]},{"title":"Becoming caliph","lessons":["umar_013","umar_014","umar_015","umar_016"]},{"title":"A leader’s daily choices","lessons":["umar_017","umar_018","umar_019","umar_020"]},{"title":"Families and the marketplace","lessons":["umar_021","umar_022","umar_023","umar_024"]},{"title":"Listening and learning","lessons":["umar_025","umar_026","umar_027","umar_028"]},{"title":"Roads, water and food","lessons":["umar_029","umar_030","umar_031","umar_032"]},{"title":"Relief, prayer and consultation","lessons":["umar_033","umar_034","umar_035","umar_036"]},{"title":"Land, records and justice","lessons":["umar_037","umar_038","umar_039","umar_040"]}]},{"id":"study-guides","title":"Islamic Studies topic guides","page":"study-guides.html","chapters":[{"title":"Qur’an","lessons":["guide_islam_quran"]},{"title":"Hadith","lessons":["guide_islam_hadith"]},{"title":"Prophets’ Lives","lessons":["guide_prophets","guide_idris_ibrahim","guide_ishaq_yaqub_yusuf","guide_musa","guide_ilyas_kifl_yusha_samuel_dawud_sulaiman"]},{"title":"Our Beloved Prophet Muhammad ﷺ","lessons":["guide_last_prophet_muhammad","guide_seerah","guide_prophet_battles"]},{"title":"Sahaba & Khulafa-e-Rashideen","lessons":["guide_companions","guide_ummahat_al_muminin"]},{"title":"Islamic History","lessons":["guide_early_days_prophets","guide_islamic_history"]},{"title":"Aqeedah (Belief)","lessons":["guide_iblis_rebellion"]},{"title":"Fiqh (Islamic Rulings)","lessons":["guide_islam_fiqh"]},{"title":"Ibadah (Worship)","lessons":["guide_islam_worship"]},{"title":"Manners & Character","lessons":["guide_islam_manners"]}]}];
