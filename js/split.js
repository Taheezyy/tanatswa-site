/* Payday Split (split.html). Everything runs on the visitor's device: nothing is sent anywhere.
   To change the split, the jar names or the starting splits, edit JARS and PRESETS. */
(function () {
  "use strict";
  var JARS = [
    { id: "needs", name: "Needs", color: "#f2c27e", what: "Rent, food, bills", guide: "Rent, bills, groceries, transport, phone, school fees and the minimum on any debt." },
    { id: "give", name: "Give", color: "#f2a0b5", what: "Family, charity", guide: "Money home, charity, or helping a friend out. If you support family every month, raise this one." },
    { id: "fun", name: "Fun", color: "#ff7a3d", what: "Spend it, no guilt", guide: "Brunch, trips, clothes, games. When the jar is empty, wait for payday." },
    { id: "save", name: "Save", color: "#7fd6bd", what: "Money you'll spend later", guide: "Money you'll spend later. First, enough to cover three months of needs. After that, flights, deposits and big buys." },
    { id: "grow", name: "Grow", color: "#94adff", what: "Money you leave alone", guide: "Money you leave alone to build up, like long-term investing. A course that helps you earn more counts too." }
  ];
  var PRESETS = [
    { name: "The payday split", pct: [55, 5, 10, 15, 15] },
    { name: "50/30/20", pct: [50, 0, 30, 10, 10] },
    { name: "Tight month", pct: [75, 0, 5, 15, 5] }
  ];
  var KEY = "payday-split-v1", COINS = 20;
  var $ = function (id) { return document.getElementById(id); };
  var state = { pay: 5000, cur: "AED", pct: PRESETS[0].pct.slice(), moved: [], must: 0 };

  try {
    var old = JSON.parse(localStorage.getItem(KEY));
    if (old && Array.isArray(old.pct) && old.pct.length === 5 && old.pct.every(function (n) { return n >= 0 && n <= 100; })) {
      state = { pay: +old.pay || 0, cur: String(old.cur || "AED"), pct: old.pct.map(Number), moved: Array.isArray(old.moved) ? old.moved : [], must: +old.must || 0 };
    }
  } catch (e) { /* private browsing: start fresh */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* not saved, still works */ } }

  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  function money(n) { return n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function parse(text) {
    var n = parseFloat(String(text).replace(/[^0-9.]/g, ""));
    return isFinite(n) ? Math.min(Math.round(n * 100) / 100, 999999999) : 0;
  }
  // Whole amounts, and the biggest jar takes the rounding so they always add up to the pay.
  function amounts() {
    var a = state.pct.map(function (p) { return Math.round(state.pay * p / 100); });
    if (sum(state.pct) === 100) {
      var big = state.pct.indexOf(Math.max.apply(null, state.pct));
      a[big] = Math.round((a[big] + state.pay - sum(a)) * 100) / 100;
    }
    return a;
  }
  // Share `total` whole percents in proportion to `parts`.
  function share(total, parts) {
    var s = sum(parts), raw = parts.map(function (p) { return s ? total * p / s : total / parts.length; });
    var out = raw.map(Math.floor), left = total - sum(out);
    raw.map(function (r, i) { return [r - out[i], i]; }).sort(function (a, b) { return b[0] - a[0]; })
      .slice(0, left).forEach(function (x) { out[x[1]]++; });
    return out;
  }

  // ---- Build the jars, rows and guide once ----
  function coin(k) {
    var y = 157 - k * 7.3;
    return '<g class="jar__coin is-out" style="transition-delay:' + [k * 45, k * 45, k * 45 + 500].join("ms,") + 'ms"><path d="M14 ' + y + 'v6a26 7 0 0 0 52 0v-6z" fill="currentColor" stroke="#0c0c11" stroke-width="1.2"/>' +
      '<ellipse cx="40" cy="' + y + '" rx="26" ry="7" fill="currentColor" stroke="#0c0c11" stroke-width="1.2"/><ellipse cx="40" cy="' + y + '" rx="17" ry="4" fill="none" stroke="#0c0c11" stroke-opacity=".35" stroke-width="1.4"/></g>';
  }
  JARS.forEach(function (j, i) {
    var fig = document.createElement("div"), coins = "";
    for (var k = 0; k < COINS; k++) coins += coin(k);
    fig.className = "jar";
    fig.style.setProperty("--jar", j.color);
    fig.innerHTML = '<svg viewBox="0 0 80 176"><path d="M18 8h44v8c9 4 12 9 12 18v122c0 10-6 16-16 16H22c-10 0-16-6-16-16V34c0-9 3-14 12-18z" fill="#fff" fill-opacity=".05"/>' + coins +
      '<path d="M18 8h44v8c9 4 12 9 12 18v122c0 10-6 16-16 16H22c-10 0-16-6-16-16V34c0-9 3-14 12-18z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.8"/>' +
      '<path d="M13 36v96" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><rect x="15" y="3" width="50" height="8" rx="4" fill="currentColor"/></svg><span class="jar__name">' + j.name + '</span><span class="jar__amount"></span><span class="jar__coins"></span>';
    $("jars").appendChild(fig);

    var li = document.createElement("li");
    li.className = "row";
    li.style.setProperty("--jar", j.color);
    li.innerHTML = '<label class="row__tick"><input type="checkbox" aria-label="' + j.name + ' money moved"><span></span></label>' +
      '<span class="row__name">' + j.name + '</span><span class="row__amount"></span><span class="row__what"></span>' +
      '<div class="step"><button type="button" data-d="-1" aria-label="Less to ' + j.name + '">−</button>' +
      '<label><input type="text" inputmode="numeric" maxlength="3" aria-label="' + j.name + ' percent">%</label>' +
      '<button type="button" data-d="1" aria-label="More to ' + j.name + '">+</button></div>';
    li.querySelector("[type=checkbox]").addEventListener("change", function (e) { state.moved[i] = e.target.checked; draw(); });
    li.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {           // to the next multiple of 5: one coin at a time
        var p = state.pct[i], up = b.dataset.d === "1";
        setPct(i, up ? Math.floor(p / 5) * 5 + 5 : Math.ceil(p / 5) * 5 - 5);
      });
    });
    li.querySelector(".step input").addEventListener("input", function (e) { setPct(i, Math.round(parse(e.target.value))); });
    li.querySelector(".step input").addEventListener("blur", draw);
    $("rows").appendChild(li);

    var d = document.createElement("div");
    d.style.setProperty("--jar", j.color);
    d.innerHTML = "<dt>" + j.name + "</dt><dd>" + j.guide + "</dd>";
    $("guide").appendChild(d);
  });
  PRESETS.forEach(function (p) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = p.name;
    b.addEventListener("click", function () { state.pct = p.pct.slice(); draw(); });
    $("presets").appendChild(b);
  });
  function setPct(i, n) { state.pct[i] = Math.max(0, Math.min(100, n)); draw(); }

  // ---- Show the current split ----
  function draw() {
    var a = amounts(), total = sum(state.pct), left = 100 - total;
    // Coins on screen always add up to 20 when the split adds up to 100%.
    var coinsIn = share(Math.min(COINS, Math.round(total / 5)), state.pct);
    var whole = state.pct.every(function (p) { return p % 5 === 0; });
    JARS.forEach(function (j, i) {
      var coins = total ? coinsIn[i] : 0;
      $("jars").children[i].querySelector(".jar__amount").textContent = Math.max.apply(null, a) < 100000 ? money(Math.round(a[i]))
        : a[i].toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 });   // 185.2K: long numbers would collide
      $("jars").children[i].querySelectorAll(".jar__coin").forEach(function (c, k) { c.classList.toggle("is-out", k >= coins); });
      $("jars").children[i].querySelector(".jar__coins").textContent = !whole ? state.pct[i] + "%" : state.pct[i] / 5 + (state.pct[i] === 5 ? " coin" : " coins");
      var row = $("rows").children[i], box = row.querySelector(".step input");
      row.classList.toggle("is-moved", !!state.moved[i]);
      row.querySelector("[type=checkbox]").checked = !!state.moved[i];
      row.querySelector(".row__amount").textContent = state.cur + " " + money(a[i]);
      row.querySelector(".row__what").textContent = state.moved[i] ? "Moved" : j.what;
      if (document.activeElement !== box) box.value = state.pct[i];
    });
    Array.prototype.forEach.call($("presets").children, function (b, i) {
      b.setAttribute("aria-pressed", String(PRESETS[i].pct.join() === state.pct.join()));
    });
    var done = state.moved.filter(Boolean).length;
    $("total").classList.toggle("is-off", left !== 0);
    $("total").textContent = left > 0 ? left + "% (" + state.cur + " " + money(Math.round(state.pay * left / 100)) + ") has no jar yet"
      : left < 0 ? "That is " + -left + "% more than your pay"
      : done === 5 ? "All five moved. Payday done."
      : "Every coin has a jar. Tick each one off as you move it." +
        (state.pay % 1 ? " The odd " + (state.pay % 1).toFixed(2) + " stays in " + JARS[state.pct.indexOf(Math.max.apply(null, state.pct))].name + "." : "");
    $("copy").disabled = left !== 0;
    $("next").hidden = !done;
    drawFit();
    save();
  }
  function mustPct() { return Math.ceil(state.must / state.pay * 100 - 1e-9); }
  function drawFit() {
    var out = $("fit"), btn = $("fit-btn"), text = "";
    btn.hidden = true;
    if (state.must && state.pay) {
      var p = mustPct(), needs = state.pct[0];
      if (p > 100) text = "Your must-pays are " + state.cur + " " + money(Math.round((state.must - state.pay) * 100) / 100) + " more than your pay. A split can't fix that, so start with the biggest one: usually rent or debt.";
      else if (p > needs) {
        text = "Your must-pays take " + p + "% of your pay, and the Needs jar has " + needs + "%. Bend the split to take the extra from the other four jars.";
        btn.hidden = false;
      } else text = "That fits. Must-pays take " + p + "% of your pay and the Needs jar has " + needs + "%.";
    }
    if (out.textContent !== text) out.textContent = text;
  }

  // ---- Inputs ----
  var pay = $("pay"), must = $("must");
  $("currency").value = state.cur;
  if (!$("currency").value) { state.cur = $("currency").value = "AED"; }
  $("currency").addEventListener("change", function (e) { state.cur = e.target.value; draw(); });
  pay.value = state.pay ? money(state.pay) : "";
  must.value = state.must ? money(state.must) : "";
  pay.addEventListener("focus", function () { setTimeout(function () { pay.select(); }, 0); });
  pay.addEventListener("input", function () { state.pay = parse(pay.value); draw(); });
  must.addEventListener("input", function () { state.must = parse(must.value); draw(); });
  [pay, must].forEach(function (f) {
    f.addEventListener("blur", function () { var n = parse(f.value); f.value = n ? money(n) : ""; });
    f.addEventListener("keydown", function (e) { if (e.key === "Enter") f.blur(); });
  });
  $("fit-btn").addEventListener("click", function () {
    var p = mustPct();
    state.pct = [p].concat(share(100 - p, state.pct.slice(1)));
    draw();
    $("rows").scrollIntoView({ block: "center" });
  });
  $("next").addEventListener("click", function () { state.moved = []; draw(); });
  $("copy").addEventListener("click", function () {
    var a = amounts();
    var text = "My payday split (" + state.cur + " " + money(state.pay) + ")\n" +
      JARS.map(function (j, i) { return j.name + " " + state.pct[i] + "%: " + state.cur + " " + money(a[i]); }).join("\n");
    var ok = function () { $("copied").textContent = "Copied. Paste it into your notes."; };
    var no = function () { $("copied").textContent = "Your browser blocked copying. A screenshot works too."; };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, no); else no();
  });
  // Wait for one painted frame, so the first coins are seen dropping in.
  requestAnimationFrame(function () { requestAnimationFrame(draw); });
})();
