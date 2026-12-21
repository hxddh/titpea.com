// Interactive Storage Agent diff approval walkthrough (StorageDiffDemo.astro).
(function () {
  var root = document.querySelector("[data-storage-diff]");
  if (!root) return;

  var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-sd-tab]"));
  var panes = Array.prototype.slice.call(root.querySelectorAll("[data-sd-pane]"));

  function selectScenario(id) {
    tabs.forEach(function (tab) {
      var active = tab.getAttribute("data-sd-tab") === id;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    });
    panes.forEach(function (pane) {
      pane.hidden = pane.getAttribute("data-sd-pane") !== id;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectScenario(tab.getAttribute("data-sd-tab"));
    });
    tab.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      var next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus();
      selectScenario(tabs[next].getAttribute("data-sd-tab"));
    });
  });

  panes.forEach(function (pane) {
    var approve = pane.querySelector("[data-sd-approve]");
    var rollback = pane.querySelector("[data-sd-rollback]");
    var pill = pane.querySelector("[data-sd-pill]");
    var log = pane.querySelector("[data-sd-log]");
    var rawBtn = pane.querySelector("[data-sd-raw-toggle]");
    var diffEl = pane.querySelector("[data-sd-diff]");
    var rawEl = pane.querySelector("[data-sd-raw]");

    if (approve && rollback && pill && log) {
      approve.addEventListener("click", function () {
        pill.textContent = pill.getAttribute("data-applied");
        pill.setAttribute("data-state", "applied");
        log.textContent = log.getAttribute("data-applied");
        log.setAttribute("data-state", "applied");
        approve.disabled = true;
        rollback.disabled = false;
      });
      rollback.addEventListener("click", function () {
        pill.textContent = pill.getAttribute("data-rolledback");
        pill.setAttribute("data-state", "pending");
        log.textContent = log.getAttribute("data-rolledback");
        log.setAttribute("data-state", "rolledback");
        approve.disabled = false;
        rollback.disabled = true;
      });
    }

    if (rawBtn && diffEl && rawEl) {
      rawBtn.addEventListener("click", function () {
        var showingRaw = !rawEl.hidden;
        rawEl.hidden = showingRaw;
        diffEl.hidden = !showingRaw;
        rawBtn.textContent = showingRaw ? rawBtn.getAttribute("data-inspect") : rawBtn.getAttribute("data-back");
      });
    }
  });
})();
