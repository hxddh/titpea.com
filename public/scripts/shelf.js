// Home's shelf: the line under the icons names the one pointed at or focused.
// Without this script the line keeps its link to About.
(function () {
  var shelf = document.querySelector("[data-shelf]");
  var caption = document.querySelector("[data-shelf-caption]");
  if (!shelf || !caption) return;
  var resting = Array.prototype.slice.call(caption.childNodes);

  function show(event) {
    var link = event.target.closest("a[data-name]");
    if (!link) return;
    var name = document.createElement("strong");
    name.textContent = link.dataset.name;
    caption.replaceChildren(name, link.dataset.text);
  }

  function rest() {
    caption.replaceChildren.apply(caption, resting);
  }

  if (window.matchMedia("(hover: hover)").matches) {
    shelf.addEventListener("mouseover", show);
    shelf.addEventListener("mouseleave", rest);
  }
  shelf.addEventListener("focusin", show);
  shelf.addEventListener("focusout", rest);
})();
