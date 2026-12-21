// Interactive Corecut lakehouse layout inspector and rewrite planner (CorecutLayoutDemo.astro).
(function () {
  var root = document.querySelector("[data-corecut-demo]");
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-cc-tab]"));
  var panes = Array.prototype.slice.call(root.querySelectorAll("[data-cc-pane]"));
  var modeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-cc-mode]"));
  var currentMode = "before";

  function syncMode() {
    modeBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-cc-mode") === currentMode ? "true" : "false");
    });
    panes.forEach(function (pane) {
      pane.querySelectorAll("[data-cc-state]").forEach(function (view) {
        view.hidden = view.getAttribute("data-cc-state") !== currentMode;
      });
    });
  }

  function selectDataset(id) {
    tabs.forEach(function (tab) {
      var active = tab.getAttribute("data-cc-tab") === id;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    });
    panes.forEach(function (pane) {
      pane.hidden = pane.getAttribute("data-cc-pane") !== id;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectDataset(tab.getAttribute("data-cc-tab"));
    });
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      var next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus();
      selectDataset(tabs[next].getAttribute("data-cc-tab"));
    });
  });

  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentMode = btn.getAttribute("data-cc-mode") || "before";
      syncMode();
    });
  });
})();
