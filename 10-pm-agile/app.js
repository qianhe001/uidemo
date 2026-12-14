(() => {
  "use strict";
  const cfg = {
    name: "极光敏捷项目协作",
    short: "极光",
    slug: "aurora",
    user: "陆一鸣",
    role: "项目经理",
    spaces: ["Q4 核心中台重构", "移动端 3.0", "数据服务治理"],
    pages: ["迭代与项目健康度", "项目与里程碑管理", "迭代任务与缺陷单", "团队工时与产能", "迭代回顾看板"],
    tabs: ["迭代总览", "项目与里程碑", "任务与缺陷", "团队产能", "迭代回顾"],
    icons: ["pulse", "folder", "circle", "people", "reverse"],
    noun: ["项目", "任务"],
    prefix: ["PRJ", "AUR"],
    drawer: [false, true],
    filters: [
      [2, 3, 6],
      [2, 3, 6],
    ],
    fields: [
      "项目编号|项目名称|项目类型:产品研发,客户交付,基础设施,合规专项|负责人|计划周期:period|整体进度（%）:percent|健康状态:正常推进,存在风险,已延期,已结项",
      "任务键|标题|类型:需求,缺陷,技术债|优先级:P0,P1,P2|经办人|故事点（SP）:points|状态:待处理,进行中,待验收,已完成",
    ],
    seed: [
      [
        "PRJ-310|Q4 核心中台重构|产品研发|陆一鸣|2026-10-09 ~ 2026-12-30|72|正常推进",
        "PRJ-309|移动端 3.0|产品研发|徐知远|2026-11-03 ~ 2027-01-15|46|存在风险",
        "PRJ-308|数据服务治理|基础设施|高梓|2026-09-01 ~ 2026-12-10|88|已延期",
        "PRJ-307|华南零售集团交付|客户交付|宋晓|2026-11-18 ~ 2027-02-01|35|正常推进",
        "PRJ-306|年度隐私条款修订|合规专项|王笛|2026-10-10 ~ 2026-11-15|100|已结项",
        "PRJ-305|容器平台跨区迁移|基础设施|陈曦|2026-10-06 ~ 2026-12-25|80|存在风险",
        "PRJ-304|渠道结算模块升级|产品研发|陆一鸣|2026-12-01 ~ 2027-02-17|15|正常推进",
        "PRJ-303|云栖园区定制看板|客户交付|宋晓|2026-08-03 ~ 2026-10-29|100|已结项",
        "PRJ-302|统一审计事件归集|合规专项|陈曦|2026-11-04 ~ 2026-12-27|64|正常推进",
        "PRJ-301|海外多语言支持|产品研发|徐知远|2026-11-11 ~ 2026-12-08|91|已延期",
      ],
      [
        "AUR-110|梳理租户切换交互|需求|P1|许禾|5|待处理",
        "AUR-109|修复分页重复请求|缺陷|P0|徐知远|3|进行中",
        "AUR-108|抽离通用审计组件|技术债|P2|陈曦|5|待验收",
        "AUR-107|组织树懒加载改造|需求|P1|高梓|8|已完成",
        "AUR-106|修复缓存更新延迟|缺陷|P0|陈曦|3|待处理",
        "AUR-105|统一接口返回结构|技术债|P1|徐知远|5|已完成",
        "AUR-104|新增权限变更记录|需求|P1|陆一鸣|8|进行中",
        "AUR-103|处理空数据占位异常|缺陷|P2|许禾|2|已完成",
        "AUR-102|实现部门批量导入|需求|P1|高梓|8|已完成",
        "AUR-101|迁移旧版路由配置|技术债|P2|陆一鸣|5|已完成",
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
    guest = false;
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
  const defaultPage = 2,
    logo = `<svg width="30" height="28" viewBox="0 0 30 28"><path d="M0 26 12 2h7L7 26zM10 26 20.5 5 30 26h-7l-3-8-3.5 8z" fill="#2563eb"/></svg>`;
  function login() {
    return `<div class="version"><i></i>生产环境　/　v3.8.0</div><form id="login">${brand()}<h1>登录项目工作区</h1><input type="hidden" name="role" value="pm">${creds("lu.yiming")}${submit("登录")}<small>快捷填充角色</small><div class="row">${btn("pm", ic("people") + "项目经理", "outline on") + btn("dev", ic("box") + "研发负责人", "outline")}</div></form>`;
  }
  function loginAction(a, f) {
    f.elements.account.value = a === "pm" ? "lu.yiming" : "xu.zhiyuan";
    f.elements.role.value = a;
    f.elements.password.value = "demo2026";
    f.querySelectorAll(".outline").forEach((b) => b.classList.toggle("on", b.dataset.act === a));
  }
  const sprint = () => "Sprint " + (24 + space);
  function shell() {
    const dev = params.get("role") === "dev";
    return `<header class="top">${brand()}${switcher()}<span class="sprint">${sprint()}</span><div class="spacer"></div><small><kbd>N</kbd> 新建　<kbd>[</kbd> 折叠</small>${avatar(dev ? "徐知远" : cfg.user)}${logout}</header>
 <aside><small>工作区</small>${nav(0) + nav(1) + nav(2)}<small>分析与回顾</small>${nav(3) + nav(4)}<div class="bottom"><div class="person">${avatar(dev ? "徐知远" : cfg.user)}<div>${dev ? "徐知远" : cfg.user}<p>${dev ? "研发负责人" : cfg.role}</p></div></div>${fold()}</div></aside>`;
  }
  const statusList = fields[1][6].list;
  const openTasks = () => db[1].filter((r) => r[6] !== "已完成");
  const blocked = () => openTasks().filter((r) => r[3] === "P0" && r[6] === "待处理");
  function loadRows(hours = false) {
    const people = [...new Set(db[1].map((r) => r[4]))];
    return (
      people
        .map((x, i) => {
          const n = sum(
              db[1].filter((r) => r[4] === x),
              5,
            ),
            v = n * 5;
          return `<div class="load">${avatar(x)}<span>${esc(x)}</span>${meter(v, v > 80 ? "#dc2626" : "#2563eb")}<small>${hours ? n * 2 + " / 40 h" : n + " SP"}</small></div>`;
        })
        .join("") || "暂无成员分配"
    );
  }
  function home() {
    const total = sum(db[1], 5),
      left = sum(openTasks(), 5),
      rate = total ? Math.round(((total - left) * 100) / total) : 0;
    const data = [0, 0, 0.15, 0.28, 0.46, 0.46, 0.71, 1].map((k) => Math.round(total - (total - left) * k));
    return (
      heading(cfg.spaces[space], newBtn(2), sprint() + "　·　12 月 7 日 – 12 月 18 日　/　第 8 天") +
      `<div class="metrics">${metric("迭代完成率", rate + "%", total - left + " / " + total + " SP", `<svg class="ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" fill="none" stroke="#edf1f7" stroke-width="4"/><circle cx="22" cy="22" r="18" fill="none" stroke="#2563eb" stroke-width="4" pathLength="100" stroke-dasharray="${rate} 100" transform="rotate(-90 22 22)" stroke-linecap="round"/></svg>`) + metric("剩余故事点", left + " <em>SP</em>", openTasks().length + " 个未完成任务") + metric("阻塞任务", blocked().length, "待处理的 P0 任务")}</div>
 <div class="columns"><div>${panel(
   "迭代燃尽图",
   plot(
     data,
     Math.max(4, Math.ceil(total / 4) * 4),
     Array.from({ length: 12 }, (_, i) => "12/" + (7 + i)),
     "burn",
   ),
   '<small class="legend">理想线　<b>实际剩余</b></small>',
 )}</div><div>${panel("成员负载", loadRows(), link(3, "产能"))}</div></div>
 ${panel(
   "优先关注",
   openTasks()
     .sort((a, b) => a[3].localeCompare(b[3]))
     .slice(0, 4)
     .map(
       (r) =>
         `<div class="monitor">${badge(r[3])}<small>${esc(r[0])}</small>${rowBtn(r, "task", esc(r[1]), "titleLink")}${avatar(r[4])}${badge(r[6])}</div>`,
     )
     .join("") || "本轮任务已完成",
   link(2, "全部任务"),
 )}`
    );
  }
  function extra(p) {
    if (p === 3)
      return (
        heading(cfg.pages[p]) +
        panel(sprint() + " · 计划工时", loadRows(true), "<small>每人 40 小时 · 1 SP 折合 2 小时</small>")
      );
    return (
      heading(cfg.pages[p]) +
      `<div class="retro">${[
        ["继续保持", "上线前联合走查，提前发现权限遗漏。", "组件评审由两位成员交叉完成。"],
        ["需要改进", "测试环境排期冲突，联调延后一天。", "需求变更未及时同步验收条件。"],
        ["下一步行动", "高梓 · 建立联调预约日历", "陆一鸣 · 补充迭代验收模板"],
      ]
        .map(([t, ...xs]) => panel(t, xs.map((x) => `<article>${x}</article>`).join("")))
        .join("")}</div>`
    );
  }
  function views(p) {
    return p === 2
      ? [
          ["表格列表", "list"],
          ["敏捷看板", "board"],
        ]
      : null;
  }
  function summary(p) {
    return `<div class="numbers">${p === 2 ? sprint() + "　·　" + sum(db[1], 5) + " SP　·　" + openTasks().length + " 项未完成" : "共 " + db[0].length + " 个项目　/　" + db[0].filter((r) => r[6] === "存在风险" || r[6] === "已延期").length + " 个需关注"}</div>`;
  }
  function cell(p, r, i) {
    if (p === 1 && i === 4) return r[4].split(" ~ ").map(esc).join("<br>");
    if (p === 1 && i === 5) return `<div class="progress">${meter(+r[5])}${esc(r[5])}%</div>`;
    if (p === 2 && i === 3)
      return badge(r[3]) + (blocked().includes(r) ? '<span class="blocking">阻塞</span>' : "");
  }
  function alternate(rows) {
    return `<div class="board">${statusList
      .map((x, i) => {
        const items = rows.filter((r) => r[6] === x);
        return `<section><h3><i class="dot d${i}"></i>${x} <small>${items.length}</small></h3>${items.map((r) => `<article><div class="row">${box(r)}<small>${esc(r[0])}</small>${cell(2, r, 3)}</div>${titleLink(r)}<div class="row">${badge(r[2])}${avatar(r[4])}${esc(r[4])}<small>${r[5]} SP</small></div>${actions(r)}</article>`).join("")}</section>`;
      })
      .join("")}</div>`;
  }
  function quick(p, r) {
    if (p === 1)
      return r[6] === "已结项"
        ? rowBtn(r, "detail", "详情")
        : rowBtn(r, "advance", "推进") + rowBtn(r, "finish", "结项");
    const next = statusList[(statusList.indexOf(r[6]) + 1) % 4];
    return rowBtn(r, "flow", next === "待处理" ? "重新打开" : "转" + next);
  }
  function special(a, id, r) {
    if (a === "task")
      return detail(
        db[1].find((r) => r[0] === id),
        2,
      );
    if (a === "flow") r[6] = statusList[(statusList.indexOf(r[6]) + 1) % 4];
    else {
      r[5] = String(a === "finish" ? 100 : Math.min(100, +r[5] + 10));
      if (+r[5] === 100) r[6] = "已结项";
    }
    update(r[0] + " · " + r[6] + (page === 1 ? " " + r[5] + "%" : ""));
  }
  function normalize(p, a) {
    if (p === 1 && (+a[5] === 100 || a[6] === "已结项")) {
      a[5] = "100";
      a[6] = "已结项";
    }
  }
  function customDetail(p, r) {
    if (p === 2) return false;
    modal(
      "项目详情",
      `<h2>${esc(r[1])}</h2><dl>${fields[0].map((f, i) => `<dt>${f.label}</dt><dd>${esc(r[i])}</dd>`).join("")}</dl>${meter(+r[5])}<h3>里程碑</h3>${["方案评审", "开发联调", "验收交付"].map((x, i) => `<div class="between">${x}${badge(+r[5] >= [20, 70, 100][i] ? "已完成" : "待处理")}</div>`).join("")}`,
      null,
      true,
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
    const toggle = modes
      ? `<div class="toggle">${modes.map(([label, id], i) => btn("mode:" + i, ic(id, 15) + label, !!i === s.alt ? "on" : "")).join("")}</div>`
      : "";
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
      (rows.length
        ? s.alt
          ? `<div class="selectAll">${mark} 全选本页</div>` + alternate(rows)
          : table()
        : '<div class="empty">暂无匹配记录</div>') +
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
        } else {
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
