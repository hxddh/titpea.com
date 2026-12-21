(function () {
  var KEY = "titpea-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function stored() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function apply(theme) {
    if (theme === "dark" || theme === "light") root.dataset.theme = theme;
    else delete root.dataset.theme;
  }

  function resolved() {
    var t = root.dataset.theme;
    if (t === "dark" || t === "light") return t;
    return media && media.matches ? "dark" : "light";
  }

  // Apply a saved choice as early as possible so it paints correctly.
  apply(stored());

  // Scripts run: hero demos swap their no-JS stand-in for the live copy in
  // CSS, before the first paint, so the hero never changes height.
  root.classList.add("js");

  // The two media-based <meta name="theme-color"> tags follow the OS when no
  // manual choice is stored. When a choice IS stored, append an override tag
  // (no media query, last in <head>) so the browser chrome matches the chosen
  // theme instead of the OS preference. Its colour is copied from the matching
  // media tag (SiteLayout.astro), so the page paper is written in one place.
  function paintMeta() {
    var ATTR = "data-theme-color-override";
    var pref = stored();
    var override = document.head.querySelector("meta[" + ATTR + "]");
    if (pref === "dark" || pref === "light") {
      if (!override) {
        override = document.createElement("meta");
        override.setAttribute("name", "theme-color");
        override.setAttribute(ATTR, "");
        document.head.appendChild(override);
      }
      var source = document.head.querySelector(
        'meta[name="theme-color"][media="(prefers-color-scheme: ' + pref + ')"]',
      );
      if (source) override.setAttribute("content", source.getAttribute("content"));
    } else if (override) {
      override.parentNode.removeChild(override);
    }
  }

  // The tags come before this script, so the browser chrome follows a stored
  // choice from the first paint, on every page (with or without the toggle).
  paintMeta();

  function sync(button) {
    paintMeta();
    var dark = resolved() === "dark";
    button.setAttribute("aria-label", dark ? button.dataset.labelLight : button.dataset.labelDark);
    // The button is a glyph (chrome.css); its name is the aria-label above.
    button.hidden = false;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    sync(button);
    button.addEventListener("click", function () {
      var next = resolved() === "dark" ? "light" : "dark";
      apply(next);
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
      sync(button);
    });
    if (media && media.addEventListener) {
      media.addEventListener("change", function () {
        if (!stored()) sync(button);
      });
    }
  });
})();
