// The hero's install line: auto-selects the command matching the reader's OS
// and enables interactive platform tabs when multiple install lines exist.
// Without JS, the first install line shows; Get started below lists all commands.
(function () {
  var box = document.querySelector("[data-install]");
  if (!box) return;
  var items = Array.prototype.slice.call(box.querySelectorAll(".quick-install-item"));
  if (!items.length) return;

  var tabsWrap = box.querySelector("[data-install-tabs]");
  var tabs = tabsWrap ? Array.prototype.slice.call(tabsWrap.querySelectorAll("[data-install-tab]")) : [];

  function activate(index) {
    items.forEach(function (item, idx) {
      item.hidden = idx !== index;
    });
    tabs.forEach(function (tab, idx) {
      var active = idx === index;
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
    });
  }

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

  var matched = -1;
  if (system) {
    items.forEach(function (item, idx) {
      if (matched !== -1) return;
      var on = item.getAttribute("data-install-on");
      if (!on || on.split(" ").indexOf(system) !== -1) matched = idx;
    });
  }

  if (tabs.length > 1 && tabsWrap) {
    tabsWrap.hidden = false;
    activate(matched !== -1 ? matched : 0);
    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        activate(idx);
      });
    });
  } else if (system) {
    if (matched !== -1) {
      activate(matched);
      box.hidden = false;
    } else {
      box.hidden = true;
    }
  }
})();
