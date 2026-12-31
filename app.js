(function () {
  "use strict";

  var DATA = window.ARCHIVE;
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return Math.round(n).toLocaleString("en-US"); };
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canObserve = "IntersectionObserver" in window;

  /* el("p", { class: "x" }, "text", childNode...) */
  function el(tag, attrs) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    for (var i = 2; i < arguments.length; i++) node.append(arguments[i]);
    return node;
  }

  function once(node, options, fn) {
    if (!canObserve) { fn(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, options);
    io.observe(node);
  }

  function animate(ms, step) {
    if (calm) { step(1); return; }
    var start = null;
    requestAnimationFrame(function tick(now) {
      if (start === null) start = now;
      var p = Math.min(1, (now - start) / ms);
      step(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(tick);
    });
  }

  /* ---------- Hero: one dot per entry ---------- */
  function initField() {
    var plot = $("field-plot"), canvas = $("field-canvas"), me = $("field-me"), paid = $("field-paid");
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var N = DATA.hero.field, PAID = DATA.hero.paid, RANK = DATA.hero.rank;
    var css = getComputedStyle(document.documentElement);
    var color = function (name) { return css.getPropertyValue(name).trim(); };
    var ink = { dim: color("--line-strong"), paid: color("--text"), me: color("--amber") };
    var TOP = 3; /* just enough that the enlarged #79 dot meets its marker line unclipped */
    var width = 0, pitch = 0, cols = 0;

    function layout() {
      width = plot.clientWidth;
      if (!width) return;
      /* never fewer than 80 columns, so ranks 1-79 always share the top row */
      pitch = Math.min(width < 500 ? 4 : width < 900 ? 5 : 7, width / 80);
      cols = Math.floor(width / pitch + 1e-6);
      var height = TOP + Math.ceil(N / cols) * pitch;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.height = height + "px";
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      paid.style.width = PAID * pitch + "px";
      var x = (RANK - 0.5) * pitch, flip = x > width / 2;
      me.classList.toggle("flip", flip);
      me.style.left = flip ? "auto" : x + "px";
      me.style.right = flip ? width - x + "px" : "auto";
      draw();
    }

    /* always the whole field: a partly drawn one leaves a gap under the labels */
    function draw() {
      var size = Math.max(1.4, pitch * 0.42);
      ctx.clearRect(0, 0, width, canvas.height);
      for (var i = 0; i < N; i++) {
        if (i === RANK - 1) continue;
        var s = i < PAID ? size * 1.4 : size;
        ctx.fillStyle = i < PAID ? ink.paid : ink.dim;
        ctx.fillRect((i % cols + 0.5) * pitch - s / 2, TOP + (Math.floor(i / cols) + 0.5) * pitch - s / 2, s, s);
      }
      ctx.fillStyle = ink.me;
      ctx.beginPath();
      ctx.arc((RANK - 0.5) * pitch, TOP + pitch / 2, Math.max(5, pitch * 0.85), 0, Math.PI * 2);
      ctx.fill();
    }

    layout();
    if ("ResizeObserver" in window) {
      new ResizeObserver(function () { if (plot.clientWidth !== width) layout(); }).observe(plot);
    } else {
      window.addEventListener("resize", layout);
    }
  }

  /* ---------- Counters ---------- */
  function initCounters() {
    if (calm || !canObserve) return;
    var done = false;
    /* the text written in the HTML is the exact final value; the animation only leads up to it */
    var counters = Array.from(document.querySelectorAll("[data-count]"), function (node) {
      return { node: node, end: node.textContent, count: Number(node.dataset.count) };
    });
    function show(p) {
      if (done) return;
      done = p >= 1;
      counters.forEach(function (c) {
        c.node.textContent = done ? c.end
          : (c.node.dataset.prefix || "") + fmt(c.count * p) + (c.node.dataset.suffix || "");
      });
    }
    show(0);
    once($("stats"), { threshold: 0.2 }, function () {
      animate(1200, show);
      /* animation frames can stall (background tab, slow device), so settle on a timer too */
      setTimeout(function () { show(1); }, 1400);
    });
  }

  /* ---------- Timeline ---------- */
  function buildEntry(item) {
    var facts = el("dl", { class: "facts" });
    item.facts.forEach(function (f) {
      facts.append(el("div", {}, el("dt", {}, f[0]), el("dd", {}, f[1])));
    });
    var detail = el("div", { class: "detail" });
    item.body.forEach(function (text) { detail.append(el("p", {}, text)); });
    detail.append(facts);

    return el("li", { "data-cat": item.cat },
      el("details", { class: "entry" },
        el("summary", {},
          el("span", { class: "date" }, item.date),
          el("span", { class: "words" },
            el("span", { class: "title" }, item.title),
            el("span", { class: "line" }, item.line)),
          el("span", { class: "cat" }, item.cat),
          el("span", { class: "plus", "aria-hidden": "true" })),
        detail));
  }

  function initTimeline() {
    var list = $("timeline-list"), filters = $("filters"), total = 0, counts = {};

    DATA.timeline.forEach(function (group) {
      var ol = el("ol");
      group.items.forEach(function (item) {
        total++;
        counts[item.cat] = (counts[item.cat] || 0) + 1;
        ol.append(buildEntry(item));
      });
      var section = el("div", { class: "period" }, el("h3", {}, group.period));
      if (group.note) section.append(el("p", {}, group.note));
      section.append(ol);
      list.append(section);
    });

    function apply(cat) {
      var shown = 0;
      list.querySelectorAll(".period").forEach(function (section) {
        var any = false;
        section.querySelectorAll("li[data-cat]").forEach(function (li) {
          li.hidden = cat !== "All" && li.dataset.cat !== cat;
          if (!li.hidden) { any = true; shown++; }
        });
        section.hidden = !any;
      });
      filters.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.filter === cat));
      });
      $("filter-status").textContent = "Showing " + shown + " of " + total + " entries";
    }

    ["All"].concat(DATA.categories).forEach(function (cat) {
      var b = el("button", { type: "button", "data-filter": cat, "aria-pressed": String(cat === "All") },
        cat, el("span", { class: "n" }, String(cat === "All" ? total : counts[cat] || 0)));
      b.addEventListener("click", function () { apply(cat); });
      filters.append(b);
    });
  }

  /* ---------- Scoreboard ---------- */
  var AXIS_MAX = 25000;
  var SCALES = {
    log: {
      pos: function (v) { return Math.log10(v) / Math.log10(AXIS_MAX) * 100; },
      ticks: [[1, "1"], [10, "10"], [100, "100"], [1000, "1k"], [10000, "10k"]],
      note: "On a log scale each step is ten times the last, so 79th and 14,912th both stay readable. It also flatters the bad finishes. Try linear."
    },
    linear: {
      pos: function (v) { return v / AXIS_MAX * 100; },
      ticks: [[0, "0"], [5000, "5k"], [10000, "10k"], [15000, "15k"], [20000, "20k"]],
      note: "Same numbers, true distances. The best finish nearly vanishes, which on this chart is a compliment."
    }
  };

  function initScoreboard() {
    var rows = DATA.scoreboard.map(function (g) {
      var live = g.status === "live";
      var field = el("div", { class: "bar-field" });
      var rank = el("div", { class: "bar-rank" + (live ? " is-live" : "") });
      var share = "Top " + (g.rank / g.field * 100).toFixed(1) + "% of the field. ";
      $("score").append(el("li", {},
        el("div", { class: "score-text" },
          el("span", { class: "score-name" }, g.name, " ", el("span", { class: "score-kind" }, g.kind)),
          el("span", { class: "score-num" }, "#" + fmt(g.rank) + " of " + fmt(g.field)),
          el("span", { class: "score-meta" }, share + (live
            ? "Blind round 1 only, prize undecided. Closes 5 Jan 2027."
            : "Prize: " + g.prize + "."))),
        el("div", { class: "track", "aria-hidden": "true" }, field, rank)));
      return { data: g, field: field, rank: rank };
    });
    var buttons = document.querySelectorAll("[data-scale]");

    function setScale(name) {
      var s = SCALES[name];
      rows.forEach(function (r) {
        r.field.style.width = s.pos(r.data.field) + "%";
        r.rank.style.width = s.pos(r.data.rank) + "%";
      });
      $("axis").replaceChildren.apply($("axis"), s.ticks.map(function (t) {
        var tick = el("span", {}, t[1]);
        tick.style.left = s.pos(t[0]) + "%";
        return tick;
      }));
      $("scale-note").textContent = s.note;
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.scale === name)); });
    }
    buttons.forEach(function (b) { b.addEventListener("click", function () { setScale(b.dataset.scale); }); });
    setScale("log");
  }

  /* ---------- Solana: three read-only JSON-RPC calls ---------- */
  function rpc(method, params) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, DATA.solana.timeoutMs);
    return fetch(DATA.solana.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: method, method: method, params: params || [] }),
      signal: ctrl.signal
    }).then(function (res) {
      if (!res.ok) throw Object.assign(new Error("HTTP " + res.status), { status: res.status });
      return res.json();
    }).then(function (json) {
      if (json.error || json.result == null) throw new Error((json.error && json.error.message) || "Empty response");
      return json.result;
    }).finally(function () { clearTimeout(timer); });
  }

  function explain(err) {
    if (err.name === "AbortError") return "The public endpoint took too long to answer.";
    if (err.status === 429) return "The public endpoint is rate-limiting this connection. Give it a minute.";
    if (err.status === 403) return "The public endpoint refused this request (HTTP 403).";
    if (err.status) return "The public endpoint answered with an error (HTTP " + err.status + ").";
    if (err instanceof TypeError) {
      return location.protocol === "file:"
        ? "The browser could not reach Solana. That is common when this page is opened from disk; the hosted version may work."
        : "The browser could not reach Solana. The endpoint may be down or blocking this site.";
    }
    return "Solana replied with something unexpected.";
  }

  function summarize(samples) {
    var sum = function (key) { return samples.reduce(function (t, s) { return t + (s[key] || 0); }, 0); };
    var secs = sum("samplePeriodSecs"), slots = sum("numSlots");
    if (!secs) throw new Error("No samples");
    return {
      tps: sum("numTransactions") / secs,
      userTps: samples.every(function (s) { return s.numNonVoteTransactions != null; }) ? sum("numNonVoteTransactions") / secs : null,
      minutes: secs / 60,
      slotSecs: slots ? secs / slots : null
    };
  }

  function initSolana() {
    var busy = false, hadData = false, button = $("sol-refresh"), status = $("sol-status"), chain = $("chain");

    function read() {
      if (busy) return;
      busy = true;
      chain.setAttribute("aria-busy", "true");
      button.setAttribute("aria-disabled", "true");
      status.className = "";
      status.textContent = "Reading from Solana devnet…";

      Promise.allSettled([
        rpc("getSlot"),
        rpc("getRecentPerformanceSamples", [DATA.solana.samples]).then(summarize),
        rpc("getEpochInfo")
      ]).then(function (r) {
        var slot = r[0].value, perf = r[1].value, epoch = r[2].value;
        var failed = r.filter(function (x) { return x.status === "rejected"; });

        if (slot != null) {
          $("sol-slot").textContent = fmt(slot);
          $("sol-slot-sub").textContent = "Finalized when this was read";
        }
        if (perf) {
          $("sol-tps").textContent = "≈ " + fmt(perf.tps);
          $("sol-tps-sub").textContent = "Average over " + fmt(perf.minutes) + " min, validator votes included" +
            (perf.userTps != null ? ". Without votes: " + fmt(perf.userTps) : "");
        }
        if (epoch) {
          var pct = epoch.slotIndex / epoch.slotsInEpoch * 100;
          var hours = perf && perf.slotSecs ? (epoch.slotsInEpoch - epoch.slotIndex) * perf.slotSecs / 3600 : null;
          $("sol-epoch").textContent = fmt(epoch.epoch);
          $("sol-progress").firstElementChild.style.width = pct + "%";
          $("sol-progress").setAttribute("aria-valuenow", pct.toFixed(1));
          $("sol-epoch-sub").textContent = pct.toFixed(1) + "% done" +
            (hours == null ? "" : hours < 1 ? ", under an hour left" : ", about " + fmt(hours) + " h left");
        }

        if (!failed.length) {
          status.textContent = "Read at " + new Date().toLocaleTimeString() + ".";
        } else {
          status.className = "is-error";
          status.textContent = explain(failed[0].reason) +
            (failed.length < 3 ? " Some readings are missing or out of date." :
              hadData ? " Showing the previous reading." : " Nothing else on this page depends on it.");
          if (!hadData) {
            if (slot == null) $("sol-slot-sub").textContent = "Unavailable";
            if (!perf) $("sol-tps-sub").textContent = "Unavailable";
            if (!epoch) $("sol-epoch-sub").textContent = "Unavailable";
          }
        }
        hadData = hadData || failed.length < 3;
        button.textContent = failed.length ? "Try again" : "Read again";
      }).finally(function () {
        busy = false;
        chain.setAttribute("aria-busy", "false");
        button.removeAttribute("aria-disabled");
      });
    }

    button.addEventListener("click", read);
    once($("solana"), { rootMargin: "300px" }, read);
  }

  /* ---------- Gemini capsule ---------- */
  function initCapsule() {
    var all = $("flip-all");

    function face(cls, text, by) {
      return el("span", { class: "face " + cls }, el("span", { class: "face-text" }, text), el("span", { class: "face-by" }, by));
    }

    var cards = DATA.capsule.map(function (c) {
      var front = face("front", c.ledger, "Hasan's ledger");
      var back = face("back", c.gemini, "Gemini's version");
      var button = el("button", { type: "button", class: "card" }, el("span", { class: "card-in" }, front, back));
      function set(on) {
        button.setAttribute("aria-pressed", String(on));
        front.setAttribute("aria-hidden", String(on));
        back.setAttribute("aria-hidden", String(!on));
      }
      set(false);
      button.addEventListener("click", function () { set(!isOn(button)); sync(); });
      $("cards").append(el("li", {}, button));
      return { button: button, set: set };
    });

    function isOn(b) { return b.getAttribute("aria-pressed") === "true"; }
    function sync() { all.setAttribute("aria-pressed", String(cards.every(function (c) { return isOn(c.button); }))); }

    all.addEventListener("click", function () {
      var on = !isOn(all);
      cards.forEach(function (c) { c.set(on); });
      sync();
    });
  }

  /* ---------- Scroll reveal: only for things still below the fold ---------- */
  function initReveal() {
    if (calm || !canObserve) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".head, .period, .score > li, .chain, .cards > li, .rule").forEach(function (node) {
      if (node.getBoundingClientRect().top > window.innerHeight) {
        node.classList.add("will-reveal");
        io.observe(node);
      }
    });
  }

  /* One broken section should not take the others down with it. */
  [initField, initCounters, initTimeline, initScoreboard, initSolana, initCapsule, initReveal].forEach(function (init) {
    try { init(); } catch (err) { console.error(init.name, err); }
  });
})();
