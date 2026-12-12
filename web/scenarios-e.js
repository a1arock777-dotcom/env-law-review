/* 여러 변경 유형에 함께 필요한 단계를 덧붙입니다(실제 변경검토 의견과 대조해 빠진 곳). */
(function () {
  var CHM = "화학물질관리법", AIR = "대기환경보전법", AIRD = AIR + " 시행령", IEP = "환경오염시설의 통합관리에 관한 법률";
  function find(id) { return window.ENV_SCEN.filter(function (s) { return s.id === id; })[0]; }
  // 같은 단계(phase)의 마지막 뒤에 넣습니다
  function add(id, step) {
    var s = find(id), order = ["prep", "permit", "build", "start", "after"], at = 0;
    s.steps.forEach(function (t, i) { if (order.indexOf(t.phase) <= order.indexOf(step.phase)) at = i + 1; });
    s.steps.splice(at, 0, step);
  }
  function copy(o, extra) { var r = {}, k; for (k in o) r[k] = o[k]; for (k in extra) r[k] = extra[k]; return r; }
  function noChem(p) {
    if (p.c_has === "n") return ["na", "유해화학물질을 취급하지 않는다고 답했습니다"];
    return null;
  }
  // 고른 대상(multi 질문)에 유해화학물질이 없으면 해당 없음
  function notHaz(p, h, q) {
    if (q && !h.u(q) && !h.has(q, "hazchem")) return ["na", "유해화학물질 취급시설이 아닙니다"];
    return noChem(p);
  }

  var contract = find("equipment").steps.filter(function (t) { return t.id === "equip-19"; })[0];
  [["tank", "tank-31", "x_what"], ["facility", "facility-20", null], ["relocate", "reloc-15", "x_rl_what"], ["closure", "cl-16", null]].forEach(function (a) {
    add(a[0], copy(contract, { id: a[1], when: function (p, h) {
      var g = notHaz(p, h, a[2]); if (g) return g;
      if (p.c_out === "n") return ["na", "유해화학물질 취급 작업을 외부에 도급하지 않는다고 답했습니다"];
      return ["event", "설치·이설·철거 작업을 외부 업체에 맡기면서 유해화학물질 취급이 들어가면 도급신고 대상인지 확인합니다"];
    } }));
  });

  add("relocate", { id: "reloc-16", phase: "build", field: "화학물질", title: "이설 작업에 유해화학물질관리자 입회",
    when: function (p, h) { return notHaz(p, h, "x_rl_what") || ["event", "유해화학물질 취급시설을 옮기는 작업이면 해당합니다"]; },
    todo: "취급시설을 정비·보수·변경하는 작업은 유해화학물질관리자가 입회한 가운데 합니다. 설비 안의 물질을 완전히 비웠고 기체 물질의 화재·폭발 위험이 없으면 입회하지 않아도 됩니다. 작업 현장 가까이에 작업 내용을 적은 표지를 붙입니다.",
    due: "작업하는 동안", where: "작업 현장", docs: ["작업 표지", "입회 기록"],
    basis: "화학물질관리법 시행규칙 별표 5 제3호가목, 「유해화학물질 제조·사용·저장시설 설치 및 관리에 관한 고시」 제17조",
    links: [{ law: CHM + " 시행규칙", jo: "별표 5" }], penalty: "", check: "시행규칙 별표 5와 고시 제17조 원문 확인. 벌칙 조문은 읽지 않음" });

  add("relocate", { id: "reloc-17", phase: "permit", field: "대기", title: "비산배출시설 변경신고(HAPs 대상 설비를 옮길 때)",
    when: function (p, h) {
      if (h.n("a_fug")) return ["na", "비산배출시설 신고 대상 업종이 아닙니다"];
      return ["event", "비산배출 저감 대상 업종에서 대상 물질을 다루는 설비를 옮기면, 관리계획이나 신고한 시설 규모가 달라지는지 확인합니다"];
    },
    todo: "신고한 비산배출시설의 규모를 10% 이상 바꾸거나 비산배출시설 관리계획을 바꾸려면 변경 전에 변경신고합니다. 위치를 옮기면 누출 점검 대상(펌프·밸브·플랜지)의 위치와 개수가 달라지는지 확인합니다.",
    due: "변경 전", where: "유역환경청장·지방환경청장 또는 수도권대기환경청장(통합허가 사업장은 통합환경허가시스템)",
    docs: ["변경신고서", "변경 내용을 증명하는 서류"],
    basis: "대기환경보전법 제38조의2제2항, 시행규칙 제51조의2",
    links: [{ law: AIR, jo: "제38조의2" }, { law: AIR + " 시행규칙", jo: "제51조의2" }],
    penalty: "변경신고를 하지 않으면 200만원 이하 과태료(대기환경보전법 제94조제3항제5호).",
    check: "시행규칙 제51조의2 원문 확인" });

  add("closure", { id: "cl-17", phase: "permit", field: "화학물질", title: "일부 시설 철거이면 영업 변경 사유와 계획서 변경내역 확인",
    when: function (p) { return noChem(p) || ["event", "사업장은 계속 운영하면서 취급시설 일부를 없애는 경우 확인합니다"]; },
    todo: "시행규칙 제29조제1항의 변경허가·변경신고 사유는 용량·보유량 증가, 물질 추가, 취급시설 신설·증설·위치 변경 등이며 시설 철거는 적혀 있지 않습니다. 다만 철거하면서 남는 설비의 위치를 옮기거나 물질이 바뀌면 사유가 될 수 있습니다. 화학사고예방관리계획서 변경내역 관리대장에 철거 내용을 적고, 변경신고가 필요한지 담당 부서에 확인합니다.",
    due: "철거 전에 확인", where: "사업장 담당 부서(필요하면 지방환경관서)", docs: ["철거 설비 목록", "변경내역 관리대장"],
    basis: "화학물질관리법 시행규칙 제29조제1항", links: [{ law: CHM + " 시행규칙", jo: "제29조" }], penalty: "",
    check: "시행규칙 제29조 원문 확인. 일부 철거를 변경신고로 처리하는지는 기관마다 확인 필요" });

  [["control", "control-15", null], ["facility", "facility-21", null], ["equipment", "equip-21", "x_eq_type"]].forEach(function (a) {
    add(a[0], { id: a[1], phase: "build", field: "대기", title: "방지시설 적산전력계 부착",
      when: function (p, h) {
        if (a[2]) {
          if (h.u(a[2])) return ["hold", "방지시설이나 그 송풍기·펌프인지 확인해야 합니다"];
          if (!h.has(a[2], "ctrl")) return ["na", "방지시설이 아닙니다"];
        }
        return ["event", "대기 방지시설이나 그 송풍기·펌프를 새로 놓거나 바꾸면 해당합니다"];
      },
      todo: "배출시설에 설치하는 방지시설에는 적산전력계를 붙입니다. 굴뚝 자동측정기기가 연결된 배출구의 방지시설, 배출시설과 전원을 같이 써서 따로 붙이지 않아도 가동 상태를 알 수 있는 방지시설, 원료·제품 회수용으로 항상 가동해야 하는 방지시설, 사물인터넷 측정기기를 붙인 방지시설은 제외합니다. 방지시설에 드는 전력을 모두 적산하도록 붙이되, 곤란하면 송풍기·펌프에만 붙일 수 있고, 방지시설 밖의 전력은 원칙적으로 섞이지 않게 합니다(배출시설 전력이 방지시설의 2배 이하이면 함께 가능).",
      due: "가동 전", where: "방지시설 전원반", docs: ["결선도", "부착 사진"],
      basis: "대기환경보전법 제32조제1항, 시행령 제17조제4항·별표 2(통합허가 사업장은 통합법 제19조)",
      links: [{ law: AIR, jo: "제32조" }, { law: AIRD, jo: "별표 2" }, { law: IEP, jo: "제19조" }],
      penalty: "측정기기를 부착하지 않으면 5년 이하 징역 또는 5천만원 이하 벌금(대기환경보전법 제90조제3호, 통합허가 사업장은 통합법 제39조제2호).",
      check: "시행령 별표 2와 통합법 제19조·제39조, 대기환경보전법 제90조 원문 확인. 통합법 시행령의 부착 대상 세부는 읽지 않음" });
  });

  [["pipe", "pipe-30"], ["tank", "tank-32"]].forEach(function (a) {
    add(a[0], { id: a[1], phase: "build", field: "환경법 밖", title: "방유제를 지나는 배관은 이중구조로(위험물)",
      when: function (p) { return ["event", "옥외 위험물 저장탱크의 방유제를 배관이 지나가거나 방유제를 손대는 경우에 해당합니다"]; },
      todo: "방유제나 간막이 둑에는 원칙적으로 관통하는 배관을 설치하지 않습니다. 위험물 이송 배관이면 관통 지점 좌우 각 1m 이상의 방유제 바깥에 두께 0.1m 이상, 지하매설깊이 0.1m 이상의 구조물을 두어 이중구조로 하고 그 사이에 흙을 채운 뒤 관통부를 완충재 등으로 마감합니다. 방유제 높이나 안쪽 면적이 달라지면 변경허가 대상입니다.",
      due: "설계할 때", where: "관할 소방서(변경허가)", docs: ["배치도", "방유제 상세도"],
      basis: "위험물안전관리법 시행규칙 별표 6 Ⅸ제1호차목, 별표 1의2",
      links: [{ law: "위험물안전관리법 시행규칙", jo: "별표 6" }, { law: "위험물안전관리법 시행규칙", jo: "별표 1의2" }],
      penalty: "", check: "시행규칙 별표 6과 별표 1의2 원문 확인. 벌칙 조문은 읽지 않음" });
  });
})();
