"use strict";

(() => {
  // A single player serves all stories so the backup voice is only loaded once.
  let worker, context, sequence = 0, activeStop, receive, workerError;
  for (const lesson of document.querySelectorAll("[data-life]")) initialise(lesson);

  function initialise(lesson) {
    const panel = lesson.closest(".prophet-path");
    const topicId = panel.closest("#sahaba, #islamic-history") ? "islam_history" : panel.closest("#seerah") ? "islam_seerah" : "islam_prophets";
    const storyTitle = panel.querySelector("summary b").textContent;
    const prefix = lesson.dataset.life + "-";
    const get = id => document.getElementById(prefix + id);
    const tabs = Array.from(panel.querySelectorAll('[role="tab"]'));
    function select(tab, focus = true) {
      for (const item of tabs) {
        const active = item === tab;
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
        document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
      }
      if (tab !== get("listen")) stop();
      if (focus) tab.focus({preventScroll: true});
    }
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", event => {
        const next = {ArrowLeft: (index + 2) % 3, ArrowRight: (index + 1) % 3, Home: 0, End: 2}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        select(tabs[next]);
      });
    });
    panel.querySelectorAll("[data-start-test]").forEach(button => button.addEventListener("click", () => {
      select(get("test"));
      panel.scrollIntoView({block: "start"});
    }));

    // Short utterances avoid long speech timeouts and allow seeking without
    // maintaining a second copy of the story.
    const sentences = Array.from(panel.querySelectorAll(".life-prose p"))
      .flatMap(p => p.textContent.trim().split(/(?<=[.?!])\s+/));
    const synth = window.speechSynthesis;
    const play = get("play"), status = get("status"), position = get("position");
    const voice = get("voice"), rate = get("rate"), restart = get("restart");
    const nativeSpeech = Boolean(synth && window.SpeechSynthesisUtterance);
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    const backup = Boolean(window.Worker && window.WebAssembly && AudioEngine);
    let source;
    let at = 0, playing = false, current = null, voices = [], timer;
    position.max = sentences.length - 1;

    function showSentence() {
      get("spoken").textContent = sentences[at];
      position.value = at;
      position.setAttribute("aria-valuetext", "Sentence " + (at + 1) + " of " + sentences.length);
    }
    function updateVoices() {
      const last = voice.value;
      voices = (nativeSpeech ? synth.getVoices() : []).filter(v => /^en([-_]|$)/i.test(v.lang));
      voice.replaceChildren();
      if (nativeSpeech && (voices.length || !backup)) voice.add(new Option("Device default", ""));
      for (const v of voices) voice.add(new Option(v.name + " (" + v.lang + ")", v.voiceURI));
      if (backup) voice.add(new Option("Backup English", "backup"));
      if (voices.some(v => v.voiceURI === last) || (last === "backup" && playing)) voice.value = last;
      if (!playing && play.textContent === "Play" && at === 0) readyText();
    }
    function stop(message = "Paused. Resume from the current sentence.") {
      if (!playing) return;
      playing = false;
      activeStop = null;
      const wasNative = Boolean(current);
      current = null;
      if (wasNative) synth.cancel();
      clearTimeout(timer);
      sequence++;
      if (source) {
        source.onended = null;
        source.stop();
        source = null;
      }

      play.textContent = "Resume";
      status.textContent = message;
    }
    function readyText() {
      status.textContent = voice.value === "backup"
        ? "Play downloads the backup English voice (about 21 MB) the first time."
        : "Choose Play to hear the full story in your device’s voice.";
    }
    function advance() {
      clearTimeout(timer);
      current = null;
      source = null;
      if (at + 1 === sentences.length) {
        playing = false;
        activeStop = null;
        status.textContent = "Story complete. You can listen again or test yourself.";
        play.textContent = "Replay";
        return;
      }
      at++;
      showSentence();
      say();
    }
    function fail() {
      clearTimeout(timer);
      const deviceFailed = voice.value !== "backup";
      stop(deviceFailed ? "This voice could not play. Try another English voice or check your device settings."
        : "The backup voice could not load. Check your connection or select a device voice.");
      if (deviceFailed && backup) {
        voice.value = "backup";
        status.textContent = "Device voice unavailable. Try again to load the backup voice (about 21 MB).";
      }
      play.textContent = "Try again";
    }
    function speakBackup() {
      const id = ++sequence;
      if (!context) context = new AudioEngine();
      context.resume().catch(() => { if (id === sequence) fail(); });
      if (!worker) {
        status.textContent = "Loading the backup voice…";
        worker = new Worker("assets/story-voice.js?v=1");
        worker.onerror = () => {
          worker.terminate();
          worker = null;
          workerError?.();
        };
        worker.onmessage = ({data}) => receive?.(data);
      }
      workerError = () => { if (id === sequence) fail(); };
      receive = async data => {
        if (data.id !== sequence) return;
        if (data.error) return fail();
        try {
          const sound = await context.decodeAudioData(data.wav);
          if (data.id !== sequence) return;
          clearTimeout(timer);
          status.textContent = "Listening · " + storyTitle;
          source = context.createBufferSource();
          source.buffer = sound;
          source.connect(context.destination);
          source.onended = () => { if (data.id === sequence) advance(); };
          source.start();
        } catch { if (data.id === sequence) fail(); }
      };
      timer = setTimeout(fail, 60000);
      worker.postMessage({text: sentences[at], speed: Number(rate.value), id});
    }
    function say() {
      if (activeStop && activeStop !== stop) activeStop();
      activeStop = stop;
      playing = true;
      play.textContent = "Pause";
      status.textContent = "Listening · " + storyTitle;
      if (voice.value === "backup") {
        try { speakBackup(); } catch { fail(); }
        return;
      }
      const utterance = new SpeechSynthesisUtterance(sentences[at]);
      const selected = voices.find(v => v.voiceURI === voice.value);
      if (selected) utterance.voice = selected;
      utterance.lang = selected?.lang || voices.find(v => v.default)?.lang || voices[0]?.lang || "en-AU";
      utterance.rate = Number(rate.value);
      current = utterance;
      timer = setTimeout(fail, 12000);
      utterance.onstart = () => { if (current === utterance) clearTimeout(timer); };
      utterance.onerror = () => { if (current === utterance) fail(); };
      utterance.onend = () => { if (current === utterance) advance(); };
      try { synth.speak(utterance); } catch { fail(); }
    }
    function start() {
      if (play.textContent === "Replay") at = 0;
      showSentence();
      say();
    }
    function seek() {
      const resume = playing;
      stop();
      at = Number(position.value);
      showSentence();
      play.textContent = "Play";
      readyText();
      if (resume) start();
    }
    showSentence();
    if (nativeSpeech || backup) {
      updateVoices();
      synth?.addEventListener?.("voiceschanged", updateVoices);
      play.addEventListener("click", () => playing ? stop() : start());
      restart.addEventListener("click", () => { stop(); at = 0; start(); });
      position.addEventListener("change", seek);
      for (const control of [rate, voice]) control.addEventListener("change", seek);
      window.addEventListener("pagehide", () => stop());
    } else {
      status.textContent = "Read-aloud is unavailable in this browser. Open this page in a browser with speech support.";
      for (const item of [voice, rate, play, restart, position]) item.disabled = true;
    }
    panel.addEventListener("toggle", () => {
      if (!panel.open) select(tabs[0], false);
      else if (activeStop && activeStop !== stop) activeStop();
    });
    new MutationObserver(() => {
      if (panel.closest("[hidden]")) stop();
    }).observe(panel, {attributes: true, attributeFilter: ["hidden"]});

    const quiz = JSON.parse(lesson.dataset.test);
    const test = get("questions");
    let index, answers, choices;
    function element(tag, text, className) {
      const el = document.createElement(tag);
      if (text) el.textContent = text;
      if (className) el.className = className;
      return el;
    }
    function action(label, callback, primary = false) {
      const button = element("button", label, primary ? "life-primary" : "");
      button.type = "button";
      button.addEventListener("click", callback);
      return button;
    }
    function resetTest(focus = true) {
      index = 0;
      answers = Array(quiz.length).fill(null);
      choices = quiz.map(() => {
        const order = [1, 2, 3];
        for (let i = 2; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
        return order;
      });
      render(focus);
    }
    function render(focus = true) {
      const row = quiz[index];
      const heading = element("h3", "Question " + (index + 1) + " of " + quiz.length);
      heading.tabIndex = -1;
      const field = element("fieldset");
      field.append(element("legend", row[0]));
      const nav = element("div", "", "life-actions");
      const prev = action("Previous", () => { index--; render(); });
      prev.disabled = index === 0;
      const last = index === quiz.length - 1;
      const next = action(last ? "Submit test" : "Next →", () => {
        if (last) finish();
        else { index++; render(); }
      }, true);
      next.disabled = answers[index] === null;
      for (const option of choices[index]) {
        const label = element("label"), radio = element("input");
        radio.type = "radio";
        radio.name = prefix + "answer";
        radio.checked = answers[index] === option;
        radio.addEventListener("change", () => {
          answers[index] = option;
          next.disabled = false;
        });
        label.append(radio, row[option]);
        field.append(label);
      }
      nav.append(prev, next);
      test.replaceChildren(heading, field, nav, element("small", "See your score and explanations after all ten questions."));
      if (focus) heading.focus();
    }
    function finish() {
      const score = answers.filter(answer => answer === 1).length;
      const title = element("h3", "Your score · " + score + " / " + quiz.length);
      title.tabIndex = -1;
      const note = element("p", "Result saved on this device.");
      try {
        const key = "nur-quiz-progress-v1";
        const logs = JSON.parse(localStorage.getItem(key) || "[]");
        logs.unshift({subject: subject.name, topic: storyTitle, topicId,
          mode: "test", score, total: quiz.length, unanswered: 0, date: new Date().toISOString()});
        localStorage.setItem(key, JSON.stringify(logs.slice(0, 200)));
      } catch { note.textContent = "Your browser could not save this result."; }
      test.replaceChildren(title, note, action("Try again", () => resetTest(), true));
      quiz.forEach((row, i) => {
        const review = element("details", "", "life-review");
        const correct = answers[i] === 1;
        review.open = !correct;
        review.append(element("summary", (correct ? "Correct" : "Incorrect") + " · " + (i + 1) + ". " + row[0]));
        if (!correct) review.append(element("p", "You chose “" + row[answers[i]] + "”"));
        review.append(element("strong", row[1]), element("p", row[4]));
        test.append(review);
      });
      title.focus();
      panel.scrollIntoView({block: "start"});
    }
    resetTest(false);
  }
})();
