// Home's index filter: one product line (or Agent-ready) at a time, plus
// four-line overview jump links. Without this script the chips stay hidden and
// every product is listed.
(function () {
  var root = document.querySelector("[data-filters]");
  if (!root) return;
  root.hidden = false;
  var groups = document.querySelectorAll(".index-group");
  var buttons = root.querySelectorAll("[data-filter-line]");

  function applyFilter(key) {
    buttons.forEach(function (other) {
      other.setAttribute("aria-pressed", other.getAttribute("data-filter-line") === key ? "true" : "false");
    });
    groups.forEach(function (group) {
      var cards = group.querySelectorAll("li[data-line]");
      if (key === "agent") {
        var visible = 0;
        cards.forEach(function (card) {
          var isAgent = card.getAttribute("data-agent") === "true";
          card.hidden = !isAgent;
          if (isAgent) visible += 1;
        });
        group.hidden = visible === 0;
      } else {
        cards.forEach(function (card) {
          card.hidden = false;
        });
        group.hidden = key !== "all" && group.getAttribute("data-line") !== key;
      }
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter-line"));
    });
  });

  document.querySelectorAll("[data-jump-line]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      var line = trigger.getAttribute("data-jump-line");
      if (line) applyFilter(line);
      var target = document.getElementById("tools");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });
})();
