// The hero's install line: auto-select the first command whose platforms fit
// the reader's system, and when a product offers more than one install path,
// show quiet platform tabs so a reader can switch manually (for example, to
// copy the Linux command while browsing on macOS). Without JS, the first
// command shows; Get started below always keeps every command.
(function () {
  var box = document.querySelector("[data-install]");
  if (!box) return;
  var items = Array.prototype.slice.call(box.querySelectorAll(".quick-install-item"));
  if (!items.length) return;
  var tabsBox = box.querySelector("[data-install-tabs]");
  var tabs = tabsBox ? Array.prototype.slice.call(tabsBox.querySelectorAll("[data-install-tab]")) : [];

  var data = navigator.userAgentData;
  var name = ((data && data.platform) || navigator.platform || "").toLowerCase();
  var ua = navigator.userAgent.toLowerCase();
  // iPadOS Safari reports itself as a Mac; a touch screen tells them apart.
  var system = /android/.test(ua)
    ? "android"
    : /iphone|ipad/.test(ua) || (/mac/.test(name) && navigator.maxTouchPoints > 1)
      ? "ios"
      : /mac/.test(name)
        ? "macos"
        : /win/.test(name)
          ? "windows"
          : /linux/.test(name)
            ? "linux"
            : "";

  var matchedIndex = -1;
  if (system) {
    for (var i = 0; i < items.length; i += 1) {
      var on = items[i].getAttribute("data-install-on");
      if (!on || on.split(" ").indexOf(system) !== -1) {
        matchedIndex = i;
        break;
      }
    }
  }

  function select(index, focusTab) {
    items.forEach(function (item, idx) {
      item.hidden = idx !== index;
    });
    tabs.forEach(function (tab, idx) {
      var active = idx === index;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
      if (active && focusTab) tab.focus();
    });
  }

  if (tabsBox && tabs.length > 1) {
    tabsBox.hidden = false;
    select(matchedIndex !== -1 ? matchedIndex : 0, false);
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        select(index, false);
      });
      tab.addEventListener("keydown", function (event) {
        var next = -1;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next !== -1) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
    return;
  }

  if (!system) return;
  if (matchedIndex === -1) {
    items.forEach(function (item) {
      item.hidden = true;
    });
    box.hidden = true;
    return;
  }
  select(matchedIndex, false);
})();
