/* 유해화학물질 확인: CAS 번호나 물질 이름을 지정 목록과 대조합니다. */
(function () {
  var D = window.ENV_HAZ; if (!D) return;
  var pane = document.getElementById("pane-c"); if (!pane) return;
  var today = new Date().toISOString().slice(0, 10);
  var cur = D.lists[0], next = null;
  D.lists.forEach(function (l) { if (l.from <= today) cur = l; else next = next || l; });
  var KIND = ["인체급성유해성물질", "인체만성유해성물질", "생태유해성물질"];
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function norm(t) { return String(t || "").replace(/\s+/g, "").toLowerCase(); }
  function rowsFor(list, c) { return list.rows.filter(function (r) { return r[3].indexOf(c) >= 0; }); }
  function banFor(c) { return D.ban.items.filter(function (b) { return b.cas.indexOf(c) >= 0; }); }
  // 함량(%)을 주면 기준 이상인 분류만, 안 주면 기준이 적힌 분류 전부
  function hit(r, pct) {
    return KIND.map(function (k, i) {
      var t = r[4 + i]; if (!t) return null;
      var n = parseFloat(t);
      if (pct !== null && !isNaN(n) && pct < n) return { k: k, t: t, over: false };
      return { k: k, t: t, over: true };
    }).filter(Boolean);
  }
  function judge(out, c, pct) {
    var rows = rowsFor(cur, c), bans = banFor(c), yes = false;
    var box = el("div");
    bans.forEach(function (b) {
      var n = parseFloat(b.pct), over = pct === null || isNaN(n) || (b.pct.indexOf("초과") >= 0 ? pct > n : pct >= n);
      if (over) yes = true;
      box.appendChild(el("p", (over ? "● " : "○ ") + b.kind + "물질 " + b.id + " " + b.name.replace(/^\d+\.\s*/, "") + (b.pct ? " (함량 " + b.pct + ")" : "") +
        (b.kind === "제한" ? " — 정해진 용도에서만 제한됩니다. 고시의 제한내용을 확인하세요" : " — 모든 용도 금지")));
    });
    rows.forEach(function (r) {
      var h = hit(r, pct);
      h.forEach(function (x) {
        if (x.over) yes = true;
        box.appendChild(el("p", (x.over ? "● " : "○ ") + x.k + " (혼합물 함량 " + x.t + "% 이상) · " + r[1] + " · 고유번호 " + r[0] + (x.over ? "" : " — 넣은 함량은 기준 미만")));
      });
      if (!h.length) box.appendChild(el("p", "△ 목록에 있으나 함량 기준을 읽지 못했습니다: " + r[1] + " (고유번호 " + r[0] + ")"));
    });
    var title;
    if (yes) title = "유해화학물질에 해당합니다 (CAS " + c + (pct !== null ? ", 함량 " + pct + "%" : ", 순물질이거나 기준 함량 이상일 때") + ")";
    else if (rows.length || bans.length) title = "넣은 함량으로는 지정 기준에 들지 않습니다 (CAS " + c + ")";
    else title = "지정 목록에서 CAS " + c + " 를 찾지 못했습니다";
    out.appendChild(el("h4", title));
    out.appendChild(box);
    if (!rows.length && !bans.length)
      out.appendChild(el("p", "‘○○ 및 그 염류’처럼 묶음으로 지정된 물질은 CAS 번호로 찾아지지 않을 수 있습니다. 물질 이름으로도 검색해 보세요."));
    if (next) {
      var a = rows.map(function (r) { return r.slice(4).join("/"); }).join(), b2 = rowsFor(next, c).map(function (r) { return r.slice(4).join("/"); }).join();
      if (a !== b2) out.appendChild(el("p", "주의: " + next.from + " 시행 개정 목록에서는 이 물질의 지정 내용이 달라집니다(" + (b2 ? "함량 기준 " + b2 : "목록에 없음") + ")."));
    }
  }
  var d = el("details", "", "flow"); d.id = "hazBox";
  d.appendChild(el("summary", "이 물질이 유해화학물질인가요? (CAS 번호로 확인)"));
  var q = el("input"); q.type = "text"; q.placeholder = "CAS 번호(예: 7647-01-0) 또는 물질 이름"; q.style.width = "100%"; q.setAttribute("aria-label", "CAS 번호 또는 물질 이름");
  var p = el("input"); p.type = "number"; p.min = "0"; p.max = "100"; p.step = "any"; p.placeholder = "함량 %(혼합물이면)"; p.setAttribute("aria-label", "함량 퍼센트");
  var b = el("button", "확인"); b.type = "button";
  var out = el("div"); out.setAttribute("aria-live", "polite");
  function run() {
    out.textContent = "";
    var s = q.value.trim(), pct = p.value === "" ? null : parseFloat(p.value);
    if (!s) return;
    if (/^\d{2,7}-\d\d-\d$/.test(s)) judge(out, s, pct);
    else {
      var n = norm(s);
      if (n.length < 2) { out.appendChild(el("p", "두 글자 이상 넣어 주세요.")); return; }
      var found = cur.rows.filter(function (r) { return norm(r[1]).indexOf(n) >= 0 || norm(r[2]).indexOf(n) >= 0; })
        .map(function (r) { return { name: r[1] || r[2], cas: r[3] }; });
      D.ban.items.forEach(function (x) { if (norm(x.name).indexOf(n) >= 0) found.push({ name: x.name, cas: x.cas }); });
      out.appendChild(el("p", found.length ? "이름이 비슷한 지정 물질 " + found.length + "건. CAS 번호를 눌러 확인하세요." : "이 이름의 지정 물질을 찾지 못했습니다. 상품명 대신 MSDS 3항의 CAS 번호로 확인하세요."));
      found.slice(0, 20).forEach(function (f) {
        var row = el("p", f.name + " ");
        f.cas.slice(0, 6).forEach(function (c) {
          var btn = el("button", c); btn.type = "button";
          btn.addEventListener("click", function () { q.value = c; run(); });
          row.appendChild(btn);
        });
        out.appendChild(row);
      });
    }
    out.appendChild(el("p", "확인한 자료: " + cur.src + "(" + cur.from + " 시행), " + D.ban.src + "(" + D.ban.from + " 시행). 자료를 만든 날 " + D.made + ". 사고대비물질·허가물질과 사업장 면제 여부는 이 검색에 들어 있지 않습니다.", "lawnote"));
  }
  b.addEventListener("click", run);
  [q, p].forEach(function (i) { i.addEventListener("keydown", function (e) { if (e.key === "Enter") run(); }); });
  [q, p, b, out].forEach(function (x) { d.appendChild(x); });
  var flow = pane.querySelector("details.flow");
  pane.insertBefore(d, flow ? flow.nextSibling : pane.firstChild);
  // 유해화학물질을 묻는 질문에 확인 방법을 덧붙입니다
  (window.ENV_SCEN || []).forEach(function (sc) {
    (sc.questions || []).forEach(function (x) {
      if ((x.opts || []).some(function (o) { return o[0] === "hazchem"; }))
        x.help = (x.help ? x.help + " " : "") + "유해화학물질인지 모르면 위의 ‘이 물질이 유해화학물질인가요?’에 CAS 번호를 넣으면 도구가 판정합니다.";
    });
  });
})();
