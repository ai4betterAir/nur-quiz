"use strict";

(() => {
  const collections = {
    bukhari: "Sahih al-Bukhari", muslim: "Sahih Muslim",
    abudawud: "Sunan Abi Dawud", tirmidhi: "Jamiʿ at-Tirmidhi",
    nasai: "Sunan an-Nasa’i", ibnmajah: "Sunan Ibn Majah"
  };
  // These reports have differing assessments in the grading data.
  const disputed = new Set(["abudawud:1672", "abudawud:3730", "abudawud:500",
    "abudawud:5090", "abudawud:5195", "tirmidhi:2035", "tirmidhi:4"]);
  const lengths = [
    7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,
    112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,
    89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,
    12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,
    30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6
  ];
  const history = globalThis.NurHistoricalSources || {};
  function resolve(code) {
    if (Object.hasOwn(history, code)) return history[code];
    if (code === "index") return ["Qur’an · Surah list", "https://quran.com/surahs"];
    const verse = /^(\d+):([1-9]\d*)(?:-([1-9]\d*))?$/.exec(code);
    if (verse) {
      const [, surah, from, to = from] = verse;
      if (+from <= +to && +to <= lengths[surah - 1]) {
        return ["Qur’an " + code.replace("-", "–"), "https://quran.com/" + code.replace(":", "/")];
      }
    }
    const report = /^([a-z]+):([1-9]\d*[a-z]?)$/.exec(code);
    if (report && Object.hasOwn(collections, report[1])) {
      return [collections[report[1]] + " " + report[2], "https://sunnah.com/" + code];
    }
    return null;
  }

  // Quiz order varies. Key on the content so an edit cannot silently inherit a citation.
  function fingerprint(question, answer, explanation) {
    let hash = 2166136261;
    for (const c of [question, answer, explanation].join("\n")) {
      hash = Math.imul(hash ^ c.codePointAt(0), 16777619);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }
  const entries = new Map();
  for (const [id, rows] of Object.entries(globalThis.NurAnswerSources || {})) {
    for (const [key, kind, ...codes] of rows) {
      entries.set(key, {id, kind, codes});
    }
  }
  function lookup(question, answer, explanation) {
    return entries.get(fingerprint(question, answer, explanation));
  }

  function append(container, question, answer, explanation, lesson) {
    const entry = lookup(question, answer, explanation);
    if (!entry) return;
    const {id, kind, codes} = entry;
    const box = document.createElement("div");
    box.className = "answer-references";
    const title = document.createElement("span");
    title.textContent = {source: "Reference", context: "Lesson context", history: codes.length > 1 ? "Historical sources" : "Historical source"}[kind];
    if (kind === "source" && codes.length > 1) title.textContent = "References";
    box.append(title);
    for (const code of codes) {
      const source = resolve(code);
      if (!source) continue;
      const link = document.createElement("a");
      [link.textContent, link.href] = source;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      box.append(link);
    }
    if (kind === "context") {
      const control = document.createElement(lesson ? "button" : "a");
      const historical = lesson && !lesson.closest("[data-story]");
      control.textContent = historical ? "Reading and historical sources" : "Read the lesson";
      if (lesson) {
        control.type = "button";
        control.addEventListener("click", () => {
          const tab = document.getElementById(lesson.dataset.life + "-reading");
          tab.click();
          const sources = lesson.querySelector(".life-sources");
          if (historical && sources) sources.open = true;
          const target = historical && sources ? sources.querySelector("summary") : tab;
          target.focus({preventScroll: true});
          target.scrollIntoView({block: "center"});
        });
      } else {
        control.href = "story.html?id=" + encodeURIComponent(id);
        control.target = "_blank";
        control.rel = "noopener noreferrer";
      }
      box.append(control);
    }
    if (codes.some(code => disputed.has(code))) {
      const note = document.createElement("small");
      note.textContent = "Scholars differ on the grading of this report. Open the hadith for its wording and grading.";
      box.append(note);
    }
    container.append(box);
  }
  globalThis.NurReferences = {lookup, append, resolve, fingerprint, size: entries.size};
})();
