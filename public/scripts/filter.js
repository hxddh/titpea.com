// Home's index filter: one product line (or Agent-ready) at a time.
// Without this script the chips stay hidden and every product is listed.
(function () {
  var root = document.querySelector("[data-filters]");
  if (!root) return;
  root.hidden = false;
  var groups = document.querySelectorAll(".index-group");
  var buttons = root.querySelectorAll("[data-filter-line]");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var line = button.getAttribute("data-filter-line");
      buttons.forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      groups.forEach(function (group) {
        var cards = group.querySelectorAll("li[data-line]");
        if (line === "agent") {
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
          group.hidden = line !== "all" && group.getAttribute("data-line") !== line;
        }
      });
    });
  });
})();
