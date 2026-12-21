// Home v9 interactive studio stage (all four product lines) and Agent Hub tabs.
// Strict CSP safe: zero inline styles, zero inline event handlers, graceful static fallback.
(function () {
  /* ---------- 1. Four-Line Studio Stage Tabs ---------- */
  var stage = document.querySelector("[data-home-stage]");
  if (stage) {
    var tabs = Array.prototype.slice.call(stage.querySelectorAll("[data-stage-tab]"));
    var panes = Array.prototype.slice.call(stage.querySelectorAll("[data-stage-pane]"));

    function activateTab(id) {
      tabs.forEach(function (tab) {
        var active = tab.getAttribute("data-stage-tab") === id;
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
      });
      panes.forEach(function (pane) {
        pane.hidden = pane.getAttribute("data-stage-pane") !== id;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(tab.getAttribute("data-stage-tab"));
      });
      tab.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        var next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        activateTab(tabs[next].getAttribute("data-stage-tab"));
      });
    });

    /* ---------- 1a. Storage: Storage Agent Diff Approval ---------- */
    var saApprove = stage.querySelector("[data-sa-approve]");
    var saRollback = stage.querySelector("[data-sa-rollback]");
    var saPill = stage.querySelector("[data-sa-pill]");
    var saLog = stage.querySelector("[data-sa-log]");
    var saRawBtn = stage.querySelector("[data-sa-raw-toggle]");
    var saDiffView = stage.querySelector("[data-sa-diff]");
    var saRawView = stage.querySelector("[data-sa-raw]");

    if (saApprove && saRollback && saPill && saLog) {
      saApprove.addEventListener("click", function () {
        saPill.textContent = saPill.getAttribute("data-label-applied");
        saPill.setAttribute("data-state", "applied");
        saLog.textContent = saLog.getAttribute("data-log-applied");
        saLog.setAttribute("data-state", "applied");
        saApprove.disabled = true;
        saRollback.disabled = false;
      });
      saRollback.addEventListener("click", function () {
        saPill.textContent = saPill.getAttribute("data-label-rolledback");
        saPill.setAttribute("data-state", "pending");
        saLog.textContent = saLog.getAttribute("data-log-rolledback");
        saLog.setAttribute("data-state", "rolledback");
        saApprove.disabled = false;
        saRollback.disabled = true;
      });
    }
    if (saRawBtn && saDiffView && saRawView) {
      saRawBtn.addEventListener("click", function () {
        var showingRaw = !saRawView.hidden;
        saRawView.hidden = showingRaw;
        saDiffView.hidden = !showingRaw;
        saRawBtn.textContent = showingRaw
          ? saRawBtn.getAttribute("data-label-inspect")
          : saRawBtn.getAttribute("data-label-back");
      });
    }

    /* ---------- 1b. Agents: Pulse Menu-Bar Lamp ---------- */
    var pLamp = stage.querySelector("[data-p-lamp]");
    var pSummary = stage.querySelector("[data-p-summary]");
    var pAllow1 = stage.querySelector("[data-p-allow1]");
    var pDeny1 = stage.querySelector("[data-p-deny1]");
    var pDeny2 = stage.querySelector("[data-p-deny2]");
    var pReset = stage.querySelector("[data-p-reset]");
    var pR1 = stage.querySelector("[data-p-row='1']");
    var pR2 = stage.querySelector("[data-p-row='2']");
    var pC1 = stage.querySelector("[data-p-chip='1']");
    var pC2 = stage.querySelector("[data-p-chip='2']");
    var pA1 = stage.querySelector("[data-p-actions='1']");
    var pA2 = stage.querySelector("[data-p-actions='2']");

    if (pLamp && pSummary && pAllow1 && pDeny1 && pDeny2 && pReset) {
      var waiting1 = true;
      var waiting2 = true;
      function syncPulse() {
        var count = (waiting1 ? 1 : 0) + (waiting2 ? 1 : 0);
        pLamp.setAttribute("data-state", count > 0 ? "waiting" : "clear");
        pSummary.textContent =
          count > 0
            ? pSummary.getAttribute("data-waiting").replace("{count}", String(count))
            : pSummary.getAttribute("data-clear");
      }
      pAllow1.addEventListener("click", function () {
        waiting1 = false;
        pR1.setAttribute("data-state", "running");
        pC1.textContent = pC1.getAttribute("data-allowed");
        pA1.hidden = true;
        syncPulse();
      });
      pDeny1.addEventListener("click", function () {
        waiting1 = false;
        pR1.setAttribute("data-state", "denied");
        pC1.textContent = pC1.getAttribute("data-denied");
        pA1.hidden = true;
        syncPulse();
      });
      pDeny2.addEventListener("click", function () {
        waiting2 = false;
        pR2.setAttribute("data-state", "denied");
        pC2.textContent = pC2.getAttribute("data-blocked");
        pA2.hidden = true;
        syncPulse();
      });
      pReset.addEventListener("click", function () {
        waiting1 = true;
        waiting2 = true;
        pR1.setAttribute("data-state", "waiting");
        pC1.textContent = pC1.getAttribute("data-waiting");
        pA1.hidden = false;
        pR2.setAttribute("data-state", "danger");
        pC2.textContent = pC2.getAttribute("data-danger");
        pA2.hidden = false;
        syncPulse();
      });
    }

    /* ---------- 1c. Everyday: World Clock Daylight Ribbon ---------- */
    var wcSlider = stage.querySelector("[data-wc-slider]");
    var wcOffset = stage.querySelector("[data-wc-offset]");
    var wcReset = stage.querySelector("[data-wc-reset]");
    var wcRows = Array.prototype.slice.call(stage.querySelectorAll("[data-wc-zone]"));

    if (wcSlider && wcRows.length > 0 && typeof Intl !== "undefined" && Intl.DateTimeFormat) {
      function renderClocks() {
        var off = Number(wcSlider.value);
        if (wcOffset) {
          var nowLabel = wcOffset.getAttribute("data-now") || "Now";
          wcOffset.textContent = off === 0 ? nowLabel : (off > 0 ? "+" : "") + off + "h";
        }
        var base = new Date(Date.now() + off * 3600000);
        wcRows.forEach(function (row) {
          var zone = row.getAttribute("data-wc-zone");
          var timeEl = row.querySelector("[data-wc-time]");
          var cursorEl = row.querySelector("[data-wc-cursor]");
          try {
            var parts = new Intl.DateTimeFormat("en-GB", {
              timeZone: zone,
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }).formatToParts(base);
            var h =
              Number(
                parts.find(function (p) {
                  return p.type === "hour";
                }).value,
              ) % 24;
            var m = Number(
              parts.find(function (p) {
                return p.type === "minute";
              }).value,
            );
            if (timeEl) {
              timeEl.textContent = String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
            }
            if (cursorEl) {
              var x = Math.round(((h + m / 60) / 24) * 236);
              cursorEl.setAttribute("x", String(x));
            }
          } catch (_) {
            // Leave static fallback time intact if Intl rejects a zone.
          }
        });
      }
      wcSlider.addEventListener("input", renderClocks);
      if (wcReset) {
        wcReset.addEventListener("click", function () {
          wcSlider.value = "0";
          renderClocks();
        });
      }
      renderClocks();
    }

    /* ---------- 1d. Games: Chessboard Mate-in-1 (Qf6 -> g7#) ---------- */
    var board = stage.querySelector("[data-chess-board]");
    var chStatus = stage.querySelector("[data-chess-status]");
    var chReset = stage.querySelector("[data-chess-reset]");
    if (board && chStatus && chReset) {
      var squares = Array.prototype.slice.call(board.querySelectorAll("[data-sq]"));
      var selected = false;
      var solved = false;

      function syncBoard() {
        squares.forEach(function (sq) {
          var id = sq.getAttribute("data-sq");
          sq.removeAttribute("data-selected");
          sq.removeAttribute("data-target");
          sq.removeAttribute("data-mate");
          if (id === "f6") sq.textContent = solved ? "" : "\u2655";
          if (id === "g7") sq.textContent = solved ? "\u2655" : "";
          if (!solved && selected && id === "f6") sq.setAttribute("data-selected", "");
          if (!solved && selected && id === "g7") sq.setAttribute("data-target", "");
          if (solved && id === "g8") sq.setAttribute("data-mate", "");
        });
      }

      squares.forEach(function (sq) {
        sq.addEventListener("click", function () {
          if (solved) return;
          var id = sq.getAttribute("data-sq");
          if (id === "f6") {
            selected = !selected;
            syncBoard();
          } else if (selected && id === "g7") {
            solved = true;
            selected = false;
            chStatus.textContent = chStatus.getAttribute("data-solved");
            chStatus.setAttribute("data-state", "solved");
            syncBoard();
          }
        });
      });

      chReset.addEventListener("click", function () {
        solved = false;
        selected = false;
        chStatus.textContent = chStatus.getAttribute("data-prompt");
        chStatus.removeAttribute("data-state");
        syncBoard();
      });
    }
  }

  /* ---------- 2. Agent Hub Tabbed Terminal ---------- */
  var hub = document.querySelector("[data-agent-hub]");
  if (hub) {
    var hubTabs = Array.prototype.slice.call(hub.querySelectorAll("[data-agent-tab]"));
    var hubPanels = Array.prototype.slice.call(hub.querySelectorAll("[data-agent-panel]"));
    var hubCopy = hub.querySelector("[data-copy]");

    function selectHubTab(id) {
      hubTabs.forEach(function (tab) {
        var on = tab.getAttribute("data-agent-tab") === id;
        tab.setAttribute("aria-selected", on ? "true" : "false");
      });
      hubPanels.forEach(function (panel) {
        var on = panel.getAttribute("data-agent-panel") === id;
        panel.hidden = !on;
        if (on && hubCopy) {
          hubCopy.setAttribute("data-copy", panel.textContent || "");
        }
      });
    }

    hubTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        selectHubTab(tab.getAttribute("data-agent-tab"));
      });
    });
  }
})();
