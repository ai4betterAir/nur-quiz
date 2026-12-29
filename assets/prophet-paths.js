"use strict";
// Ordered by episode. A suffix selects one reading and its own questions in a shared guide.
const PROPHET_PATHS = [
  { id: "adam", title: "Adam and Eve", aliases: "Sheth Sheeth Seth Shith Hawa Hawwa Qabil Habil",
    stages: [
      ["Creation and the names Adam learnt", ["creation_of_adam", "firstquran_names", "faith1_names", "saadi_adam", "early_greeting", "guide_early_days_prophets:6", "firstquran_pride", "guide_iblis_rebellion:1", "guide_iblis_rebellion:2"]],
      ["The Garden and the return to Allah", ["ilove2_garden", "saadi_more_turn", "firstquran_return", "junior_pair", "excellent_050", "guide_early_days_prophets:7"]],
      ["The sons of Adam and the account of Sheth", ["qabil_and_habil", "ilove2_crow", "firstquran_ground", "early_more_fruit", "guide_early_days_prophets:1", "early_more_word"]],
      ["Related readings about Adam", ["early_more_debate", "times_dust", "isra_adam"]],
    ] },
  { id: "idris", title: "Idris", aliases: "Enoch",
    stages: [
      ["Idris and his place in the early accounts", ["prophet_idris", "guide_early_days_prophets:1", "guide_idris_ibrahim:1", "isra_welcome"]],
    ] },
  { id: "nuh", title: "Nuh", aliases: "Noah",
    stages: [
      ["Calling the people", ["prophet_nuh", "early_forgiveness", "tarbiyah3_voices", "saadi_more_voice", "early_more_worth", "saadi_nuh"]],
      ["The Ark and the flood", ["firstquran_ark", "ilove2_peak", "faith2_landing", "early_waves"]],
      ["Gratitude and advice to his son", ["early_more_thanks", "early_counsel", "guide_early_days_prophets:2", "junior_clues"]],
    ] },
  { id: "hud", title: "Hud", aliases: "Aad Ad",
    stages: [
      ["The call to ʿAd", ["prophet_hud", "saadi_hud", "early_more_heights", "saadi_more_gifts", "faith6_columns"]],
      ["A cloud and a warning", ["faith6_cloud", "firstquran_cloud", "early_rain", "guide_early_days_prophets:2"]],
    ] },
  { id: "salih", title: "Salih", aliases: "Saleh Thamud",
    stages: [
      ["The people of Thamud", ["prophet_salih", "saadi_salih", "early_more_orchard", "faith7b_voices"]],
      ["The she-camel and the warning", ["firstquran_turns", "faith7b_turn", "saadi_more_time", "guide_early_days_prophets:2"]],
      ["Looking back at al-Hijr", ["early_valley", "faith7b_stone"]],
    ] },
  { id: "ibrahim", title: "Ibrahim and his family · Ismail and Ishaq", aliases: "Abraham Ismael Ismail Ishmael Ismaeel Isaac Is haq Hajar Sarah Sara Kaaba Zamzam",
    stages: [
      ["The sky, the idols and the fire", ["firstquran_setting", "nightwork_sky", "early_provider", "ilove2_table", "ibrahim_idols_and_fire", "firstquran_silent", "guide_idris_ibrahim:1", "excellent_041", "guide_idris_ibrahim:2", "ibrahim_migration_birds"]],
      ["Hajar, Ismail and Zamzam", ["hajar_and_zamzam", "firstquran_water", "excellent_011", "exemplar_wings", "faith2_valley", "exemplar_valley"]],
      ["A father and his son", ["firstquran_test", "ibrahim_sacrifice", "guide_early_days_prophets:3", "prophet_ismaeel", "early_door"]],
      ["Honoured guests and the news of Ishaq", ["saadi_guest", "faith7a_tray", "firstquran_meal", "glad_tidings_ishaq", "early_plea", "saadi_more_guests", "prophet_ishaq_legacy", "guide_early_days_prophets:8"]],
      ["The Kaʿbah and the call to Hajj", ["building_the_kaaba", "early_more_stone", "firstquran_walls", "saadi_ibrahim", "saadi_more_family", "firstquran_roads", "nightwork_stones", "early_more_design", "guide_early_days_prophets:7"]],
      ["Family and legacy", ["early_example", "early_more_honour", "tarbiyah3_shelter", "moon_well", "isra_house"]],
    ] },
  { id: "lut", title: "Lut", aliases: "Lot",
    stages: [
      ["The visitors and the rescue", ["early_plea", "saadi_more_guests", "prophet_lut", "saadi_lut", "guide_early_days_prophets:4", "guide_early_days_prophets:8"]],
    ] },
  { id: "yaqub", title: "Yaqub and his family · Yusuf", aliases: "Yakub Yaqoob Yacub Jacob Joseph Yousuf Yusef Binyamin Benjamin",
    stages: [
      ["Four generations and a dream", ["early_more_honour", "yusuf_dream_and_well", "saadi_more_light", "saadi_confidence", "guide_ishaq_yaqub_yusuf:1"]],
      ["The well and the journey to Egypt", ["faith4_promise", "early_more_shirt", "firstquran_bucket", "faith4_silver", "guide_ishaq_yaqub_yusuf:2"]],
      ["The trial and the prison", ["yusuf_trial_and_prison", "guide_early_days_prophets:4"]],
      ["The king’s dream and the storehouses", ["saadi_counsel", "faith4_grain", "yusuf_king_dream_and_storehouses", "firstquran_grain", "nightwork_seasons", "guide_ishaq_yaqub_yusuf:3"]],
      ["The brothers return", ["yusuf_brothers_return", "saadi_more_load", "faith4_cup", "early_caravan", "faith7a_search"]],
      ["The shirt, forgiveness and reunion", ["early_more_scent", "faith4_wind", "yusuf_forgiveness_and_reunion", "saadi_reunion", "saadi_more_thanks", "guide_early_days_prophets:8", "isra_welcome"]],
    ] },
  { id: "ayyub", title: "Ayyub", aliases: "Ayub Job",
    stages: [
      ["Patience, prayer and relief", ["faith6_margin", "faith6_spring", "prophet_ayyoob", "early_more_visitors", "saadi_ayyub", "saadi_more_comfort", "firstquran_spring", "guide_early_days_prophets:5", "guide_early_days_prophets:9"]],
    ] },
  { id: "shuayb", title: "Shuʿayb", aliases: "Shuaib Shoaib Madyan Midian",
    stages: [
      ["A call to honesty in Madyan", ["prophet_shuayb", "early_reply", "early_more_near", "saadi_market", "firstquran_measure", "saadi_more_profit", "guide_early_days_prophets:4", "guide_early_days_prophets:8"]],
    ] },
  { id: "musa", title: "Musa and Harun", aliases: "Moses Aaron Haroon Moosa Khidr al Khadir Pharaoh Firaun",
    stages: [
      ["A baby by the river", ["musaisa_begin", "musa_birth_and_return", "musaisa_shore", "firstquran_sister", "saadi_river", "musaisa_watch", "excellent_009", "musaisa_house"]],
      ["Leaving Egypt and finding work in Madyan", ["musaisa_fight", "musa_escape_to_madyan", "musaisa_well", "saadi_more_road", "firstquran_shade", "saadi_work", "saadi_more_hire", "musaisa_agreement", "times_more_answer"]],
      ["The valley of Tuwa and the call to Harun", ["musaisa_fire", "musa_called_at_tuwa", "firstquran_stick", "musaisa_signs", "musaisa_voice", "saadi_brothers", "faith3_helper"]],
      ["The brothers meet Pharaoh", ["musa_harun_before_pharaoh", "musaisa_gentle", "nightwork_gentle", "times_more_meeting", "musa_magicians_believe", "firstquran_ropes", "musa_patience", "believer_pharaoh_family"]],
      ["Warnings and the sea crossing", ["musa_signs_egypt", "musaisa_promise", "pharaoh_boast", "musa_night_departure", "firstquran_crossing", "musaisa_passage", "times_path", "excellent_042", "times_shore", "guide_musa:1"]],
      ["After the crossing", ["musa_after_crossing", "musa_provision", "musaisa_springs", "musaisa_shade", "guide_musa:2"]],
      ["The mountain, the tablets and the calf", ["musa_mountain", "firstquran_mountain", "musa_calf", "firstquran_calf", "times_seventy", "times_mercy", "junior_spines"]],
      ["Lessons in the wilderness", ["musa_cow", "qarun_wealth", "firstquran_keys", "times_fairness", "times_more_rich"]],
      ["Musa and al-Khidr", ["times_more_learn", "saadi_more_journey", "times_companion", "musa_khidr", "times_green", "times_more_names", "learning_from_musa", "saadi_khidr", "times_sparrow", "saadi_more_wait"]],
      ["Later reports and reflections", ["musa_pilgrimage", "early_more_debate", "isra_brothers", "sirah_ease", "isra_prayers"]],
    ] },
  { id: "yusha", title: "Yushaʿ and Samuel", aliases: "Joshua Yusha Yousha Shamwil Samuel Talut Saul Jalut Goliath",
    stages: [
      ["Yushaʿ and the Children of Israel", ["times_companion", "guide_ilyas_kifl_yusha_samuel_dawud_sulaiman:1", "entering_the_gate"]],
      ["A king is appointed", ["times_chest", "guide_ilyas_kifl_yusha_samuel_dawud_sulaiman:2", "talut_river", "times_more_prayer", "firstquran_handful"]],
    ] },
  { id: "dhul-kifl", title: "Dhul-Kifl", aliases: "Dhul Kifl Zul Kifl Dhu al Kifl Dhulkifl",
    stages: [
      ["What the sources tell us", ["dhul_kifl", "guide_early_days_prophets:5", "guide_ilyas_kifl_yusha_samuel_dawud_sulaiman:1"]],
    ] },
  { id: "dawud", title: "Dawud (David) and Sulayman", aliases: "David Solomon Dawood Sulaiman Suleiman Talut Jalut Saba Sheba",
    stages: [
      ["Dawud, Talut and Jalut", ["times_chest", "talut_river", "times_more_prayer", "firstquran_handful", "guide_ilyas_kifl_yusha_samuel_dawud_sulaiman:2"]],
      ["Work, worship and judgement", ["times_hands", "times_more_voice", "junior_spines", "times_night", "saadi_more_strength", "dawud_justice", "saadi_dawud"]],
      ["Sulayman’s gifts and responsibilities", ["guide_ilyas_kifl_yusha_samuel_dawud_sulaiman:3", "times_wind", "times_more_basin", "saadi_more_return", "guide_prophets:1"]],
      ["The ants, the hoopoe and the Queen of Saba", ["sulayman_ant", "firstquran_ant", "excellent_003", "sulayman_hoopoe", "saadi_sulayman", "sulayman_throne", "firstquran_letter", "junior_clues"]],
      ["The staff and what remained unseen", ["sulayman_unseen", "firstquran_staff"]],
    ] },
  { id: "ilyas", title: "Ilyas and Al-Yasaʿ", aliases: "Elias Elijah Elisha Alyasa",
    stages: [
      ["Two messengers and their people", ["ilyas_al_yasa", "guide_ilyas_kifl_yusha_samuel_dawud_sulaiman:1"]],
    ] },
  { id: "yunus", title: "Yunus", aliases: "Jonah Younus Nineveh Dhul Nun",
    stages: [
      ["The call, the voyage and the great fish", ["prophet_yoonus", "faith7b_deck", "saadi_yunus", "early_more_darkness", "firstquran_shore"]],
      ["Return to the people and lessons in mercy", ["faith7b_city", "saadi_more_cry", "early_reminder", "guide_early_days_prophets:5", "guide_early_days_prophets:9", "junior_clues"]],
    ] },
  { id: "zakariyah", title: "Zakariyah and Yahya (John)", aliases: "Zachariah Zechariah Zakariya Zakariyya Zakaria John the Baptist",
    stages: [
      ["Maryam in the care of Zakariyah", ["isakids_provision", "maryam_sanctuary", "saadi_maryam"]],
      ["A quiet prayer and the news of Yahya", ["times_more_age", "zakariyya_yahya", "firstquran_sanctuary", "times_peace", "isra_cousins"]],
    ] },
  { id: "isa", title: "Isa and Maryam", aliases: "Jesus Mary Eesa Disciples Injil",
    stages: [
      ["Maryam and the announcement", ["isakids_provision", "maryam_sanctuary", "times_screen", "isakids_news", "times_dust"]],
      ["The birth of Isa and the cradle", ["isakids_palm", "firstquran_dates", "isakids_home", "maryam_palm", "times_more_name", "isakids_cradle", "excellent_010", "times_peace"]],
      ["The message and signs of Isa", ["isakids_begin", "isa_signs", "isakids_clay", "nightwork_permission", "junior_spines", "isakids_names", "saadi_more_steadfast"]],
      ["The disciples and the table", ["saadi_maryam", "isa_table", "faith3_table", "firstquran_table", "times_more_waves", "times_more_teach"]],
      ["Isa’s return and related readings", ["isakids_return", "isra_cousins", "guide_prophets:2"]],
    ] },
  { id: "shared", title: "Shared lessons and earlier communities", aliases: "messengers review",
    stages: [
      ["Reading across the accounts", ["saadi_reading", "messengers_common_call", "faith5_arrows", "times_brothers", "times_scriptures", "junior_spines", "junior_clues", "guide_prophets:1", "guide_prophets:2"]],
      ["Communities and unnamed messengers", ["people_of_al_rass", "people_of_yaseen_town", "tarbiyah3_runner", "times_thousands", "ruined_town", "firstquran_years", "times_return"]],
      ["The prophets together and review", ["isra_gathering", "nightwork_doors", "saadi_review"]],
    ] },
];

// Use only a path that actually contains the requested story and reading.
function prophetContext(params, storyId) {
  const path = PROPHET_PATHS.find(p => p.id === params.get("path"));
  if (!path) return null;
  const part = params.get("part");
  const key = storyId + (part ? ":" + part : "");
  const items = path.stages.flatMap(([, lessons]) => lessons);
  const index = items.indexOf(key);
  if (index === -1) return null;
  const pathParam = "&path=" + path.id;
  const overview = "islamic-history.html#path-" + path.id + (path.id !== "shared" ? "" : "-" + (index + 1));
  const url = entry => {
    const [id, section] = entry.split(":");
    return "story.html?id=" + id + pathParam + (section ? "&part=" + section + "#part-" + section : "");
  };
  return { path, key, part, items, index, pathParam, overview, url };
}
