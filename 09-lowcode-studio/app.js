(() => {
  "use strict";
  const cfg = {
    name: "魔方云低代码平台",
    short: "魔方云",
    slug: "cube",
    user: "许亦航",
    role: "应用架构师",
    spaces: ["企业资产与工单应用", "供应链协同应用", "销售运营应用"],
    pages: [
      "应用运行总览",
      "业务数据表台账",
      "自动化工作流规则",
      "表单字段设计器预览",
      "API 与 Webhook 凭证",
    ],
    tabs: ["运行总览", "资产台账", "自动化规则", "表单设计器", "API 凭证"],
    icons: ["grid", "table", "flow", "form", "key"],
    noun: ["资产", "规则"],
    prefix: ["FA", "WF"],
    drawer: [true, false],
    filters: [
      [2, 3, 6],
      [2, 3, 6],
    ],
    fields: [
      "资产编号|资产名称|资产分类:办公设备,服务器,软件许可,行政固定资产|使用部门:研发中心,产品设计部,行政部,财务部,市场部,客户服务部|保管人|采购原值（¥）:money|资产状态:在用,闲置,维修中,已报废|自定义标签（逗号分隔）:tags",
      "规则编码|流程名称|触发器类型:新增记录时,字段变更时,定时触发,Webhook触发|关联数据表:资产台账,维修工单,采购申请,领用记录,盘点明细|执行动作摘要|今日触发次数:count|启用状态:已启用,已停用,调试中",
    ],
    seed: [
      [
        "FA-2030|ThinkPad X1 商务笔记本|办公设备|市场部|方悦|12999|在用|轻薄本,上海",
        "FA-2029|戴尔 PowerEdge R760|服务器|研发中心|林晋|86500|闲置|机房 A,双路",
        "FA-2028|Figma 团队版年度许可|软件许可|产品设计部|姜妍|15600|在用|云订阅,年度",
        "FA-2027|会议室无线投屏器|行政固定资产|行政部|邓蓉|3299|维修中|东区 301",
        "FA-2026|华为 MateView 显示器|办公设备|财务部|金琦|3999|闲置|4K,杭州",
        "FA-2025|浪潮机架式存储节点|服务器|研发中心|林晋|62000|在用|存储,机房 B",
        "FA-2024|客户联络中心坐席许可|软件许可|客户服务部|黎欣|19800|在用|50 席",
        "FA-2023|佳能彩色复合机|行政固定资产|行政部|陈泽|24600|已报废|西区",
        "FA-2022|Mac Studio 设计主机|办公设备|产品设计部|叶唯|18999|在用|设计,深圳",
        "FA-2021|销售路演扩声系统|行政固定资产|市场部|方悦|8500|闲置|活动设备",
      ],
      [
        "WF-0810|新资产入库通知|新增记录时|资产台账|推送采购群并生成标签|342|已启用",
        "WF-0809|维修超时提醒|定时触发|维修工单|催办超 24 小时工单|48|已启用",
        "WF-0808|领用审批同步|字段变更时|领用记录|更新资产保管人|214|已启用",
        "WF-0807|供应商回执解析|Webhook触发|采购申请|写入到货批次|16|调试中",
        "WF-0806|折旧月报归档|定时触发|资产台账|汇总并投递至财务邮箱|0|已停用",
        "WF-0805|库存差异复核|新增记录时|盘点明细|分配复核任务|166|已启用",
        "WF-0804|验收完成回调|Webhook触发|维修工单|同步结算系统|95|已启用",
        "WF-0803|归还设备自动入库|字段变更时|领用记录|释放占用库存|211|已启用",
        "WF-0802|大额采购加签|新增记录时|采购申请|追加总经理审批|12|已启用",
        "WF-0801|软件到期提醒|定时触发|资产台账|提前三十天发送提醒|180|已启用",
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
  const defaultPage = 1,
    logo = `<svg width="34" height="36" viewBox="0 0 34 36"><path fill="#7c3aed" d="m17 1 16 8-16 8L1 9z"/><path fill="#a38afa" d="m1 12 15 8v15L1 27z"/><path fill="#06b6d4" d="m19 20 14-8v15l-14 8z"/></svg>`;
  function login() {
    const cubes = [
      [165, 54],
      [86, 98],
      [244, 98],
      [165, 142],
      [86, 186],
      [244, 186],
      [165, 230],
    ];
    return `<section class="canvas">${brand()}<div><h1>搭出你的<br>业务应用</h1><svg viewBox="0 0 365 340">${cubes.map(([x, y], i) => `<g transform="translate(${x},${y - (i === 3 ? 29 : 0)})" fill="${["#dbcaff", "#b59aff", "#65e5fa", "#fff", "#e0d3ff", "#a997ff", "#68ecfc"][i]}"><path d="M0-42 72-3 0 36-72-3z"/><path d="M-72 3 0 42v50l-72-39z" opacity=".58"/><path d="M6 41 72 3v50L6 90z" opacity=".85"/>${i === 3 ? '<path fill="#7c3aed" d="M-29-4 0-20 29-4 0 12z"/>' : ""}</g>`).join("")}</svg></div></section>
 <div class="signin"><form id="login"><h2>登录魔方云</h2><label>工作区<select name="env"><option value="prod">生产环境</option><option value="sandbox">沙箱环境</option></select></label>${creds("developer")}${submit("开发者登录")}${btn("try", ic("bolt") + "一键体验架构师账号", "outline submit")}</form></div>`;
  }
  function loginAction(a, f) {
    if (a === "try") location.href = "./index.html?role=architect&env=" + f.elements.env.value;
  }
  function shell() {
    return `<header class="top">${brand()}${switcher()}<small>${params.get("env") === "sandbox" ? "沙箱环境" : "生产环境"}</small><div class="spacer"></div>${btn("release", ic("bolt") + "发布应用", "primary")}<span class="account" title="${params.get("role") === "architect" ? cfg.role : "开发者"}">${avatar(cfg.user)}</span>${logout}</header>
 <aside>${group(0, "应用", [0, 4]) + group(1, "数据表", [1, 3]) + group(2, "自动化流程", [2])}<div class="bottom">${fold()}</div></aside>`;
  }
  const count = () => sum(db[1], 5);
  function spark(i) {
    const data = [
      [2, 3, 3, 5, 4, 6, 5, 8, 7, 9, 8, 10],
      [2, 4, 3, 6, 7, 5, 8, 9, 7, 8, 10, 11],
      [4, 3, 6, 4, 8, 7, 10, 9, 7, 9, 8, 10],
    ][i];
    return `<svg class="spark" viewBox="0 0 84 36" aria-hidden="true">${data.map((v, k) => `<rect x="${7 * k}" y="${36 - v * 3}" width="4.8" height="${v * 3}" rx="1.5" fill="currentColor" opacity="${0.34 + k * 0.055}"/>`).join("")}</svg>`;
  }
  function home() {
    const today = count();
    const activity = [
      ["企业资产与工单", 96],
      ["客户线索管理", 84],
      ["采购与供应链", 70],
      ["合同管理", 58],
      ["会议室预约", 35],
    ];
    return (
      heading(cfg.pages[0], newBtn(2), "应用中心　/　" + cfg.spaces[space]) +
      `<div class="metrics">${[
        ["运行中应用数", 12, "本月新增 2 个", "grid"],
        ["数据表总记录数", number(86402 + db[0].length), "共 48 张数据表", "table"],
        [
          "今日流程触发次数",
          number(today),
          db[1].filter((r) => r[6] === "已启用").length + " 条启用中",
          "flow",
        ],
      ]
        .map(([l, n, s, id], i) => metric(l, n, s, `<i class="mod m${i}">${ic(id, 22)}</i>${spark(i)}`))
        .join("")}</div>
 <div class="columns"><div>${panel("自动化触发趋势", plot([720, 1020, 880, 1210, 970, 1140, today], Math.max(1600, Math.ceil(today / 400) * 400), days, "line"), "<small>近 7 日 · 次</small>")}</div><div>${panel("应用活跃度排行", activity.map(([name, n], i) => `<div class="rank"><i class="mod m${i}">${ic(cfg.icons[i])}</i><div><div class="between">${name}<strong>${n}%</strong></div>${meter(n, ["#7c3aed", "#06b6d4", "#10b981", "#f59e0b", "#f43f5e"][i])}</div></div>`).join(""))}</div></div>
 ${panel(
   "工作流监控",
   db[1]
     .slice(0, 4)
     .map(
       (r) =>
         `<div class="monitor">${ic("flow")}${rowBtn(r, "readRule", esc(r[1]), "titleLink")}<small>${esc(r[2])}</small>${badge(r[6])}<b>${number(r[5])} 次</b></div>`,
     )
     .join("") || "暂无规则",
   link(2, "管理规则"),
 )}`
    );
  }
  function extra(p) {
    const fs = fields[0],
      f = fs[fieldIndex];
    if (p === 4)
      return (
        heading(cfg.pages[4]) +
        panel(
          cfg.spaces[space] + " · 开发凭证",
          `<dl><dt>App ID</dt><dd>cube_demo_00${space + 1}</dd><dt>App Secret</dt><dd>••••••••••••••••</dd><dt>Webhook</dt><dd>/mock/events/workorder</dd><dt>接口范围</dt><dd>资产台账 · 读取，维修工单 · 写入</dd></dl>`,
          "本地演示",
        )
      );
    return (
      heading(cfg.pages[3]) +
      `<div class="columns"><div>${panel("资产信息表单", fs.map((x, i) => btn("field:" + i, ic(x.list ? "down" : "form") + x.label + `<small>${x.list ? "单选" : i === 5 ? "货币" : "文本"}</small>`, "field " + (i === fieldIndex ? "on" : ""))).join(""), "点击字段查看属性")}</div><div>${panel("字段属性", `<dl><dt>显示名称</dt><dd>${f.label}</dd><dt>字段标识</dt><dd>asset_0${fieldIndex + 1}</dd><dt>类型</dt><dd>${f.list ? "单选" : fieldIndex === 5 ? "货币 · 人民币" : "单行文本"}</dd><dt>是否必填</dt><dd>${fieldIndex === 7 ? "否" : "是"}</dd>${f.list ? `<dt>可选项</dt><dd>${f.list.join(" / ")}</dd>` : ""}</dl>`)}</div></div>`
    );
  }
  function views(p) {
    return p === 1
      ? [
          ["表格", "table"],
          ["卡片画廊", "grid"],
        ]
      : null;
  }
  function summary(p) {
    return `<div class="numbers">${p === 1 ? "资产台账　·　采购原值合计　<b>¥ " + number(sum(db[0], 5)) + "</b>" : "今日触发　<b>" + number(count()) + "</b> 次"}</div>`;
  }
  const tags = (r) =>
    `<div class="tags">${r[7]
      .split(/[,，]/)
      .filter(Boolean)
      .map((t) => `<small>${esc(t)}</small>`)
      .join("")}</div>`;
  function cell(p, r, i) {
    if (p === 1 && i === 1) return titleLink(r) + tags(r);
    if (i === 5) return (p === 1 ? "¥ " : "") + number(r[i]);
    if (p === 2 && i === 6)
      return `<button role="switch" type="button" aria-label="切换${esc(r[1])}" aria-checked="${r[6] === "已启用"}" data-act="toggle:${esc(r[0])}"><i></i>${r[6]}</button>`;
  }
  function alternate(rows) {
    return `<div class="gallery">${rows.map((r) => `<article><div class="between">${box(r)}<small>${esc(r[0])}</small>${badge(r[6])}</div><h3>${ic("box", 22)}${titleLink(r)}</h3>${tags(r)}<p>${esc(r[2])}　·　${esc(r[3])}　·　${esc(r[4])}</p><strong>¥ ${number(r[5])}</strong>${actions(r)}</article>`).join("")}</div>`;
  }
  function quick(p, r) {
    if (p === 2) return rowBtn(r, "test", "模拟触发测试");
    if (r[6] === "已报废") return rowBtn(r, "detail", "详情");
    return (
      (r[6] === "闲置" ? rowBtn(r, "take", "领用") : rowBtn(r, "return", "归还")) +
      (r[6] === "维修中" ? "" : rowBtn(r, "repair", "报修"))
    );
  }
  function special(a, id, r) {
    if (a === "release") return toast(cfg.spaces[space] + " · 模拟发布成功");
    if (a === "field") {
      fieldIndex = +id;
      return render();
    }
    if (a === "readRule")
      return detail(
        db[1].find((r) => r[0] === id),
        2,
      );
    if (a === "test") {
      r[5] = String(+r[5] + 1);
      return update("模拟执行成功 · " + r[4] + " · 今日第 " + r[5] + " 次");
    }
    r[6] =
      a === "toggle"
        ? r[6] === "已启用"
          ? "已停用"
          : "已启用"
        : { take: "在用", return: "闲置", repair: "维修中" }[a];
    update(r[0] + " · " + r[6]);
  }
  function normalize() {}
  function customDetail() {
    return false;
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
