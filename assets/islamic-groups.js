"use strict";

// The shared dashboard handles quiz progress and matches individual story titles.
(() => {
  const library = document.querySelector("#gk-topics");
  const menu = library.querySelector(".group-menu");
  const heading = library.querySelector("#library-title");
  const back = library.querySelector(".groups-back");
  const input = library.querySelector("#gk-search");
  const level = library.querySelector("#reading-filter");
  const reset = library.querySelector("#reset-library");
  const noResults = library.querySelector("#gk-empty");
  const groups = [...library.querySelectorAll(".study-group")];
  const sections = [...library.querySelectorAll(".subgroup")];
  const entries = [...library.querySelectorAll(".subgroup > a")];
  const titles = new Map(entries.map(link => [link, searchable(link.querySelector("b").textContent)]));
  const counts = new Map(sections.map(section => [section, section.querySelector("summary span").textContent]));
  const guideLinks = new Map(entries.filter(link => link.matches(".study-link")).map(link => [link.href, link]));
  // Keep earlier group names searchable alongside the new titles.
  const aliases = new Map([
    ["prophets", "Stories of the Prophets"],
    ["seerah", "Seerah of Muhammad ﷺ"]
  ]);
  const legacy = new Map([
    ["quran-hadith", ["quran", "hadith"]],
    ["prophets-seerah", ["prophets", "seerah"]],
    ["faith-worship", ["aqeedah", "fiqh", "ibadah"]]
  ]);

  const pathBoxes = [...library.querySelectorAll(".prophet-library")];
  const seerahBlocks = [...library.querySelectorAll(".seerah-block")];
  function findTarget(hash) {
    // Old links to individual episodes now lead to the corresponding full story.
    return document.getElementById(hash) || document.getElementById(hash.replace(/-\d+$/, ""));
  }
  const headings = {
    prophets: "Choose a prophet or family",
    sahaba: "Choose a companion",
    seerah: "Choose a story",
    "islamic-history": "Choose an event"
  };
  const topicSections = [...library.querySelectorAll(".topic-section")];
  const chapters = [...library.querySelectorAll(".topic-chapter")];
  function category(panel) {
    if (panel.dataset.story) {
      return searchable([
        panel.closest(".study-group").querySelector("h2").textContent,
        panel.closest(".topic-section").querySelector("summary b").textContent,
        panel.closest(".topic-chapter")?.firstElementChild.innerText || "",
        panel.querySelector("summary small").textContent,
        panel.dataset.story
      ].join(" "));
    }
    const block = panel.closest(".seerah-block");
    if (!block) return "prophets lives stories of the prophets";
    const terms = panel.closest("#islamic-history") ? "Islamic history events timeline" :
      panel.closest("#sahaba") ? "Sahaba Sahabah Companions Khulafa e Rashideen" :
        "Seerah Sirah Our Beloved Prophet Muhammad";
    return searchable([terms, block.dataset.keywords, block.querySelector("h3").textContent].join(" "));
  }
  const routes = [...library.querySelectorAll(".prophet-path")].map(panel => ({
    panel,
    category: category(panel),
    storyTerms: searchable(panel.querySelector(".life-prose")?.textContent || ""),
    name: searchable(panel.querySelector("summary b").textContent + " " + (panel.dataset.aliases || "")),
    stages: [...panel.querySelectorAll(".path-stage")].map(stage => ({
      stage, title: searchable(stage.querySelector("h4").textContent),
      rows: [...stage.querySelectorAll("li")].map(row => {
        const link = row.querySelector(".path-read");
        const id = new URL(link.href).searchParams.get("id");
        for (const action of row.querySelectorAll("a:not(.path-read)")) {
          action.setAttribute("aria-label", action.textContent + " · " + link.querySelector("b").textContent);
        }
        return { row, id, title: searchable(link.querySelector("b").textContent + " " + id) };
      })
    }))
  }));

  for (const { panel, stages } of routes) {
    const summary = panel.querySelector("summary");
    if (stages.length >= 3) {
      const jump = document.createElement("select");
      jump.className = "path-jump";
      jump.setAttribute("aria-label", "Jump to an episode in " + summary.querySelector("b").textContent);
      jump.add(new Option("Jump to an episode…", ""));
      stages.forEach(({ stage }, i) => jump.add(new Option(stage.querySelector("h4").textContent, i)));
      jump.addEventListener("change", () => {
        if (jump.value === "") return;
        const stage = stages[Number(jump.value)].stage;
        stage.querySelector(".path-read").focus({ preventScroll: true });
        stage.scrollIntoView({ block: "start", behavior: "instant" });
        jump.value = "";
      });
      summary.after(jump);
    }
    const close = document.createElement("button");
    close.type = "button";
    close.className = "path-close";
    close.textContent = "↑ Close " + summary.querySelector("b").textContent;
    close.addEventListener("click", () => {
      panel.open = false;
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: "center", behavior: "instant" });
    });
    panel.append(close);
  }

  function filterPaths(term, target) {
    const matched = new Set();
    const browsing = !term && !level.value;
    for (const { panel, name, stages, storyTerms, category } of routes) {
      const byName = !term || name.includes(term) || category.includes(term);
      if (panel.dataset.story) {
        panel.hidden = !byName || Boolean(level.value && panel.dataset.level !== level.value);
        panel.open = !panel.hidden && (browsing ? panel.contains(target) : Boolean(term && name === term));
        if (!panel.hidden) matched.add(panel.dataset.story);
        continue;
      }
      if (storyTerms) {
        panel.hidden = Boolean(level.value && level.value !== "Intermediate") ||
          !(byName || storyTerms.includes(term));
        panel.open = !panel.hidden && (browsing ? panel.contains(target) : Boolean(term && (" " + name + " ").includes(" " + term + " ")));
        if (!panel.hidden) matched.add(panel.id);
        continue;
      }
      let count = 0;
      for (const { stage, title, rows } of stages) {
        let visible = 0;
        for (const item of rows) {
          item.row.hidden = !!(level.value && item.row.dataset.level !== level.value) ||
            !(byName || title.includes(term) || item.title.includes(term));
          if (!item.row.hidden) {
            matched.add(item.id);
            visible++;
          }
        }
        stage.hidden = !visible;
        count += visible;
      }
      const jump = panel.querySelector(".path-jump");
      if (jump) jump.hidden = !browsing;
      panel.hidden = !count;
      panel.open = browsing ? panel.contains(target) : count > 0;
      panel.querySelector("summary small").textContent = count + (count === 1 ? " reading" : " readings");
    }
    for (const chapter of chapters) {
      chapter.hidden = !chapter.querySelector(".prophet-path:not([hidden])");
      if (chapter.matches("details")) chapter.open = !chapter.hidden && (!browsing || chapter.contains(target));
    }
    for (const section of topicSections) {
      const count = section.querySelectorAll(".prophet-path:not([hidden])").length;
      section.hidden = !count;
      section.open = count > 0 && (!browsing || section.contains(target));
      section.querySelector("summary span").textContent = count + (count === 1 ? " story" : " stories");
    }
    for (const block of seerahBlocks) block.hidden = !block.querySelector(".prophet-path:not([hidden])");
    for (const box of pathBoxes) {
      box.hidden = !box.querySelector(".prophet-path:not([hidden])");
      const jumps = box.querySelector(".seerah-jumps");
      if (jumps) jumps.hidden = !browsing;
    }
    return matched;
  }

  function browse(moveFocus) {
    const hash = location.hash.slice(1);
    const target = findTarget(hash);
    const selected = target?.closest(".study-group");
    filterPaths("", target);
    const choices = legacy.get(hash);
    heading.textContent = selected ? headings[selected.id] || "Choose a subgroup" : "Choose a group";
    menu.hidden = Boolean(selected);
    for (const link of menu.children) link.hidden = Boolean(choices && !choices.includes(link.hash.slice(1)));
    back.hidden = !selected && !choices;
    reset.hidden = noResults.hidden = true;
    for (const group of groups) group.hidden = group !== selected;
    for (const link of entries) link.hidden = false;
    for (const section of sections) {
      section.hidden = false;
      section.open = false;
      section.querySelector("summary span").textContent = counts.get(section);
    }
    if (moveFocus && target?.matches(".topic-section")) {
      target.querySelector("summary").focus({ preventScroll: true });
      target.scrollIntoView({ behavior: "instant" });
      return;
    }
    if (moveFocus && target?.matches(".seerah-block")) {
      const title = target.querySelector("h3");
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: "instant" });
      return;
    }
    if (moveFocus && target?.closest(".prophet-path")) {
      const focus = target.querySelector(".path-read, summary");
      focus?.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: "instant", block: target.matches(".prophet-path") ? "start" : "center" });
      return;
    }
    if (moveFocus) {
      const destination = target?.matches(".gk-card") ? target : library;
      const focus = destination === library ? heading : destination.querySelector("h3");
      focus.tabIndex = -1;
      focus.focus({ preventScroll: true });
      destination.scrollIntoView({ behavior: "instant" });
    }
  }

  function findResources() {
    const term = searchable(input.value);
    if (!term && !level.value) return browse(false);
    menu.hidden = true;
    back.hidden = reset.hidden = false;
    const matched = filterPaths(term);
    // Guides are also in the original quiz story lists. Show each result once.
    for (const { card, details, stories } of topics) {
      if (level.value) card.hidden = true;
      if (card.hidden || !details?.open) continue;
      let remaining = 0;
      for (const { item } of stories) {
        if (item.hidden) continue;
        const guide = guideLinks.get(item.querySelector("a").href);
        const id = new URL(item.querySelector("a").href).searchParams.get("id");
        if (matched.has(id) || (guide && searchable(guide.querySelector("b").textContent).includes(term))) item.hidden = true;
        else remaining++;
      }
      card.hidden = !remaining;
      details.querySelector("summary").textContent = remaining + (remaining === 1 ? " matching story" : " matching stories");
    }
    let count = 0;
    for (const group of groups) {
      const wholeGroup = searchable(group.querySelector("h2").textContent).includes(term) ||
        searchable(aliases.get(group.id) || "").includes(term);
      for (const section of group.querySelectorAll(".subgroup")) {
        const wholeSection = wholeGroup || searchable(section.querySelector("summary b").textContent).includes(term);
        let matches = 0;
        for (const link of section.querySelectorAll("a")) {
          const fitsLevel = !level.value || link.querySelector(".reading-level").dataset.level === level.value;
          link.hidden = !fitsLevel || !(wholeSection || titles.get(link).includes(term));
          if (!link.hidden) matches++;
        }
        section.hidden = !matches;
        section.open = Boolean(matches);
        section.querySelector("summary span").textContent = matches + (matches === 1 ? " match" : " matches");
      }
      group.hidden = !group.querySelector(".subgroup:not([hidden]), .gk-card:not([hidden]), .prophet-library:not([hidden])");
      if (!group.hidden) count++;
    }
    heading.textContent = count === 1 ? "Results in 1 group" : "Results in " + count + " groups";
    noResults.hidden = count > 0;
  }

  function refresh() {
    // Run the shared story search again when a level is removed.
    input.dispatchEvent(new Event("input"));
  }
  function clear() {
    level.value = input.value = "";
    refresh();
  }
  function navigate() {
    if (input.value || level.value) clear();
    browse(true);
  }
  input.parentElement.hidden = level.parentElement.hidden = false;
  input.addEventListener("input", findResources);
  level.addEventListener("change", refresh);
  reset.addEventListener("click", () => { clear(); input.focus(); });
  window.addEventListener("hashchange", navigate);
  library.addEventListener("click", event => {
    const link = event.target.closest(".prophet-library a[href^='#']");
    if (link && location.hash === link.hash) navigate();
  });
  back.addEventListener("click", () => {
    if (location.hash === back.hash) navigate();
  });
  if (input.value || level.value) refresh();
  else browse(Boolean(findTarget(location.hash.slice(1))?.closest(".study-group") ||
    legacy.has(location.hash.slice(1))));
})();
