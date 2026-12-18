"use strict";

(() => {
  const tags = {
  "sahaba_001": [
    "Preparing for the Hijrah",
    "abubakr abu bakar siddiq siddeeq hijra Abū Bakr al-Ṣiddīq Preparing for the Hijrah opening"
  ],
  "sahaba_002": [
    "Reassurance",
    "abubakr abu bakar siddiq siddeeq hijra Abū Bakr al-Ṣiddīq Reassurance followup"
  ],
  "sahaba_003": [
    "Embracing Islam",
    "omar umar khattaab khattab farooq ʿUmar ibn al-Khaṭṭāb Embracing Islam opening"
  ],
  "sahaba_004": [
    "Caring for families",
    "omar umar khattaab khattab farooq ʿUmar ibn al-Khaṭṭāb Caring for families followup"
  ],
  "sahaba_005": [
    "Giving water",
    "usman uthman uthmaan osman affan affaan ʿUthmān ibn ʿAffān Giving water opening"
  ],
  "sahaba_006": [
    "Preserving the Qur’an",
    "usman uthman uthmaan osman affan affaan ʿUthmān ibn ʿAffān Preserving the Qur’an followup"
  ],
  "sahaba_007": [
    "Guidance at Khaybar",
    "ali taalib talib ʿAlī ibn Abī Ṭālib Guidance at Khaybar opening"
  ],
  "sahaba_008": [
    "Serving Madinah",
    "ali taalib talib ʿAlī ibn Abī Ṭālib Serving Madinah followup"
  ],
  "sahaba_009": [
    "Protection at Uḥud",
    "talha talhah ubaidullah ubaydullah Ṭalḥah ibn ʿUbaydullāh Protection at Uḥud opening"
  ],
  "sahaba_010": [
    "Generosity",
    "talha talhah ubaidullah ubaydullah Ṭalḥah ibn ʿUbaydullāh Generosity followup"
  ],
  "sahaba_011": [
    "A trusted messenger",
    "zubair zubayr awwam awaam Al-Zubayr ibn al-ʿAwwām A trusted messenger opening"
  ],
  "sahaba_012": [
    "Repaying debts",
    "zubair zubayr awwam awaam Al-Zubayr ibn al-ʿAwwām Repaying debts followup"
  ],
  "sahaba_013": [
    "Brotherhood in Madinah",
    "abdur rahman rahmaan abdurrahman abdul rahman auf awf ʿAbd al-Raḥmān ibn ʿAwf Brotherhood in Madinah opening"
  ],
  "sahaba_014": [
    "Sharing wedding joy",
    "abdur rahman rahmaan abdurrahman abdul rahman auf awf ʿAbd al-Raḥmān ibn ʿAwf Sharing wedding joy followup"
  ],
  "sahaba_015": [
    "Kindness to parents",
    "saad sad waqas waqqas waqaas waqqaas Saʿd ibn Abī Waqqāṣ Kindness to parents opening"
  ],
  "sahaba_016": [
    "Encouragement at Uḥud",
    "saad sad waqas waqqas waqaas waqqaas Saʿd ibn Abī Waqqāṣ Encouragement at Uḥud followup"
  ],
  "sahaba_017": [
    "Steadfastness",
    "saeed said sayeed zaid zayd Saʿīd ibn Zayd Steadfastness opening"
  ],
  "sahaba_018": [
    "Respecting boundaries",
    "saeed said sayeed zaid zayd Saʿīd ibn Zayd Respecting boundaries followup"
  ],
  "sahaba_019": [
    "Trustworthiness",
    "abu ubaida ubaydah ubaidah jarrah jarraah Abū ʿUbaydah ibn al-Jarrāḥ Trustworthiness opening"
  ],
  "sahaba_020": [
    "Sharing scarce food",
    "abu ubaida ubaydah ubaidah jarrah jarraah Abū ʿUbaydah ibn al-Jarrāḥ Sharing scarce food followup"
  ],
  "sahaba_021": [
    "Duʿā after prayer",
    "muaz muaaz muadh muath jabal Muʿādh ibn Jabal Duʿā after prayer opening"
  ],
  "sahaba_022": [
    "Teaching in Yemen",
    "muaz muaaz muadh muath jabal Muʿādh ibn Jabal Teaching in Yemen followup"
  ],
  "sahaba_023": [
    "Forgiveness and grief",
    "huzaifa huzaifah hudhaifa hudhayfah yaman yamaan Ḥudhayfah ibn al-Yamān Forgiveness and grief opening"
  ],
  "sahaba_024": [
    "Recognising harm",
    "huzaifa huzaifah hudhaifa hudhayfah yaman yamaan Ḥudhayfah ibn al-Yamān Recognising harm followup"
  ],
  "sahaba_025": [
    "Words of encouragement",
    "abdullah rawaha rawaaha rawaahah rawahah ʿAbdullāh ibn Rawāḥah Words of encouragement opening"
  ],
  "sahaba_026": [
    "Responsibility at Muʾtah",
    "abdullah rawaha rawaaha rawaahah rawahah ʿAbdullāh ibn Rawāḥah Responsibility at Muʾtah followup"
  ],
  "sahaba_027": [
    "Teaching the Qur’an",
    "musab umair umayr Muṣʿab ibn ʿUmayr Teaching the Qur’an opening"
  ],
  "sahaba_028": [
    "Remembering a teacher",
    "musab umair umayr Muṣʿab ibn ʿUmayr Remembering a teacher followup"
  ],
  "sahaba_029": [
    "Hospitality",
    "jafar jaafar jaffar talib taalib Jaʿfar ibn Abī Ṭālib Hospitality opening"
  ],
  "sahaba_030": [
    "Migration to Abyssinia",
    "jafar jaafar jaffar talib taalib Jaʿfar ibn Abī Ṭālib Migration to Abyssinia followup"
  ],
  "sahaba_031": [
    "Faith and freedom",
    "bilal bilaal ribah ribaah Bilāl ibn Rabāḥ Faith and freedom opening"
  ],
  "sahaba_032": [
    "The adhān",
    "bilal bilaal ribah ribaah Bilāl ibn Rabāḥ The adhān followup"
  ],
  "sahaba_033": [
    "Thinking about worship",
    "amr jamuh jamooh jamouh ʿAmr ibn al-Jamūḥ Thinking about worship opening"
  ],
  "sahaba_034": [
    "Dignity and disability",
    "amr jamuh jamooh jamouh ʿAmr ibn al-Jamūḥ Dignity and disability followup"
  ],
  "sahaba_035": [
    "A change of direction",
    "ikrima ikramah ikrimah jahl jahal ʿIkrimah ibn Abī Jahl A change of direction opening"
  ],
  "sahaba_036": [
    "Personal responsibility",
    "ikrima ikramah ikrimah jahl jahal ʿIkrimah ibn Abī Jahl Personal responsibility followup"
  ],
  "sahaba_037": [
    "A choice of faith",
    "abu talha talhah zaid zayd sahl sahal Abū Ṭalḥah Zayd ibn Sahl A choice of faith opening"
  ],
  "sahaba_038": [
    "Giving what we cherish",
    "abu talha talhah zaid zayd sahl sahal Abū Ṭalḥah Zayd ibn Sahl Giving what we cherish followup"
  ],
  "sahaba_039": [
    "Listening to the Qur’an",
    "ubai ubay ubayy kab kaab Ubayy ibn Kaʿb Listening to the Qur’an opening"
  ],
  "sahaba_040": [
    "Āyat al-Kursī",
    "ubai ubay ubayy kab kaab Ubayy ibn Kaʿb Āyat al-Kursī followup"
  ]
};
  const items = [...document.querySelectorAll(".book-contents li")];
  const picker = document.getElementById("night-picker");
  for (const [i, item] of items.entries()) {
    const [theme, words] = tags[item.id];
    item.dataset.topic = theme;
    item.dataset.keywords = words;
    // The bedtime selector lists the same two readings under each name.
    const option = picker.options[i];
    const name = item.closest(".book-chapter").querySelector("h3").lastChild.textContent;
    if (option) option.textContent = name + " · " + option.textContent;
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
  const key = "noorverse.sahaba.bookmark";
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
