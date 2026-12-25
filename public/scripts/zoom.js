// Screenshot zoom: each product screenshot becomes a button that opens the
// full image in a modal dialog. Esc, the close button, or a click closes it.
// On a phone the image is wider than the screen: it opens on the place that was
// tapped, and an Enlarge button under the picture says that it opens at all.
(function () {
  var shots = document.querySelectorAll(".show-hero img, .show-shot img, .show-figure img");
  if (!shots.length || typeof HTMLDialogElement !== "function") return;
  var zh = document.documentElement.lang.indexOf("zh") === 0;
  var dialog;
  var image;

  // Built on first use, so the page never carries an empty <img>.
  function ensureDialog() {
    if (dialog) return;
    dialog = document.createElement("dialog");
    dialog.className = "zoom-dialog";
    dialog.setAttribute("aria-label", zh ? "放大查看截图" : "Enlarged screenshot");
    image = document.createElement("img");
    var close = document.createElement("button");
    close.type = "button";
    close.className = "zoom-close";
    close.textContent = zh ? "关闭" : "Close";
    dialog.append(close, image);
    document.body.append(dialog);
    var mobilePan = window.matchMedia("(max-width: 640px)");
    dialog.addEventListener("click", function (event) {
      if (mobilePan.matches && event.target === image) return;
      dialog.close();
    });
    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("zoom-open");
      image.removeAttribute("src");
    });
  }

  shots.forEach(function (shot) {
    var trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "zoom-trigger";
    trigger.setAttribute("aria-label", (zh ? "放大查看：" : "Enlarge: ") + shot.alt);
    // A light/dark pair: the button shows and hides with its image (base.css).
    if (shot.dataset.appearance) trigger.dataset.appearance = shot.dataset.appearance;
    shot.replaceWith(trigger);
    trigger.append(shot);
    trigger.addEventListener("click", function (event) {
      ensureDialog();
      // The place pressed, as a share of the picture; a key or a button has none.
      var box = shot.getBoundingClientRect();
      var pressed = event.detail > 0;
      var x = pressed ? (event.clientX - box.left) / box.width : 0;
      var y = pressed ? (event.clientY - box.top) / box.height : 0;
      image.width = shot.getAttribute("width");
      image.height = shot.getAttribute("height");
      image.src = shot.getAttribute("src");
      image.alt = shot.alt;
      document.documentElement.classList.add("zoom-open");
      dialog.showModal();
      dialog.scrollTo(
        image.offsetLeft + x * image.offsetWidth - dialog.clientWidth / 2,
        image.offsetTop + y * image.offsetHeight - dialog.clientHeight / 2,
      );
    });
  });

  document.querySelectorAll("[data-zoom-open]").forEach(function (button) {
    button.addEventListener("click", function () {
      // Of a light and a dark picture, the one in view.
      var triggers = Array.from(button.closest("figure").querySelectorAll(".zoom-trigger"));
      var shown = triggers.find(function (trigger) {
        return trigger.offsetWidth > 0;
      });
      if (shown) shown.click();
    });
  });
})();
