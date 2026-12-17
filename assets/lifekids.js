"use strict";

// The reader shares the lesson files and the order of the book contents.
(() => {
  const dialog = document.querySelector(".bedtime");
  if (typeof dialog?.showModal !== "function") return;
  const stories = Array.from(document.querySelectorAll(".book-contents li"), item => ({
    id: item.id,
    title: item.querySelector("a span").textContent,
    href: item.querySelector("a").href
  }));
  if (!stories.length) return;

  const find = id => document.getElementById("night-" + id);
  const page = dialog.querySelector(".night-page");
  const article = dialog.querySelector("article");
  const picker = find("picker");
  const previous = find("prev");
  const next = find("next");
  const size = find("size");
  const retry = find("retry");
  const open = find("open");
  let position = 0;
  let request;

  stories.forEach(({ title }, index) => picker.add(new Option(title, String(index))));
  function add(tag, text) {
    const item = document.createElement(tag);
    item.textContent = text;
    article.append(item);
  }

  async function show(index) {
    request?.abort();
    request = new AbortController();
    const { signal } = request;
    position = index;
    const story = stories[index];
    picker.selectedIndex = index;
    previous.disabled = index === 0;
    next.textContent = index === stories.length - 1 ? "Finish reading" : "Next story →";
    find("count").textContent = "Story " + (index + 1) + " of " + stories.length;
    find("lesson").href = story.href;
    retry.hidden = true;
    page.scrollTop = 0;
    article.setAttribute("aria-busy", "true");
    article.textContent = "Opening story…";
    try {
      const response = await fetch("stories/" + encodeURIComponent(story.id) + ".json", { signal });
      if (!response.ok) throw new Error("Story unavailable");
      const data = await response.json();
      if (signal.aborted) return;
      if (data.id !== story.id || !data.sections?.length) throw new Error("Incomplete story");
      article.replaceChildren();
      add("h2", data.title);
      add("p", data.summary);
      for (const part of data.sections) {
        add("h3", part.heading);
        for (const paragraph of part.paragraphs) add("p", paragraph);
      }
    } catch (error) {
      if (signal.aborted) return;
      article.textContent = "This story could not load. Try again or choose another story.";
      retry.hidden = false;
    } finally {
      if (!signal.aborted) article.setAttribute("aria-busy", "false");
    }
  }

  open.hidden = false;
  open.addEventListener("click", () => {
    dialog.showModal();
    show(position);
  });
  picker.addEventListener("change", () => show(picker.selectedIndex));
  size.addEventListener("click", () => {
    size.setAttribute("aria-pressed", String(dialog.classList.toggle("large-text")));
  });
  previous.addEventListener("click", () => {
    if (position === 1) next.focus();
    if (position > 0) show(position - 1);
  });
  next.addEventListener("click", () => {
    if (position + 1 < stories.length) show(position + 1);
    else {
      position = 0;
      dialog.close();
    }
  });
  retry.addEventListener("click", () => {
    picker.focus();
    show(position);
  });
  find("close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => request?.abort());
})();
