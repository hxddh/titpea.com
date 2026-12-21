// Interactive sonde S3 request waterfall demo (SondeTraceDemo.astro).
(function () {
  var root = document.querySelector("[data-sonde-demo]");
  if (!root) return;

  var filters = Array.prototype.slice.call(root.querySelectorAll("[data-sn-filter]"));
  var items = Array.prototype.slice.call(root.querySelectorAll("li[data-sn-op]"));
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-sn-row]"));
  var outOp = root.querySelector("[data-sn-out-op]");
  var outStatus = root.querySelector("[data-sn-out-status]");
  var outKey = root.querySelector("[data-sn-out-key]");
  var outMs = root.querySelector("[data-sn-out-ms]");
  var outBytes = root.querySelector("[data-sn-out-bytes]");
  var outNote = root.querySelector("[data-sn-out-note]");

  function selectRow(btn) {
    buttons.forEach(function (other) {
      other.setAttribute("aria-pressed", other === btn ? "true" : "false");
    });
    if (outOp) outOp.textContent = btn.getAttribute("data-sn-detail-op") || "";
    if (outStatus) outStatus.textContent = btn.getAttribute("data-sn-detail-status") || "";
    if (outKey) outKey.textContent = btn.getAttribute("data-sn-detail-key") || "";
    if (outMs) outMs.textContent = btn.getAttribute("data-sn-detail-ms") || "";
    if (outBytes) outBytes.textContent = btn.getAttribute("data-sn-detail-bytes") || "";
    if (outNote) outNote.textContent = btn.getAttribute("data-sn-detail-note") || "";
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectRow(btn);
    });
  });

  filters.forEach(function (filterBtn) {
    filterBtn.addEventListener("click", function () {
      var op = filterBtn.getAttribute("data-sn-filter") || "all";
      filters.forEach(function (other) {
        other.setAttribute("aria-pressed", other === filterBtn ? "true" : "false");
      });
      var firstVisible = null;
      items.forEach(function (item) {
        var match = op === "all" || item.getAttribute("data-sn-op") === op;
        item.hidden = !match;
        if (match && !firstVisible) firstVisible = item.querySelector("[data-sn-row]");
      });
      if (firstVisible) selectRow(firstVisible);
    });
  });
})();
