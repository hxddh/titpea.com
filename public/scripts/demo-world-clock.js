// World Clock demo: a small working copy of the extension's popup (World Clock
// 10.2, popup.js: sun(), drawReel(), glide(), show(), step()), run on the
// visitor's own clock with real IANA zones. Strings and cities come from data-
// attributes on [data-demo-clock]; without this script the store image stays.
(function () {
  var root = document.querySelector("[data-demo-clock]");
  if (!root) return;
  // A browser that cannot read zone parts gets the store image back: html.js
  // hid it from the first paint (demo.css) for the live copy this cannot run.
  if (!window.Intl || !Intl.DateTimeFormat.prototype.formatToParts) {
    root.classList.add("is-off");
    return;
  }
  var d = root.dataset;
  var $ = function (name) {
    return root.querySelector("[data-" + name + "]");
  };
  var MIN = 6e4;
  var HOUR = 36e5;
  var DAY = 864e5;
  var AHEAD = 14 * DAY;
  var REACH = 7 * DAY; // how far from now the copy goes, either way (the extension: ten years)
  var PX = 13; // per hour; matches .clock-strip in demo-world-clock.css
  var SPAN = 36; // hours drawn either side of the anchor
  var lang = document.documentElement.lang || "en";
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  var cities = JSON.parse(d.cities);
  var known = JSON.parse(d.localNames)
    .concat(cities)
    .filter(function (c) {
      return c.zone === localTz;
    })[0];
  // A zone we can't place in a country gets no weekend, rather than the
  // browser language's region (an en-GB visitor in Jerusalem).
  var here = known || { name: localTz.split("/").pop().replace(/_/g, " "), zone: localTz };

  /* ---------- Time ---------- */

  // One cached formatter per zone; the wall clock as numbers, offset in minutes.
  var WD = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
  var parts = {};
  function wall(tz, t) {
    var f = (parts[tz] =
      parts[tz] ||
      new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hourCycle: "h23",
        weekday: "short",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
      }));
    var p = {};
    f.formatToParts(t).forEach(function (x) {
      p[x.type] = x.value;
    });
    var hour = +p.hour % 24;
    var ms = Date.UTC(+p.year, +p.month - 1, +p.day, hour, +p.minute);
    return {
      hour: hour,
      weekday: WD[p.weekday],
      day: Math.floor(ms / DAY),
      offset: Math.round((ms - Math.floor(t / MIN) * MIN) / MIN),
    };
  }
  var h12 = /h1[12]/.test(new Intl.DateTimeFormat(lang, { hour: "numeric" }).resolvedOptions().hourCycle);
  var times = {};
  function clock(tz, t) {
    var f = (times[tz] =
      times[tz] ||
      new Intl.DateTimeFormat(lang, { timeZone: tz, hour: h12 ? "numeric" : "2-digit", minute: "2-digit" }));
    var out = { main: "", ap: "", apFirst: false };
    f.formatToParts(t).forEach(function (x, i) {
      if (x.type === "dayPeriod") {
        out.ap = x.value;
        out.apFirst = i === 0;
      } else out.main += x.value;
    });
    out.main = out.main.trim();
    out.text = out.apFirst ? out.ap + out.main : out.main + (out.ap ? " " + out.ap : "");
    return out;
  }
  // Weekend days from CLDR week data: Friday and Saturday in Riyadh, Sunday in Mumbai.
  function weekend(cc) {
    if (!cc) return [];
    try {
      var l = new Intl.Locale("und-" + cc);
      return (l.getWeekInfo ? l.getWeekInfo() : l.weekInfo).weekend || [6, 7];
    } catch (e) {
      return [6, 7];
    }
  }
  function working(r, w) {
    return w.hour >= 9 && w.hour < 18 && r.weekend.indexOf(w.weekday) < 0;
  }
  function fmtOffset(min) {
    if (!min) return "±0h";
    var a = Math.abs(min);
    var m = a % 60;
    return (min > 0 ? "+" : "−") + Math.floor(a / 60) + (m ? ":" + String(m).padStart(2, "0") : "h");
  }
  var shortDate = new Intl.DateTimeFormat(lang, { month: "numeric", day: "numeric" });
  var longDate = new Intl.DateTimeFormat(lang, { weekday: "long", month: "long", day: "numeric" });
  var weekdayName = new Intl.DateTimeFormat(lang, { weekday: "short" });
  // The next change of a city's offset from yours within two weeks (daylight
  // saving), a day at a time: changes a week apart would cancel out at the end.
  var shifts = {};
  function upcoming(tz, t) {
    var key = tz + Math.floor(t / HOUR);
    if (key in shifts) return shifts[key];
    var rel = function (x) {
      return wall(tz, x).offset - wall(localTz, x).offset;
    };
    var now = rel(t);
    var found = "";
    for (var hi = t + DAY; hi <= t + AHEAD; hi += DAY) {
      if (rel(hi) === now) continue;
      var lo = hi - DAY;
      while (hi - lo > HOUR) {
        var mid = (lo + hi) / 2;
        if (rel(mid) === now) lo = mid;
        else hi = mid;
      }
      found = "→ " + fmtOffset(rel(hi)) + " " + shortDate.format(hi);
      break;
    }
    return (shifts[key] = found);
  }

  /* ---------- Sky: the sun's real height over each city decides the colour ---------- */

  var RAD = Math.PI / 180;
  // Sun elevation and hour angle in degrees (low-precision almanac formula, good to about 0.5°).
  function sun(t, lat, lon) {
    var n = t / DAY - 10957.5;
    var g = (357.528 + 0.9856003 * n) * RAD;
    var L = 280.46 + 0.9856474 * n;
    var lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD;
    var eps = 23.439 * RAD;
    var dec = Math.asin(Math.sin(eps) * Math.sin(lam));
    var ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam));
    var ha = (280.46062 + 360.985647 * n + lon) * RAD - ra;
    var el = Math.asin(Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(ha));
    return { el: el / RAD, ha: Math.atan2(Math.sin(ha), Math.cos(ha)) };
  }
  // A zone without coordinates gets an equatorial sky at its offset: light from about 6 to 18.
  function sunOver(c, t) {
    return c.at ? sun(t, c.at[0], c.at[1]) : sun(t, 0, wall(c.zone, t).offset / 4);
  }
  var SKY = [-14, -5, 0, 5, 15]; // the elevation at which --clock-s0 … --clock-s4 are reached
  function skyColor(el) {
    if (el <= SKY[0]) return "var(--clock-s0)";
    for (var i = 1; i < SKY.length; i++) {
      if (el < SKY[i]) {
        var share = Math.round(((el - SKY[i - 1]) / (SKY[i] - SKY[i - 1])) * 100);
        return "color-mix(in oklab, var(--clock-s" + i + ") " + share + "%, var(--clock-s" + (i - 1) + "))";
      }
    }
    return "var(--clock-s4)";
  }
  function paintOrb(orb, c, t) {
    var s = sunOver(c, t);
    orb.style.background = "linear-gradient(" + skyColor(s.el + 4) + ", " + skyColor(s.el - 5) + ")";
    orb.style.setProperty("--clock-orb-x", (Math.sin(s.ha) * 4.6).toFixed(1) + "px");
    orb.style.setProperty("--clock-orb-y", (3.8 - Math.min(1, Math.max(-0.4, s.el / 45)) * 7.6).toFixed(1) + "px");
    orb.classList.toggle("is-night", s.el < -5);
  }

  /* ---------- The popup ---------- */

  var el = function (tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  var popup = root.querySelector(".clock-popup");
  var scrub = $("scrub");
  var reset = $("reset");
  var status = $("status");
  function face(r, time) {
    r.time = time;
    r.hm = el("span", "clock-hm");
    r.ap = el("span", "clock-ap");
    r.weekend = weekend(r.c.country);
    time.replaceChildren(r.hm, r.ap);
    return r;
  }
  $("name").textContent = here.name;
  var rows = [face({ c: here }, $("time"))].concat(
    cities
      .filter(function (c) {
        return c.zone !== localTz;
      })
      .map(function (c) {
        var r = face({ c: c }, el("p", "clock-time"));
        var who = el("div", "clock-who");
        var line = el("div", "clock-line");
        r.li = el("li", "clock-row");
        r.meta = el("p", "clock-meta");
        r.orb = el("span", "clock-orb");
        r.bar = el("div", "clock-strip");
        r.orb.setAttribute("aria-hidden", "true");
        line.append(r.bar);
        who.append(el("p", "clock-name", c.name), r.meta);
        r.li.append(r.orb, who, r.time, line);
        return r;
      }),
  );
  $("rows").replaceChildren.apply(
    $("rows"),
    rows.slice(1).map(function (r) {
      return r.li;
    }),
  );

  var at = null; // the moment shown (ms), or null for now
  var reel = null; // the hour the drawn reel is centred on
  var view = Date.now(); // the time under the needle, and where it is heading
  var goal = view;
  var frame = 0;
  var last = 0;
  var dragging = false;

  // Solid runs of colour over the reel, one call per half hour.
  function runs(colorAt) {
    var n = SPAN * 4;
    var stops = [];
    var from = 0;
    for (var i = 0; i < n; i++) {
      if (i + 1 < n && colorAt(i + 1) === colorAt(from)) continue;
      stops.push(colorAt(from) + " " + (from * PX) / 2 + "px " + ((i + 1) * PX) / 2 + "px");
      from = i + 1;
    }
    return "linear-gradient(90deg, " + stops.join(", ") + ")";
  }
  function drawReel(anchor) {
    reel = anchor;
    var start = anchor - SPAN * HOUR;
    var n = SPAN * 4;
    var i;
    var atWork = rows.map(function (r) {
      var out = [];
      for (var k = 0; k < n; k++) out.push(working(r, wall(r.c.zone, start + ((k + 0.5) * HOUR) / 2)));
      return out;
    });
    rows.forEach(function (r, k) {
      if (r.bar)
        r.bar.style.background = runs(function (j) {
          return atWork[k][j] ? "var(--clock-fg)" : "var(--clock-rest)";
        });
    });
    $("shared").style.background = runs(function (j) {
      return atWork.every(function (a) {
        return a[j];
      })
        ? "var(--clock-accent)"
        : "transparent";
    });
    var sky = [];
    for (i = 0; i <= n; i++) sky.push(skyColor(sunOver(here, start + (i * HOUR) / 2).el) + " " + (i * PX) / 2 + "px");
    $("sky").style.background = "linear-gradient(90deg, " + sky.join(", ") + ")";
    // Every six local hours, every three while dragging.
    var marks = [];
    for (i = 0; i <= SPAN * 2; i++) {
      var t = start + i * HOUR;
      var hour = wall(localTz, t).hour;
      if (hour % 3) continue;
      var mark = el(hour ? "span" : "b", "", hour ? String(h12 ? hour % 12 || 12 : hour) : weekdayName.format(t));
      if (hour % 6) mark.className = "is-minor";
      mark.style.setProperty("left", i * PX + "px");
      marks.push(mark);
    }
    $("hours").replaceChildren.apply($("hours"), marks);
  }
  function place() {
    if (reel === null || Math.abs(view - reel) > 18 * HOUR) drawReel(new Date(view).setMinutes(0, 0, 0));
    popup.style.setProperty("--clock-x", Math.round(((reel - view) / HOUR) * PX * 2) / 2 + "px");
  }
  function glideStep(t) {
    var dt = Math.min(50, Math.max(0, t - last));
    last = t;
    view += (goal - view) * (1 - Math.exp(-dt / 65));
    if (Math.abs(goal - view) < MIN) view = goal;
    place();
    frame = view === goal ? 0 : requestAnimationFrame(glideStep);
  }
  function glide(t, now) {
    goal = t;
    if (now || calm.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      view = t;
      return place();
    }
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(glideStep);
    }
  }

  var label = function (t) {
    var gap = Math.round((t - Math.floor(Date.now() / MIN) * MIN) / MIN);
    var a = Math.abs(gap);
    var days = Math.floor(a / 1440);
    var h = Math.floor((a % 1440) / 60);
    var m = a % 60;
    return (gap < 0 ? "−" : "+") + (days ? days + "d" : "") + (h ? h + "h" : "") + (m || !a ? m + "m" : "");
  };
  function dayWord(n, r, t) {
    if (!n) return "";
    if (n === 1) return d.tomorrow;
    if (n === -1) return d.yesterday;
    return new Intl.DateTimeFormat(lang, { month: "numeric", day: "numeric", timeZone: r.c.zone }).format(t);
  }
  function tick(animate) {
    var t = at === null ? Date.now() : at;
    var local = wall(localTz, t);
    var today = wall(localTz, Date.now()).day;
    rows.forEach(function (r) {
      var w = wall(r.c.zone, t);
      var c = clock(r.c.zone, t);
      if (r.hm.textContent !== c.main) {
        r.hm.textContent = c.main;
        if (animate && !calm.matches) {
          r.time.classList.remove("is-tick");
          void r.time.offsetWidth;
          r.time.classList.add("is-tick");
        }
      }
      r.ap.textContent = c.ap;
      r.ap.classList.toggle("is-first", c.apFirst);
      if (c.apFirst !== r.apFirst) {
        if (c.apFirst) r.hm.before(r.ap);
        else r.hm.after(r.ap);
        r.apFirst = c.apFirst;
      }
      r.text = r.c.name + " " + c.text;
      if (!r.li) return;
      var day = dayWord(w.day - today, r, t);
      var dst = upcoming(r.c.zone, t);
      if (day) r.text += ", " + day;
      r.meta.replaceChildren(
        fmtOffset(w.offset - local.offset),
        dst ? " " : "",
        dst ? el("span", "clock-dst", dst) : "",
        day ? " · " + day : "",
      );
      r.li.classList.toggle("is-off", !working(r, w));
      paintOrb(r.orb, r.c, t);
    });
    $("date").textContent = longDate.format(t);
    if (at !== null) $("shift").textContent = label(t);
    scrub.setAttribute("aria-valuenow", String(Math.round((t - Date.now()) / MIN)));
    scrub.setAttribute("aria-valuetext", (at === null ? d.now : label(t)) + ", " + clock(localTz, t).text);
    if (!dragging) glide(t, !animate);
  }

  /* ---------- Moving through time ---------- */

  var announce;
  function show(t) {
    var now = Date.now();
    at = t === null ? null : Math.max(now - REACH, Math.min(now + REACH, t));
    root.classList.toggle("is-shifted", at !== null);
    // The button goes when the time is back: focus stays in the popup.
    if (at === null && document.activeElement === reset) scrub.focus({ preventScroll: true });
    reset.hidden = at === null;
    $("tip").hidden = at !== null;
    tick(true);
    clearTimeout(announce);
    announce = setTimeout(function () {
      status.textContent = rows
        .map(function (r) {
          return r.text;
        })
        .join("; ");
    }, 700);
  }
  // The nearest local clock mark: the full hour or quarter (dir −1 before, 0 nearest, 1 after).
  function mark(t, min, dir) {
    var base = new Date(t).setMinutes(0, 0, 0);
    var n = (t - base) / (min * MIN);
    return base + (dir < 0 ? Math.ceil(n) - 1 : dir > 0 ? Math.floor(n) + 1 : Math.round(n)) * min * MIN;
  }
  // From now to the next full hour, then whole steps; stops at now on the way past it.
  function step(dir, min) {
    var now = Date.now();
    var from = at === null ? now : at;
    var to = at === null ? mark(now, min, dir) : at + dir * min * MIN;
    show(at !== null && (from - now) * (to - now) < 0 && Math.abs(from - now) >= MIN ? null : to);
  }
  function settle(t, min) {
    var m = mark(t, min, 0);
    var gap = Math.abs(t - Date.now());
    return gap < 5 * MIN || gap <= Math.abs(t - m) ? null : m;
  }

  // Drag the sky, or click a point on it; quarter hours, or now when that is nearer.
  scrub.addEventListener("pointerdown", function (e) {
    if (e.button) return;
    var x0 = e.clientX;
    var v0 = view;
    var moved = false;
    var move = function (ev) {
      if (!moved && Math.abs(ev.clientX - x0) < 4) return;
      if (!moved) {
        moved = dragging = true;
        cancelAnimationFrame(frame);
        frame = 0;
        scrub.setPointerCapture(e.pointerId);
        root.classList.add("is-dragging");
      }
      var now = Date.now();
      view = Math.max(now - REACH, Math.min(now + REACH, v0 - ((ev.clientX - x0) / PX) * HOUR));
      place();
      var to = settle(view, 15);
      if (to !== at) show(to);
    };
    var up = function (ev) {
      scrub.removeEventListener("pointermove", move);
      scrub.removeEventListener("pointerup", up);
      scrub.removeEventListener("pointercancel", up);
      dragging = false;
      root.classList.remove("is-dragging");
      if (moved) glide(at === null ? Date.now() : at);
      else if (ev.type === "pointerup") {
        var box = scrub.getBoundingClientRect();
        var dx = ev.clientX - (box.left + box.width / 2);
        if (Math.abs(dx) > 6) show(settle(view + (dx / PX) * HOUR, 30));
      }
    };
    scrub.addEventListener("pointermove", move);
    scrub.addEventListener("pointerup", up);
    scrub.addEventListener("pointercancel", up);
  });
  scrub.addEventListener("keydown", function (e) {
    var dir = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    var day = { PageUp: 1, PageDown: -1 }[e.key];
    if (!dir && !day && e.key !== "Home") return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    if (dir) step(dir, e.shiftKey ? 30 : 60);
    else if (day) show((at === null ? mark(Date.now(), 60, 0) : at) + day * DAY);
    else show(null);
  });
  root.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || at === null) return;
    e.preventDefault();
    show(null);
  });
  reset.addEventListener("click", function () {
    show(null);
  });

  // The wheel moves time over the sky once the reader has begun (focus, Shift,
  // or already moved), or on a sideways swipe; scrolling the page past the
  // popup is never caught.
  var lastScroll = 0;
  var acc = 0;
  window.addEventListener(
    "scroll",
    function () {
      lastScroll = Date.now();
    },
    { passive: true },
  );
  popup.addEventListener(
    "wheel",
    function (e) {
      var sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!sideways) {
        var engaged = popup.contains(document.activeElement) || at !== null || e.shiftKey;
        if (!engaged || Date.now() - lastScroll < 300) return;
      }
      e.preventDefault();
      var raw = sideways ? e.deltaX : e.deltaY;
      acc += e.deltaMode === 1 ? raw * 40 : raw;
      if (Math.abs(acc) >= 60) {
        step(Math.sign(acc), 60);
        acc = 0;
      }
    },
    { passive: false },
  );

  function schedule() {
    tick(false);
    setTimeout(schedule, MIN - (Date.now() % MIN) + 20);
  }
  schedule();
  $("demo-fallback").hidden = true;
  $("demo-live").hidden = false;
})();
