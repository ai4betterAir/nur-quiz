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

  function browse(moveFocus) {
    const hash = location.hash.slice(1);
    const target = document.getElementById(hash);
    const selected = target?.closest(".study-group");
    const choices = legacy.get(hash);
    heading.textContent = selected ? "Choose a subgroup" : "Choose a group";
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
    // Guides are also in the original quiz story lists. Show each result once.
    for (const { card, details, stories } of topics) {
      if (level.value) card.hidden = true;
      if (card.hidden || !details?.open) continue;
      let remaining = 0;
      for (const { item } of stories) {
        if (item.hidden) continue;
        const guide = guideLinks.get(item.querySelector("a").href);
        if (guide && searchable(guide.querySelector("b").textContent).includes(term)) item.hidden = true;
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
      group.hidden = !group.querySelector(".subgroup:not([hidden]), .gk-card:not([hidden])");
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
  back.addEventListener("click", () => {
    if (location.hash === back.hash) navigate();
  });
  if (input.value || level.value) refresh();
  else browse(Boolean(document.getElementById(location.hash.slice(1))?.closest(".study-group") ||
    legacy.has(location.hash.slice(1))));
})();
