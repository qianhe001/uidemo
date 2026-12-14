(() => {
  "use strict";
  const cfg = {
    name: "墨竹知识协同空间",
    short: "墨竹",
    slug: "mozhu",
    user: "苏青禾",
    role: "空间管理员",
    spaces: ["产研中心空间", "行政制度空间"],
    pages: ["知识空间总览", "企业文档与制度库", "文档评审与借阅工单", "知识热度洞察", "空间权限配置"],
    tabs: ["空间总览", "文档与制度", "评审与借阅", "知识热度", "空间权限"],
    icons: ["home", "book", "check", "trend", "shield"],
    noun: ["文档", "工单"],
    prefix: ["DOC", "REQ"],
    drawer: [false, true],
    filters: [
      [2, 5, 6],
      [2, 4, 6],
    ],
    fields: [
      "文档编号|文档标题|所属目录:公司制度,技术规范,产品PRD,培训手册|作者|版本号:version|可见范围:全员公开,部门可见,仅管理员|发布状态:草稿,评审中,已发布,已归档|正文摘要:area",
      "工单号|关联文档:docs|申请类型:权限申请,版本评审,密级下载,纠错建议|申请人|所属部门:研发中心,产品部,财务部,人力行政部,信息安全部,客户成功部|截止日期:date|处理状态:待处理,评审中,已批准,已驳回",
    ],
    seed: [
      [
        "DOC-1031|开放平台接口设计规范|技术规范|林知远|v2.3|部门可见|评审中|统一开放接口的命名、分页和错误响应。新增接口需在联调前提交示例与变更记录，并邀请至少一名调用方参与评审。",
        "DOC-1030|员工差旅与费用报销制度|公司制度|程雨桐|v3.1|全员公开|已发布|跨城差旅须在出行前提交申请。返程后十个工作日内，将出差单、行程凭证与电子发票一并提交至财务共享中心。",
        "DOC-1029|企业工作台改版需求说明|产品PRD|陈屿|v1.0|部门可见|草稿|新版工作台优先展示待办、最近访问与团队公告。首期覆盖桌面端，核心指标为待办到达率与首次操作耗时。",
        "DOC-1028|新员工入职指南|培训手册|程雨桐|v1.6|全员公开|已发布|第一周完成账号激活、设备领用与安全培训。请与导师约定每周沟通时间，并共同拟定试用期学习目标。",
        "DOC-1027|信息安全与数据分级制度|公司制度|邵越|v2.0|全员公开|已发布|依据数据使用场景与影响范围划分访问级别。对外共享前由数据负责人核对范围，并记录审批意见。",
        "DOC-1026|前端组件库贡献指南|技术规范|苏青禾|v1.2|部门可见|已发布|每个公共组件均需附交互示例、键盘操作说明和回归测试。破坏性变更应提供迁移示例。",
        "DOC-1025|项目复盘会议操作手册|培训手册|秦遥|v1.1|全员公开|已归档|会前收集项目关键节点和结果。会上按目标、事实、原因和行动四项记录，并为改进任务指定责任人。",
        "DOC-1024|多组织权限模型升级|产品PRD|陈屿|v1.4|仅管理员|评审中|支持同一成员加入多个团队，按空间独立分配角色。切换时明确展示当前组织与授权范围。",
        "DOC-1023|弹性工作与请假管理办法|公司制度|顾安|v2.1|全员公开|已发布|员工可在团队约定的时间段内弹性到岗。请假前需在日历标记离岗日期，并明确期间的工作交接安排。",
        "DOC-1022|生产环境发布检查清单|技术规范|林知远|v4.0|仅管理员|草稿|上线前确认测试结论、变更窗口和回退方案。发布后观察业务指标并在值班记录中说明变更结果。",
      ],
      [
        "REQ-2410|开放平台接口设计规范|版本评审|林知远|研发中心|2026-12-16|待处理",
        "REQ-2409|多组织权限模型升级|权限申请|姜宁|产品部|2026-12-17|评审中",
        "REQ-2408|信息安全与数据分级制度|密级下载|曹明|信息安全部|2026-12-18|待处理",
        "REQ-2407|新员工入职指南|纠错建议|李薇|人力行政部|2026-12-16|已批准",
        "REQ-2406|企业工作台改版需求说明|权限申请|方旭|客户成功部|2026-12-20|已驳回",
        "REQ-2405|前端组件库贡献指南|版本评审|乔木|研发中心|2026-12-19|评审中",
        "REQ-2404|生产环境发布检查清单|密级下载|梁书|研发中心|2026-12-20|待处理",
        "REQ-2403|弹性工作与请假管理办法|纠错建议|顾安|人力行政部|2026-12-13|已批准",
        "REQ-2402|员工差旅与费用报销制度|版本评审|成宇|财务部|2026-12-12|已批准",
        "REQ-2401|项目复盘会议操作手册|权限申请|何靖|产品部|2026-12-11|已驳回",
      ],
    ],
  };
  const $ = (s) => document.querySelector(s),
    root = $("#app"),
    dlg = $("dialog");
  const esc = (x) =>
    String(x ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  const glyphs = {
    home: "M3 10 12 3l9 7v11h-7v-7h-4v7H3z",
    grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    table: "M3 4h18v16H3zM3 9h18M3 14h18M9 9v11",
    form: "M5 3h14v18H5zM9 7h6m-6 5h6m-6 5h3",
    flow: "M3 3h7v6H3zM14 15h7v6h-7zM6 9v9h8m-3-3 3 3-3 3M14 6h6v5",
    key: "M12 12a6 6 0 1 0-1-1L3 19v3h4v-3h3v-3zM17 7h.1",
    book: "M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15",
    check: "M9 4H4v17h16V4h-5M9 2h6v4H9zM8 13l3 3 5-6",
    trend: "M3 3v17h18M6 15l5-6 4 3 6-7m-5 0h5v5",
    shield: "M12 2 3 6v6q1 6 9 10 8-4 9-10V6zM8 12l3 3 5-6",
    pulse: "M2 12h5l3-9 4 18 3-9h5",
    folder: "M3 5h7l2 3h9v12H3z",
    circle: "M21 12a9 9 0 1 1-9-9M15 3l2 1m3 3 1 2M8 12l3 3 5-6",
    people: "M15 21v-2a6 5 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4q6 3 0 7m1 4q4 1 3 6",
    reverse: "M4 10a8 8 0 1 1 1 7m-1-7V4m0 6h6m2-3v6l4 2",
    exit: "M10 4H3v16h7M8 12h13m-5-5 5 5-5 5",
    fold: "M3 4h18v16H3zM9 4v16m7-11-3 3 3 3",
    down: "M6 9l6 6 6-6",
    right: "M9 6l6 6-6 6",
    left: "M15 6l-6 6 6 6",
    plus: "M12 5v14M5 12h14",
    close: "m6 6 12 12M6 18 18 6",
    more: "M5 12h.2M12 12h.2M19 12h.2",
    refresh: "M20 10a8 8 0 1 0-1 7M20 4v6h-6",
    search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
    board: "M3 4h18v16H3zM7 8v7m5-7v4m5-4v9",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    bolt: "M14 2 4 14h7l-1 8 10-13h-7z",
    list: "M4 6h16M4 12h16M4 18h16",
    eye: "M2 12Q12-4 22 12 12 28 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    box: "M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5m-10 5v10M7 4l10 5",
  };
  const ic = (id, w = 17) =>
    `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="${id === "more" ? 3 : 1.75}"><path d="${glyphs[id]}"/></svg>`;
  const btn = (act, label, cl = "", title = "") =>
    `<button type="button" data-act="${esc(act)}" class="${cl}" ${title ? `title="${esc(title)}" aria-label="${esc(title)}"` : ""}>${label}</button>`;
  const ib = (act, id, title) => btn(act, ic(id), "ib", title);
  const opts = (xs, sel) =>
    xs.map((x) => `<option ${x === sel ? "selected" : ""}>${esc(x)}</option>`).join("");
  const avatar = (name) => `<b class="avatar">${esc(name.slice(-1))}</b>`;
  const meter = (v, c = "var(--p)") =>
    `<div class="meter"><i style="width:${Math.min(100, v)}%;background:${c}"></i></div>`;
  const number = (x) => Number(x).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
  const sum = (rows, k) => rows.reduce((s, r) => s + Number(r[k]), 0);
  const params = new URLSearchParams(location.search),
    guest = cfg.slug === "mozhu" && params.get("role") === "guest";
  let timer,
    space = 0,
    db,
    page = 0,
    tabs = [0],
    folded = innerWidth <= 930,
    closed = new Set(),
    states = {},
    fieldIndex = 1;
  const fields = cfg.fields.map((s) =>
    s.split("|").map((t) => {
      const [label, type = "text"] = t.split(":");
      return { label, type, list: type.includes(",") ? type.split(",") : null };
    }),
  );
  function toast(s) {
    const el = $("#toast");
    el.textContent = s;
    el.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("show"), 3000);
  }
  function save() {
    try {
      localStorage.setItem(key(), JSON.stringify(db));
    } catch {
      toast("本地存储不可用，仅当前页面有效");
    }
  }
  function key() {
    return [cfg.slug, params.get("env") === "sandbox" ? "sandbox" : "main", space, "v1"].join("-");
  }
  function load() {
    db = cfg.seed.map((list) => list.map((r) => r.split("|")));
    try {
      const cached = localStorage.getItem(key());
      if (cached) db = JSON.parse(cached);
    } catch {}
    if (guest) {
      db[0] = db[0].filter((r) => r[5] === "全员公开" && r[6] === "已发布");
      db[1] = db[1].filter((t) => db[0].some((d) => d[1] === t[1]));
    }
    states = {};
    tabs = [0];
    page = 0;
    closed.clear();
  }
  const badge = (x) =>
    `<span class="badge ${/正常|已发布|已批准|已完成|在用|已启用/.test(x) ? "ok" : /风险|维修|评审中|调试|待验收|P1/.test(x) ? "warn" : /延期|驳回|P0/.test(x) ? "bad" : /进行中|待处理|需求/.test(x) ? "blue" : ""}">${esc(x)}</span>`;
  const brand = () =>
    `<div class="brand">${logo}<strong>${cfg.short}</strong><span>${cfg.name.slice(cfg.short.length)}</span></div>`;
  const switcher = () =>
    `<label class="switcher"><select id="space" aria-label="切换工作区">${opts(cfg.spaces, cfg.spaces[space])}</select>${ic("down", 14)}</label>`;
  const logout = ib("logout", "exit", "退出登录");
  const fold = () =>
    btn("fold", ic("fold") + "<span>折叠侧栏</span>", "fold", folded ? "展开侧栏" : "折叠侧栏");
  function nav(i) {
    return btn(
      "go:" + i,
      `<i class="mod m${i}">${ic(cfg.icons[i])}</i><span>${cfg.tabs[i]}</span>`,
      "nav " + (page === i ? "on" : ""),
      cfg.pages[i],
    );
  }
  function group(id, label, items) {
    return (
      btn("group:" + id, ic(closed.has(id) ? "right" : "down", 14) + label, "group") +
      `<section class="branch ${closed.has(id) ? "shut" : ""}">${items.map(nav).join("")}</section>`
    );
  }
  const creds = (account) =>
    `<label>账号<input name="account" required maxlength="50" pattern=".*\\S.*" autocomplete="username" value="${account}"></label><label>密码<div class="pass"><input name="password" required minlength="6" type="password" value="demo2026" autocomplete="current-password">${ib("eye", "eye", "显示或隐藏密码")}</div></label>`;
  const submit = (title) => `<button class="primary submit">${title}${ic("arrow")}</button>`;
  const heading = (title, right = "", sub = "") =>
    `<div class="heading"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}</div><div class="row">${right}</div></div>`;
  const panel = (title, body, extra = "", cl = "") =>
    `<section class="panel ${cl}"><div class="between"><h2>${title}</h2>${extra}</div>${body}</section>`;
  const metric = (label, value, caption, extra = "") =>
    `<article class="metric"><div>${label}</div><strong>${value}</strong><small>${caption}</small>${extra}</article>`;
  function plot(data, max, labels, kind) {
    const x = (i) => 44 + (i * 538) / (labels.length - 1),
      y = (v) => 194 - (170 * v) / max;
    const path = data.map((v, i) => [x(i), y(v)].join(",")).join(" ");
    return `<svg class="plot" viewBox="0 0 610 230" role="img" aria-label="${kind === "burn" ? "迭代燃尽图" : kind === "area" ? "知识沉淀热度" : "近七日触发趋势"}"><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".23"/><stop offset="1" stop-color="currentColor" stop-opacity=".015"/></linearGradient></defs>
 ${[0, 1, 2, 3, 4].map((i) => `<path stroke="var(--line)" stroke-dasharray="4 4" d="M44 ${y((i * max) / 4)}H582"/><text x="34" y="${y((i * max) / 4) + 4}" text-anchor="end">${(i * max) / 4}</text>`).join("")}
 ${labels.map((l, i) => `<text x="${x(i)}" y="220" text-anchor="middle">${l}</text>`).join("")}
 ${kind === "burn" ? `<line class="ideal" x1="44" y1="${y(data[0])}" x2="582" y2="194" stroke="#98a1b3" stroke-width="2" stroke-dasharray="6 5"/>` : `<polygon fill="url(#shade)" points="44,194 ${path} 582,194"/>`}
 <polyline class="actual" stroke="currentColor" fill="none" stroke-linejoin="round" points="${path}" stroke-width="3"/>
 ${data.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="white" stroke="currentColor" stroke-width="2.4"><title>${labels[i]} · ${number(v)}</title></circle>`).join("")}</svg>`;
  }
  const days = ["12/08", "12/09", "12/10", "12/11", "12/12", "12/13", "12/14"];
  const link = (i, label) => btn("go:" + i, label + ic("right", 14), "link");
  const newBtn = (i) => (guest ? "" : btn("new:" + i, ic("plus") + "新建" + cfg.noun[i - 1], "primary"));
  const logo = `<svg width="34" height="34" viewBox="0 0 36 36" fill="#15803d"><path d="M17 33Q18 17 34 8 30 27 17 33M14 32Q-1 25 3 6q14 8 11 26M16 19Q11 8 21 1q3 9-5 18" /></svg>`;
  const defaultPage = 1;
  function login() {
    return `<div class="paper"><section>${brand()}<h1>让知识生长，<br>与团队共创。</h1><svg viewBox="0 0 380 230" fill="none" stroke="#297052" stroke-width="1.5">
<circle cx="190" cy="118" r="101" fill="#dceee1" stroke="none"/><path d="M30 117 94 65l96 45 86-76 68 78-66 38-88-40-92 26-68-19M94 65l182-31" stroke-dasharray="5 6"/>
${[
  [30, 117],
  [94, 65],
  [190, 110],
  [276, 34],
  [344, 112],
  [278, 150],
  [98, 136],
]
  .map(
    ([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 9 : 6}" fill="${i % 3 ? "white" : "#15803d"}"/>`,
  )
  .join("")}
<path fill="#15803d" d="M60 148q65-12 130 18 54-26 130-18l-10 52q-59-9-120 11-60-20-120-11z"/><path fill="#fffef9" d="M74 132q69-10 116 35 42-43 116-35l-6 59q-63-9-110 17-51-25-110-17z"/><path d="M190 167v41m-94-60q39 1 72 21m-70-8q38 2 70 20m45-12q33-20 72-21m-72 33q33-20 72-21"/></svg></section>
<form id="login"><h2>登录知识空间</h2><div class="toggle">${btn("admin", "管理员登录", "on") + btn("visitor", "访客只读体验")}</div>
<label>空间域名 / 组织<input name="org" maxlength="40" value="青禾科技" required pattern=".*\\S.*"></label>${creds("admin")}${submit("进入空间")}</form></div>`;
  }
  function loginAction(a) {
    if (a === "visitor") location.href = "./index.html?role=guest";
    if (a === "admin") $("#login input[name=account]").focus();
  }
  function shell() {
    return `<aside>${brand()}${switcher()}${guest ? "<p>访客 · 只读模式</p>" : btn("new:1", ic("plus") + "<span>新建文档</span>", "write", "新建文档")}${nav(0) + group(1, "知识目录", [1, 2]) + group(2, "空间管理", [3, 4])}<div class="bottom">${fold()}</div></aside>
 <header class="top"><div class="crumb">${esc(params.get("org") || "青禾科技")}　/　${cfg.spaces[space]} ${ic("right", 14)}</div><b>${cfg.tabs[page]}</b><div class="spacer"></div><div class="avatars">${["林", "雨", "青", "+5"].map((n, i) => `<b class="avatar">${n}</b>`).join("")}</div>${guest ? "访客只读" : cfg.user}${logout}</header>`;
  }
  function heat() {
    return panel(
      "知识沉淀热度",
      plot([32, 55, 44, 73, 60, 82, 91], 100, days, "area"),
      "<small>近 7 天 · 编辑人次</small>",
    );
  }
  function recent() {
    return panel(
      "最近编辑",
      db[0]
        .slice(0, 5)
        .map((r) =>
          rowBtn(r, "read", ic("form") + `<span>${esc(r[1])}</span><small>${esc(r[3])}</small>`, "doc"),
        )
        .join("") || "暂无文档",
      link(1, "全部文档"),
    );
  }
  function hot() {
    return panel(
      "热门制度推荐",
      db[0]
        .filter((r) => r[2] === "公司制度" && r[6] === "已发布")
        .slice(0, 4)
        .map((r, i) =>
          rowBtn(
            r,
            "read",
            `<i>0${i + 1}</i><span>${esc(r[1])}</span><small>${[1286, 932, 628, 356][i]} 次阅读</small>`,
            "doc",
          ),
        )
        .join("") || "暂无已发布制度",
      link(3, "查看洞察"),
    );
  }
  const bamboo = `<svg class="bamboo" viewBox="0 0 410 225" aria-hidden="true">
 <circle cx="250" cy="116" r="82" fill="#f6db9f" opacity=".42"/>
 <path d="M-30 220Q62 115 140 170T334 136L428 125V236H0" fill="#c1dfcb" opacity=".5"/>
 <path d="M-35 245Q56 183 132 197T300 176 474 120V250" fill="#9bceb6" opacity=".45"/>
 <g stroke="#236143" fill="none" opacity=".66" stroke-width="2"><path d="M425-26Q347 89 160 109M353 42Q313 43 260 21M314 65Q285 94 266 146M230 97Q180 94 107 63M378 24Q345 76 377 164"/></g>
 <g fill="#367958">${[
   [302, 36, 190],
   [307, 37, 144],
   [272, 26, 210],
   [260, 21, 162],
   [270, 130, 116],
   [271, 123, 73],
   [284, 100, 137],
   [195, 106, 140],
   [189, 106, 175],
   [156, 83, 166],
   [150, 81, 216],
   [115, 68, 196],
   [364, 107, 120],
   [364, 105, 67],
   [369, 140, 97],
   [341, 50, 154],
   [318, 64, 190],
   [369, 141, 53],
 ]
   .map(
     ([x, y, a], i) =>
       `<path transform="translate(${x} ${y}) rotate(${a}) scale(${0.75 + (i % 4) * 0.14})" opacity="${0.46 + (i % 3) * 0.14}" d="M0 0Q24-13 71 1 40-1 0 0M0 0Q24 13 71 1 44 4 0 0"/>`,
   )
   .join("")}</g></svg>`;
  function home() {
    const todo = db[1].filter((r) => r[6] === "待处理").length;
    return (
      '<div class="cover">' +
      bamboo +
      heading(cfg.pages[0], "", cfg.spaces[space] + "　/　2026 年 12 月 14 日") +
      `<div class="metrics">${metric("累计文档数", number(1276 + db[0].length), guest ? "当前可阅读 " + db[0].length + " 篇" : "本周新增 26 篇", ic("book", 29)) + metric("本周协同编辑人次", "437", "较上周增长 12.6%", ic("people", 29)) + metric("待处理工单", todo, link(2, guest ? "浏览工单" : "前往处理"), ic("check", 29))}</div></div><div class="columns"><div>${heat() + hot()}</div><div>${recent() + distribution()}</div></div>`
    );
  }
  function distribution() {
    return panel(
      "目录分布",
      fields[0][2].list
        .map(
          (x) =>
            `<div class="barrow">${x}${meter((db[0].filter((r) => r[2] === x).length / Math.max(db[0].length, 1)) * 100)}${db[0].filter((r) => r[2] === x).length} 篇</div>`,
        )
        .join(""),
      "<small>当前文档库</small>",
    );
  }
  function extra(p) {
    return (
      heading(cfg.pages[p]) +
      (p === 3
        ? `<div class="columns"><div>${heat()}</div><div>${distribution() + hot()}</div></div>`
        : panel(
            "空间成员权限",
            `<div class="scroll"><table><thead><tr><th>角色</th><th>公开阅读</th><th>创建</th><th>评审</th><th>归档</th><th>成员管理</th></tr></thead><tbody>${["空间管理员", "知识负责人", "协同成员", "访客"].map((x, i) => `<tr><td>${x}</td>${[1, 2, 3, 4, 5].map((k) => `<td>${k <= [5, 4, 2, 1][i] ? badge("已启用") : "—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`,
            cfg.spaces[space],
          ))
    );
  }
  function summary(p) {
    const k = p - 1;
    return `<div class="numbers">${fields[k][6].list.map((x) => `<span>${x} <b>${db[k].filter((r) => r[6] === x).length}</b></span>`).join("")}</div>`;
  }
  function cell(p, r, i) {
    if (i === 1) return titleLink(r);
  }
  function views() {
    return null;
  }
  function quick(p, r) {
    if (p === 1)
      return (
        rowBtn(r, "detail", "阅读预览") +
        (guest ? "" : r[6] === "已发布" ? rowBtn(r, "archive", "归档") : rowBtn(r, "publish", "发布"))
      );
    if (guest || r[6].startsWith("已")) return rowBtn(r, "detail", "详情");
    return rowBtn(r, "approve", "批准") + rowBtn(r, "reject", "驳回", "danger");
  }
  function special(a, id, r) {
    if (["bold", "heading", "bullet"].includes(a)) return formatSummary(a);
    if (guest || !r) return;
    r[6] = { archive: "已归档", publish: "已发布", approve: "已批准", reject: "已驳回" }[a];
    if (page === 1) {
      db[0].splice(db[0].indexOf(r), 1);
      db[0].unshift(r);
    }
    update(r[0] + " " + r[6]);
  }
  function normalize(p, a, r) {
    if (p === 1) {
      if (db[0].some((x) => x !== r && x[1] === a[1])) return "文档标题已存在";
      if (r) db[1].filter((t) => t[1] === r[1]).forEach((t) => (t[1] = a[1]));
    }
  }
  function formatSummary(a) {
    const input = $("textarea[name=f7]"),
      start = input.selectionStart,
      end = input.selectionEnd;
    const selected = input.value.slice(start, end) || "请输入内容";
    const txt =
      a === "bold"
        ? "**" + selected + "**"
        : (start && input.value[start - 1] !== "\n" ? "\n" : "") +
          (a === "heading" ? "## " : "- ") +
          selected;
    input.setRangeText(txt, start, end, "end");
    input.focus();
    if (start === end) {
      const pos = start + txt.indexOf(selected);
      input.setSelectionRange(pos, pos + selected.length);
    }
  }
  function summaryHTML(s) {
    return esc(s)
      .split("\n")
      .map((line) => {
        const text = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
        if (line.startsWith("## ")) return "<h3>" + text.slice(3) + "</h3>";
        return "<p>" + (line.startsWith("- ") ? "• " + text.slice(2) : text || "<br>") + "</p>";
      })
      .join("");
  }
  function customDetail(p, r) {
    if (p !== 1) return false;
    modal(
      "阅读预览",
      `<div class="reader"><small>${esc(r[2])}　/　${esc(r[0])}</small><h1>${esc(r[1])}</h1><div class="row">${avatar(r[3])} ${esc(r[3])}　${esc(r[4])}　${esc(r[5])} ${badge(r[6])}</div><hr><h3>内容摘要</h3>${summaryHTML(r[7])}</div>`,
      null,
      false,
      "",
      "preview",
    );
    return true;
  }
  function render(focusTab = false) {
    const horizontal = $(".board,.sheet .scroll")?.scrollLeft || 0;
    const prev = $("main")?.scrollTop || 0,
      scroll = $(".tabs")?.scrollLeft || 0;
    document.body.classList.toggle("mini", folded);
    document.title = cfg.pages[page] + " · " + cfg.name;
    root.innerHTML =
      shell() +
      `<div class="strip"><div class="tabs">${tabs.map((i) => `<div class="tab ${i === page ? "active" : ""}">${btn("go:" + i, `<i class="m${i}"></i>${cfg.tabs[i]}`)}${i ? ib("close:" + i, "close", "关闭" + cfg.tabs[i]) : ""}</div>`).join("")}</div>
 ${ib("refresh", "refresh", "刷新当前页") + ib("more", "more", "页签操作")}<div id="more" hidden>${btn("others", "关闭其他") + btn("all", "关闭全部")}</div></div><main>${page === 0 ? home() : page < 3 ? records() : extra(page)}</main>`;
    if (!focusTab && horizontal && $(".board,.sheet .scroll"))
      $(".board,.sheet .scroll").scrollLeft = horizontal;
    $("main").scrollTop = focusTab ? 0 : prev;
    $(".tabs").scrollLeft = scroll;
    if (focusTab) $(".tab.active").scrollIntoView({ block: "nearest", inline: "nearest" });
    $(".tabs").onwheel = (e) => {
      if (e.deltaY) {
        e.preventDefault();
        e.currentTarget.scrollLeft += e.deltaY;
      }
    };
  }
  function go(i) {
    if (!tabs.includes(i)) tabs.push(i);
    page = i;
    render(true);
  }
  const fresh = () => ({ q: "", p: 1, size: 6, filters: {}, checked: new Set(), alt: false });
  function state() {
    return (states[page] ??= fresh());
  }
  function filtered() {
    const s = state();
    return db[page - 1].filter(
      (r) =>
        r.join(" ").toLowerCase().includes(s.q.toLowerCase()) &&
        Object.entries(s.filters).every(([k, v]) => !v || v === r[k]),
    );
  }
  function current() {
    const s = state(),
      all = filtered(),
      pages = Math.max(1, Math.ceil(all.length / s.size));
    s.p = Math.min(s.p, pages);
    return { all, pages, rows: all.slice((s.p - 1) * s.size, s.p * s.size) };
  }
  function records() {
    const k = page - 1,
      s = state(),
      fs = fields[k],
      modes = views(page);
    const toggle = "";
    const filters = cfg.filters[k]
      .map(
        (i) =>
          `<select data-filter="${i}" aria-label="${fs[i].label}"><option value="">全部${fs[i].label}</option>${opts(fs[i].list || [...new Set(db[k].map((r) => r[i]))], s.filters[i])}</select>`,
      )
      .join("");
    return (
      heading(cfg.pages[page], toggle + newBtn(page)) +
      summary(page) +
      `<section class="sheet"><form id="search" class="row"><label class="search">${ic("search")}<input name="q" type="search" value="${esc(s.q)}" placeholder="搜索${fs[0].label}或${fs[1].label}" aria-label="搜索"></label>${filters}<button class="outline">搜索</button>${btn("reset", "重置")}${guest ? "" : btn("batch", "批量删除" + (s.checked.size ? " (" + s.checked.size + ")" : ""), "danger")}</form>${results()}</section>`
    );
  }
  const box = (r) =>
    guest
      ? ""
      : `<input type="checkbox" data-id="${esc(r[0])}" aria-label="选择${esc(r[0])}" ${state().checked.has(r[0]) ? "checked" : ""}>`;
  const rowBtn = (r, a, t, c = "link") => btn(a + ":" + r[0], t, c);
  const actions = (r) =>
    `<div class="actions">${quick(page, r)}${guest ? "" : rowBtn(r, "edit", "编辑", "") + rowBtn(r, "delete", "删除", "danger")}</div>`;
  const titleLink = (r) => rowBtn(r, "detail", esc(r[1]), "titleLink");
  function results() {
    const { rows, pages, all } = current(),
      s = state(),
      fs = fields[page - 1].slice(0, 7);
    const mark = guest
      ? ""
      : `<input type="checkbox" id="checkAll" aria-label="全选本页" ${rows.length && rows.every((r) => s.checked.has(r[0])) ? "checked" : ""}>`;
    const table = () =>
      `<div class="scroll"><table><thead><tr><th>${mark}</th>${fs.map((f) => `<th>${f.label}</th>`).join("")}<th>操作</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${box(r)}</td>${fs.map((f, i) => `<td>${cell(page, r, i) ?? (i === 1 ? titleLink(r) : i === 6 ? badge(r[i]) : esc(r[i]))}</td>`).join("")}<td>${actions(r)}</td></tr>`).join("")}</tbody></table></div>`;
    return (
      (rows.length ? table() : '<div class="empty">暂无匹配记录</div>') +
      `<footer class="pagination">共 ${all.length} 条<select id="size" aria-label="每页条数">${[6, 10, 20].map((v) => `<option value="${v}" ${s.size === v ? "selected" : ""}>${v} 条 / 页</option>`).join("")}</select><div class="row">${ib("prev", "left", "上一页")}${Array.from({ length: pages }, (_, i) => btn("num:" + (i + 1), i + 1, i + 1 === s.p ? "on" : "")).join("")}${ib("next", "right", "下一页")}</div></footer>`
    );
  }
  function modal(title, body, saveFn, drawer = false, yes = "保存", cl = "") {
    dlg.className = (drawer ? "drawer " : "") + cl;
    dlg.innerHTML = `<form id="editor"><header><h2>${title}</h2>${ib("cancel", "close", "关闭")}</header><article>${body}</article><footer>${btn("cancel", saveFn ? "取消" : "关闭", "outline")}${saveFn ? `<button class="primary">${yes}</button>` : ""}</footer></form>`;
    dlg.showModal();
    $("#editor").onsubmit = (e) => {
      e.preventDefault();
      if (saveFn && saveFn(new FormData(e.target)) !== false) dlg.close();
    };
  }
  function edit(r) {
    const k = page - 1,
      fs = fields[k],
      list = db[k];
    if (!r && fs[1].type === "docs" && !db[0].length) return toast("请先在文档库中新建文档");
    const max = Math.max(0, ...list.map((a) => Number(a[0].split("-").pop()) || 0));
    const nextCode = cfg.prefix[k] + "-" + String(max + 1).padStart(3, "0");
    const body = fs
      .map(({ label, type, list }, i) => {
        let v =
          r?.[i] ??
          (i === 0
            ? nextCode
            : type === "version"
              ? "v1.0"
              : type === "points"
                ? 3
                : ["percent", "count"].includes(type)
                  ? 0
                  : "");
        const attr = `name="f${i}" ${type === "tags" ? "" : "required"}`;
        let input;
        if (type === "docs") list = [...new Set([...db[0].map((a) => a[1]), ...(v ? [v] : [])])];
        if (list) input = `<select ${attr}>${opts(list, v)}</select>`;
        else if (type === "period") {
          const [a, b] = v.split(" ~ ");
          input = `<div class="row"><input type="date" ${attr} value="${esc(a)}">至<input type="date" name="end" required value="${esc(b)}"></div>`;
        } else if (type === "area")
          input = `<div class="tools">${btn("heading", "小标题") + btn("bold", "<b>加粗</b>") + btn("bullet", ic("list", 14) + "列表")}</div><textarea ${attr} rows="6" maxlength="2000" placeholder="写下文档要点…">${esc(v)}</textarea>`;
        else {
          const constraints = {
            version: 'pattern="[vV][0-9]+[.][0-9]+" title="例如 v1.0"',
            date: 'type="date"',
            percent: 'type="number" min="0" max="100"',
            count: 'type="number" min="0" max="9999999"',
            points: 'type="number" min="1" max="100"',
            money: 'type="number" step=".01" min="0" max="999999999"',
          };
          input = `<input ${attr} value="${esc(v)}" ${i === 0 ? "" : constraints[type] || 'maxlength="70"'} ${i === 0 ? 'maxlength="24" pattern="[A-Za-z0-9_\\-]+" title="仅可使用字母、数字、下划线和短横线"' : ""} >`;
        }
        return `<label class="${["period", "area", "tags"].includes(type) || i === 1 ? "wide" : ""}">${label}${input}</label>`;
      })
      .join("");
    modal(
      (r ? "编辑" : "新建") + cfg.noun[k],
      `<div class="fields">${body}</div><p class="error" role="alert"></p>`,
      (data) => {
        const a = fs.map((_, i) => (data.get("f" + i) || "").trim());
        const fail = (t) => {
          $(".error").textContent = t;
          return false;
        };
        if (a.some((v, i) => !v && fs[i].type !== "tags")) return fail("请填写完整，内容不能仅为空格");
        if (list.some((b) => b !== r && b[0].toLowerCase() === a[0].toLowerCase()))
          return fail(fs[0].label + "已存在");
        if (data.has("end")) {
          if (data.get("end") < a[4]) return fail("结束日期不得早于开始日期");
          a[4] += " ~ " + data.get("end");
        }
        const problem = normalize(page, a, r);
        if (problem) return fail(problem);
        if (r && fs[7]?.type !== "area") list[list.indexOf(r)] = a;
        else {
          if (r) list.splice(list.indexOf(r), 1);
          list.unshift(a);
        }
        states[page] = { ...fresh(), alt: state().alt, size: state().size };
        save();
        render(true);
        toast("已保存" + cfg.noun[k]);
      },
      cfg.drawer[k],
    );
  }
  function detail(r, p = page) {
    if (customDetail(p, r)) return;
    modal(
      cfg.noun[p - 1] + "详情",
      `<dl>${fields[p - 1].map((f, i) => `<dt>${f.label}</dt><dd>${esc(r[i]) || "—"}</dd>`).join("")}</dl>`,
      null,
      true,
    );
  }
  function removeRows(ids) {
    if (!ids.size) return toast("请先选择要删除的记录");
    const k = page - 1;
    modal(
      "确认删除",
      `<p>确定删除所选 ${ids.size} 条${cfg.noun[k]}吗？此操作无法撤销。</p><p class="hint">${db[k]
        .filter((r) => ids.has(r[0]))
        .map((r) => esc(r[1]))
        .join("、")}</p>`,
      () => {
        db[k] = db[k].filter((r) => !ids.has(r[0]));
        state().checked.clear();
        save();
        render();
        toast("删除成功");
      },
      false,
      "确认删除",
      "confirm",
    );
  }
  function update(msg) {
    save();
    render();
    toast(msg);
  }
  function runAction(a, id) {
    const i = Number(id);
    if (a === "cancel") return dlg.close();
    if (a === "logout") {
      location.href = "./login.html";
      return;
    }
    if (a === "go") {
      if (innerWidth <= 760) folded = true;
      return go(i);
    }
    if (a === "fold") {
      folded = !folded;
      return render();
    }
    if (a === "group") {
      if (closed.has(i)) closed.delete(i);
      else closed.add(i);
      return render();
    }
    if (a === "more") {
      $("#more").hidden = !$("#more").hidden;
      return;
    }
    if (a === "close") {
      const idx = tabs.indexOf(i);
      tabs.splice(idx, 1);
      delete states[i];
      return go(page === i ? tabs[idx - 1] : page);
    }
    if (a === "all" || a === "others") {
      tabs = a === "all" || !page ? [0] : [0, page];
      states = a === "all" ? {} : { [page]: states[page] };
      return go(a === "all" ? 0 : page);
    }
    if (a === "refresh") {
      delete states[page];
      render(true);
      toast("当前页已刷新");
      return;
    }
    if (a === "read")
      return detail(
        db[0].find((r) => r[0] === id),
        1,
      );
    if (a === "new" && !guest) {
      if (page !== i) go(i);
      return edit();
    }
    if (!page || page > 2) return special(a, id);
    const s = state(),
      r = db[page - 1].find((r) => r[0] === id);
    if (a === "reset") {
      states[page] = { ...fresh(), alt: s.alt, size: s.size };
      return render();
    }
    if (a === "mode") {
      s.alt = !!i;
      return render(true);
    }
    if (a === "prev" || a === "next" || a === "num") {
      s.p = Math.max(1, a === "num" ? i : s.p + (a === "prev" ? -1 : 1));
      return render();
    }
    if (a === "detail") return detail(r);
    if (guest) return toast("访客仅可阅读");
    if (a === "edit") return edit(r);
    if (a === "batch" || a === "delete") return removeRows(a === "batch" ? s.checked : new Set([id]));
    special(a, id, r);
  }
  if (document.body.classList.contains("login")) {
    root.innerHTML = login();
    const form = $("#login");
    form.onsubmit = (e) => {
      e.preventDefault();
      const d = new FormData(form);
      if (!d.get("account").trim() || d.get("password").trim().length < 6)
        return toast("请输入账号及至少六位密码");
      location.href =
        "./index.html?" +
        new URLSearchParams({
          role: d.get("role") || "admin",
          env: d.get("env") || "main",
          ...(d.has("org") ? { org: d.get("org").trim() } : {}),
        });
    };
    root.onclick = (e) => {
      const a = e.target.closest("button")?.dataset.act;
      if (a === "eye") {
        const el = form.elements.password;
        el.type = el.type === "text" ? "password" : "text";
      } else if (a) loginAction(a, form);
    };
    return;
  }
  load();
  render(true);
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (el?.dataset.act !== "more") $("#more").hidden = true;
    if (el) runAction(...el.dataset.act.split(":"));
  });
  root.onchange = (e) => {
    const t = e.target;
    if (t.id === "space") {
      space = t.selectedIndex;
      load();
      render(true);
      toast("已切换至 " + cfg.spaces[space]);
      return;
    }
    if (page < 1 || page > 2) return;
    const s = state();
    if (t.matches("[data-filter]")) {
      s.filters[t.dataset.filter] = t.value;
      s.q = $("#search input").value.trim();
      s.p = 1;
      s.checked.clear();
    } else if (t.id === "size") {
      s.size = Number(t.value);
      s.p = 1;
    } else if (t.type === "checkbox") {
      for (const id of t.id === "checkAll" ? current().rows.map((r) => r[0]) : [t.dataset.id]) {
        if (t.checked) s.checked.add(id);
        else s.checked.delete(id);
      }
    } else return;
    render();
  };
  root.onsubmit = (e) => {
    e.preventDefault();
    const s = state();
    s.q = $("#search input").value.trim();
    s.p = 1;
    s.checked.clear();
    render();
  };
  document.addEventListener("keydown", (e) => {
    if (dlg.open || e.target.matches("input,textarea,select") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") $("#more").hidden = true;
    if (e.key.toLowerCase() === "n" && !guest)
      runAction("new", String(page === 1 || page === 2 ? page : defaultPage));
    if (e.key === "[") runAction("fold");
  });
})();
