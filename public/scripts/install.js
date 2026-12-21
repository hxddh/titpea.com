// The hero's install line: of the product's install commands, show the first
// whose platforms include the reader's system (or that names none). Without
// this script the first one shows; a system none fits hides the line, and
// Get started below still lists every command.
(function () {
  var box = document.querySelector("[data-install]");
  if (!box) return;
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
  if (!system) return;
  var items = box.querySelectorAll(".quick-install-item");
  var chosen = null;
  items.forEach(function (item) {
    var on = item.getAttribute("data-install-on");
    if (!chosen && (!on || on.split(" ").indexOf(system) !== -1)) chosen = item;
  });
  items.forEach(function (item) {
    item.hidden = item !== chosen;
  });
  box.hidden = !chosen;
})();
