// Pulse demo: the menu-bar lamp and the tray step through a few scenes and
// loop, as Pulse 44 shows them (EXPERIENCE.md §3–4):
// - one lamp everywhere, shape and colour together: solid red needs you,
//   solid blue with a tick has a result, green ring running,
//   hollow grey recent, dashed grey detected;
// - the menu-bar title only while something waits (the count) or while more
//   than one result is new;
// - a new wait dims the lamp once, never a running animation (and not at
//   all under reduced motion);
// - each scene is the tray opened anew: the most pressing row is first, and
//   a wait or the first result is a card with its words and its buttons.
// Scenes come from data-demo-pulse; the still in the HTML is one of them
// (data-start). It starts once on screen, pauses off screen, and never starts
// by itself under reduced motion; Pause / Play is always there.
(function () {
  var root = document.querySelector("[data-demo-pulse]");
  if (!root) return;
  var scenes = JSON.parse(root.dataset.demoPulse);
  var index = Number(root.dataset.start) || 0;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var toggle = root.querySelector("[data-pulse-toggle]");
  var glanceLamp = root.querySelector("[data-glance-lamp]");
  var glanceTitle = root.querySelector("[data-glance-title]");
  var sentence = root.querySelector("[data-sentence]");
  var header = root.querySelector("[data-header]");
  var counts = root.querySelector("[data-header-counts]");
  var rows = Array.prototype.map.call(root.querySelectorAll("[data-row]"), function (li) {
    return {
      li: li,
      lamp: li.querySelector("[data-lamp]"),
      title: li.querySelector("[data-title]"),
      meta: li.querySelector("[data-meta]"),
      chip: li.querySelector("[data-chip]"),
      quote: li.querySelector("[data-quote]"),
      facts: li.querySelector("[data-facts]"),
      actions: li.querySelector("[data-actions]"),
    };
  });
  var STATES = ["waiting", "done", "running", "stalled", "recent", "process"];
  function setState(el, prefix, state) {
    STATES.forEach(function (s) {
      el.classList.toggle(prefix + s, s === state);
    });
  }
  // Each scene's time on screen, in milliseconds: a card stays longer.
  var hold = function (scene) {
    return scene.rows[0].actions ? 4200 : 2600;
  };

  function show(i) {
    var before = scenes[index];
    var scene = scenes[i];
    index = i;
    setState(glanceLamp, "pulse-lamp-", scene.lamp);
    glanceTitle.textContent = scene.glanceTitle || "";
    if (sentence) sentence.textContent = scene.lampSentence;
    header.textContent = scene.headerStatus;
    setState(header, "is-", scene.lamp);
    if (counts) counts.textContent = scene.headerAgents || "";
    scene.rows.forEach(function (row, r) {
      var el = rows[r];
      if (!el) return;
      var hasActions = Array.isArray(row.actions) && row.actions.length > 0;
      setState(el.li, "pulse-row-", row.state);
      setState(el.lamp, "pulse-lamp-", row.state);
      el.li.classList.toggle("is-card", hasActions);
      el.title.textContent = row.title;
      if (el.meta) el.meta.textContent = row.meta || "";
      if (el.chip) el.chip.textContent = row.chip || "";
      [
        [el.quote, row.quote],
        [el.facts, row.facts],
      ].forEach(function (line) {
        if (!line[0]) return;
        line[0].textContent = line[1] || "";
        line[0].hidden = !line[1];
      });
      if (el.actions) {
        el.actions.hidden = !hasActions;
        if (hasActions) {
          el.actions.textContent = "";
          row.actions.forEach(function (label, idx) {
            var span = document.createElement("span");
            span.className = "pulse-action-chip" + (idx === 0 ? " is-primary" : "");
            span.textContent = label;
            el.actions.appendChild(span);
          });
        }
      }
    });
    // A new wait: the lamp dims once.
    if (scene.lamp === "waiting" && before.lamp !== "waiting" && !reduce.matches) {
      glanceLamp.classList.remove("is-new");
      void glanceLamp.offsetWidth;
      glanceLamp.classList.add("is-new");
    }
  }

  var timer = 0;
  var playing = false;
  var userPaused = reduce.matches;
  var inView = false;
  function tick() {
    show((index + 1) % scenes.length);
    timer = setTimeout(tick, hold(scenes[index]));
  }
  function play() {
    if (playing) return;
    playing = true;
    timer = setTimeout(tick, hold(scenes[index]));
    label();
  }
  function pause() {
    playing = false;
    clearTimeout(timer);
    label();
  }
  function label() {
    toggle.textContent = playing ? toggle.dataset.pauseLabel : toggle.dataset.playLabel;
  }
  toggle.addEventListener("click", function () {
    userPaused = playing;
    if (playing) pause();
    else play();
  });
  label();

  if (!("IntersectionObserver" in window)) {
    if (!userPaused) play();
    return;
  }
  new IntersectionObserver(
    function (entries) {
      inView = entries[0].isIntersecting;
      if (inView && !userPaused) play();
      else if (!inView) pause();
    },
    { threshold: 0.3 },
  ).observe(root);
})();
