// Copy buttons: reveal them only where the Clipboard API exists, then say
// "Copied" for a moment after a write. When the browser refuses the write, the
// command is selected instead, so it can be copied by hand. The button is a
// polite live region, so a screen reader hears the new label.
(function () {
  if (!navigator.clipboard) return;
  document.querySelectorAll("[data-copy]").forEach(function (button) {
    var timer;
    function say(label, state) {
      button.textContent = button.getAttribute(label);
      button.setAttribute("data-state", state);
      clearTimeout(timer);
      timer = setTimeout(function () {
        button.textContent = button.getAttribute("data-copy-label");
        button.removeAttribute("data-state");
      }, 1600);
    }
    button.hidden = false;
    button.addEventListener("click", function () {
      navigator.clipboard.writeText(button.getAttribute("data-copy")).then(
        function () {
          say("data-copied-label", "copied");
        },
        function () {
          var code = button.parentNode.querySelector("code");
          var selection = window.getSelection();
          if (code && selection) {
            var range = document.createRange();
            range.selectNodeContents(code);
            selection.removeAllRanges();
            selection.addRange(range);
          }
          say("data-failed-label", "failed");
        },
      );
    });
  });
})();
