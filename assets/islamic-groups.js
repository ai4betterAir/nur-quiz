"use strict";

// The shared subject dashboard handles quiz progress and story filtering first.
(() => {
  const library = document.querySelector("#gk-topics");
  const menu = library.querySelector(".group-menu");
  const heading = library.querySelector("#library-title");
  const back = library.querySelector(".groups-back");
  const input = library.querySelector("#gk-search");
  const noResults = library.querySelector("#gk-empty");
  const groups = Array.from(library.querySelectorAll(".study-group"));
  const sections = Array.from(library.querySelectorAll(".subgroup"));
  const books = Array.from(library.querySelectorAll(".book-feature, .guide-feature"));
  const titles = new Map(books.map(book => [book, searchable(book.querySelector("b").textContent)]));

  function browse(moveFocus) {
    const target = document.getElementById(location.hash.slice(1));
    const selected = target?.closest(".study-group");
    heading.textContent = selected ? "Choose a subgroup" : "Choose a group";
    menu.hidden = Boolean(selected);
    back.hidden = !selected;
    noResults.hidden = true;
    for (const group of groups) group.hidden = group !== selected;
    for (const book of books) book.hidden = false;
    for (const section of sections) {
      section.hidden = false;
      section.open = false;
    }
    if (moveFocus) {
      const destination = target?.matches(".gk-card") ? target : library;
      const focus = destination === library ? heading : destination.querySelector("h3");
      focus.tabIndex = -1;
      focus.focus({ preventScroll: true });
      destination.scrollIntoView({ behavior: "instant" });
    }
  }

  function findBooks() {
    const term = searchable(input.value);
    if (!term) return browse(false);
    menu.hidden = true;
    back.hidden = false;
    let count = 0;
    for (const group of groups) {
      const wholeGroup = searchable(group.querySelector("h2").textContent).includes(term);
      for (const section of group.querySelectorAll(".subgroup")) {
        const wholeSection = wholeGroup || searchable(section.querySelector("summary b").textContent).includes(term);
        for (const book of section.querySelectorAll("a")) {
          book.hidden = !wholeSection && !titles.get(book).includes(term);
        }
        section.hidden = !section.querySelector("a:not([hidden])");
        section.open = !section.hidden;
      }
      group.hidden = !group.querySelector(".subgroup:not([hidden]), .gk-card:not([hidden])");
      if (!group.hidden) count++;
    }
    heading.textContent = count === 1 ? "Results in 1 group" : "Results in " + count + " groups";
    noResults.hidden = count > 0;
  }

  function navigate() {
    if (input.value) {
      input.value = "";
      input.dispatchEvent(new Event("input"));
    }
    browse(true);
  }

  input.parentElement.hidden = false;
  input.addEventListener("input", findBooks);
  window.addEventListener("hashchange", navigate);
  back.addEventListener("click", () => {
    if (location.hash === back.hash) navigate();
  });
  if (input.value) findBooks();
  else browse(Boolean(document.getElementById(location.hash.slice(1))?.closest(".study-group")));
})();
