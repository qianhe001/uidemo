(function () {
  "use strict";
  const cfg = {
    id: "horizon",
    brand: "云核 ERP",
    sub: "业财一体化平台",
    name: "林致远",
    role: "财务总监",
    org: "华东制造集团",
    pages: ["经营驾驶舱", "采购订单管理", "总账凭证管理", "成本中心分析", "系统账套设置"],
    icons: ["home", "cart", "book", "chart", "settings"],
    groups: ["工作台", "采购管理", "财务管理", "经营分析", "系统管理"],
    prefs: [
      ["本位币", "人民币 CNY", "美元 USD"],
      ["记账方式", "审核后手动过账", "审核后自动过账"],
      ["财务年度起始月", "1 月", "4 月", "7 月"],
    ],
    tables: [
      {
        noun: "采购订单",
        labels: ["订单号", "供应商", "物料类目", "采购金额（¥）", "预计交期", "审批状态"],
        types: [
          "text",
          "text",
          ["原材料", "电子元件", "包装材料", "机械部件", "办公用品"],
          "money",
          "date",
          ["待审批", "已批准", "执行中", "已入库"],
        ],
        filters: [2, 5],
        drawer: true,
        rows: [
          ["PO-2612-010", "苏州恒远精密工业有限公司", "机械部件", 286500, "2026-12-22", "待审批"],
          ["PO-2612-009", "上海瀚芯电子科技有限公司", "电子元件", 153280, "2026-12-20", "执行中"],
          ["PO-2612-008", "宁波金源新材料有限公司", "原材料", 425600, "2026-12-18", "已批准"],
          ["PO-2612-007", "嘉兴绿洲包装有限公司", "包装材料", 35800, "2026-12-16", "待审批"],
          ["PO-2612-006", "无锡博锐传动科技有限公司", "机械部件", 196400, "2026-12-12", "已入库"],
          ["PO-2612-005", "杭州信捷自动化有限公司", "电子元件", 85120.5, "2026-12-19", "已批准"],
          ["PO-2612-004", "合肥远达金属制品有限公司", "原材料", 364900, "2026-12-24", "待审批"],
          ["PO-2612-003", "南京文汇办公用品有限公司", "办公用品", 5928, "2026-12-09", "已入库"],
          ["PO-2612-002", "常州启辰机电有限公司", "机械部件", 98000, "2026-12-15", "执行中"],
          ["PO-2612-001", "上海恒益塑业有限公司", "原材料", 168320, "2026-12-08", "已入库"],
        ],
      },
      {
        noun: "凭证",
        labels: ["凭证字号", "会计期间", "业务摘要", "借方金额（¥）", "制单人", "过账状态"],
        types: ["text", "month", "text", "money", "text", ["草稿", "已审核", "已过账"]],
        filters: [1, 5],
        rows: [
          ["记-202612-006", "2026-12", "结转一车间生产成本", 326800, "陈晓琳", "草稿"],
          ["记-202612-005", "2026-12", "收到华北区域销售回款", 685000, "赵明", "已审核"],
          ["记-202612-004", "2026-12", "计提生产设备折旧", 124500, "王文静", "草稿"],
          ["记-202612-003", "2026-12", "支付供应商材料采购款", 256200, "陈晓琳", "草稿"],
          ["记-202612-002", "2026-12", "研发中心差旅费报销", 8650.4, "李婷", "已过账"],
          ["记-202612-001", "2026-12", "确认华东区产品销售收入", 569200, "赵明", "草稿"],
          ["记-202611-084", "2026-11", "分摊厂房租赁费用", 98000, "李婷", "已过账"],
          ["记-202611-083", "2026-11", "支付物流运输服务费", 36800, "陈晓琳", "已审核"],
          ["记-202611-082", "2026-11", "结算职工薪酬及福利", 758200, "王文静", "已过账"],
          ["记-202611-081", "2026-11", "结转月末库存商品成本", 524800, "赵明", "已过账"],
        ],
      },
    ],
  };

  const $ = (q, root = document) => root.querySelector(q),
    all = (q, root = document) => [...root.querySelectorAll(q)];
  const escapeMap = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => escapeMap[c]);
  const paths = {
    home: "M3 10 12 3l9 7v10H15v-7H9v7H3Z",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    cart: "M2 3h3l3 13h11l3-10H6M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0",
    book: "M6 3h13v18H6q-3 0-3-3V6q0-3 3-3ZM3 18q0-3 3-3h13M8 7h7m-7 4h5",
    chart: "M3 3v18h18M7 16v-4m6 4V5m6 11V9",
    settings:
      "M10 2h4l.7 2.6 2 .9 2.5-1.1 2.1 3.5-2 2.1v4l2 2.1-2.1 3.5-2.5-1.1-2 .9L14 22h-4l-.7-2.6-2-.9-2.5 1.1-2.1-3.5 2-2.1v-4l-2-2.1 2.1-3.5 2.5 1.1 2-.9ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
    box: "M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4",
    people: "M16 21v-2a6 5 0 0 0-6-5H8a6 5 0 0 0-6 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M17 4q5 4 0 7m1 4q4 1 4 6",
    truck: "M5 18H2V5h13v13H9M15 9h4l3 5v4h-2M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0m11 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
    monitor: "M2 4h20v13H2zM12 17v4m-5 0h10M5 11h4l2-4 3 7 2-3h3",
    list: "M9 5H4v16h16V5h-5M9 3h6v4H9zm-1 9h8m-8 4h6",
    chip: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3",
    pulse: "M2 12h5l3-9 5 18 3-9 3-1",
    calendar: "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m4 0h3M7 17h2",
    down: "M6 9l6 6 6-6",
    right: "M9 6l6 6-6 6",
    left: "M15 6l-6 6 6 6",
    x: "M6 6l12 12M18 6 6 18",
    plus: "M4 12h16M12 4v16",
    search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0M16 16l5 5",
    bell: "M4 17h16l-2-4V9a6 6 0 1 0-12 0v4ZM10 21q2 2 4 0M12 2v1",
    fold: "M3 4h18v16H3zM9 4v16m7-11-3 3 3 3",
    logout: "M10 4H4v16h6M9 12h12m-5-5 5 5-5 5",
    refresh: "M20 10A8.2 8.2 0 1 0 20 15M20 4v6h-6",
    trash: "M3 6h18M5 6l1 15h12l1-15m-9 5v6m4-6v6M9 6V3h6v3",
    edit: "M14 5l5 5M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1Z",
    eye: "M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    lock: "M4 10h16v11H4zM7 10V7a5 5 0 0 1 10 0v3m-5 4v3",
    user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21v-1a8 6 0 0 1 16 0v1",
    building: "M3 21h18M5 21V3h10v18m0-12h5v12M9 7h2m-2 4h2m-2 4h2",
    arrow: "M3 12h18m-6-6 6 6-6 6",
    up: "M5 16 16 5M7 5h9v9",
    warn: "M12 3 2 21h20ZM12 10v4m0 3v.5",
    money: "M8 7l4 5 4-5m-8 5h8m-8 3h8m-4-3v6M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
    check: "M4 12l5 5L20 6",
    clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",
    factory: "M3 21V9l6 4V9l6 4 1-10h4l1 18ZM7 17h1m3 0h1m3 0h1",
    more: "M5 12h.1m6.9 0h.1m6.9 0h.1",
  };
  const icon = (name, size = 18) =>
    `<svg class="icon i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name === "more" ? 4 : 1.75}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  const btn = (action, label, cls = "", title = "") =>
    `<button type="button" class="${cls}" data-action="${action}" ${title ? `title="${esc(title)}" aria-label="${esc(title)}"` : ""}>${label}</button>`;
  const ib = (act, key, title) => btn(act, icon(key), "iconbtn", title);
  const opts = (arr, value) =>
    arr.map((x) => `<option ${x === value ? "selected" : ""}>${esc(x)}</option>`).join("");
  function write(key, value, session = false) {
    try {
      let storage = session ? sessionStorage : localStorage;
      if (value === null) storage.removeItem(cfg.id + key);
      else storage.setItem(cfg.id + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
  function read(key, defaultValue, session = false) {
    try {
      return JSON.parse((session ? sessionStorage : localStorage).getItem(cfg.id + key)) ?? defaultValue;
    } catch {
      return defaultValue;
    }
  }
  function toast(text) {
    let box = $("#toast");
    box.textContent = text;
    box.hidden = false;
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => (box.hidden = true), 2400);
  }
  all("[data-icon]").forEach((e) => (e.innerHTML = icon(e.dataset.icon)));
  if ($("#login")) {
    const form = $("#login"),
      modeButtons = all("[data-mode]");
    function setMode(mode) {
      modeButtons.forEach((b) => {
        b.classList.toggle("chosen", b.dataset.mode === mode);
      });
      all("fieldset").forEach((f) => (f.hidden = f.disabled = f.id !== mode));
      $("#loginError").textContent = "";
      $("#submit").innerHTML = $("#" + mode).dataset.submit + icon("arrow");
    }
    for (const b of modeButtons) b.onclick = () => setMode(b.dataset.mode);
    $("#reveal").onclick = () => {
      let p = form.elements.password;
      p.type = p.type === "text" ? "password" : "text";
      $("#reveal").title = p.type === "text" ? "显示密码" : "隐藏密码";
      $("#reveal").classList.toggle("chosen", p.type === "text");
    };

    form.onsubmit = (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (Object.values(data).some((v) => !v.trim()) || (data.pin && data.pin !== "628361")) {
        $("#loginError").textContent = "请检查登录信息或重新获取验证码";
        return;
      }
      const session = {
        org: data.org.trim(),
        user: data.account || data.mobile || data.team || cfg.name,
        team: data.team,
      };
      write("auth", session, true);
      location.href = "index.html" + (session.org !== cfg.org ? "?org=" + encodeURIComponent(session.org) : "");
    };
    setMode("passwordMode");
    return;
  }

  const { pages, groups, tables, icons } = cfg;
  const org = new URLSearchParams(location.search).get("org") || read("auth", {}, true).org || cfg.org;
  const identity = read("auth", {}, true).team;
  if (identity && cfg.id === "horizon") [cfg.name, cfg.role] = identity.split(" · ");
  const key = ":" + org + ":";
  const prefs = read(
    key + "prefs",
    cfg.prefs.map((p) => p[1]),
  );

  const tabs = [0],
    closed = new Set();
  let current = 0,
    domain = 0,
    fold = innerWidth < 1020,
    period = 0,
    analysisPeriod = 0;
  const main = $("#main"),
    pop = $("#pop"),
    dialog = $("dialog");
  const fresh = () => ({ q: "", filters: {}, page: 1, limit: 8, selection: new Set() });
  for (const [n, t] of tables.entries()) {
    t.rows = read(key + n, t.rows);
    t.status ??= t.labels.length - 1;
    t.state = fresh();
    t.rows.forEach((row) => normalize(t, row));
  }
  function persist(t, message) {
    toast(write(key + tables.indexOf(t), t.rows) ? message : message + "（仅本次页面有效）");
  }
  const jump = (p, text = pages[p], cls = "link") => btn("go:" + p, text, cls);
  const entry = (p) =>
    btn(
      "go:" + p,
      icon(icons[p], 19) + `<span>${pages[p]}</span>`,
      "entry " + (current === p ? "active" : ""),
      pages[p],
    );
  function tree(n, label, items, ico) {
    const active = items.includes(current);
    return `<section class="branch ${closed.has(n) ? "closed" : ""} ${active ? "here" : ""}">${btn("branch:" + n, icon(ico, 19) + `<span>${label}</span>` + icon("down", 15), "parent", label)}<div>${items.map(entry).join("")}</div></section>`;
  }
  const foldButton = () =>
    btn("fold", icon("fold", 19) + "<span>收起菜单</span>", "fold", fold ? "展开菜单" : "收起菜单");
  function chromeUI() {
    document.body.classList.toggle("compact", fold);
    $("#account").innerHTML =
      `<span class="org">${icon("building", 17)}${esc(org)}</span>${ib("notice", "bell", "消息通知")}${btn("account", `<b>${cfg.name[0]}</b><span>${cfg.name}</span>${icon("down", 14)}`, "user")}`;
    renderNav();
    $("#tabs").innerHTML = tabs
      .map(
        (p) =>
          `<div class="tab ${current === p ? "active" : ""}">${btn("go:" + p, (p === 0 ? icon(icons[p], 16) : "") + pages[p])}${p ? ib("close:" + p, "x", "关闭" + pages[p]) : ""}</div>`,
      )
      .join("");
    $("#tools").innerHTML = ib("refresh", "refresh", "刷新当前页签") + ib("tools", "down", "页签操作");
    $("#tabs .active").scrollIntoView({ block: "nearest", inline: "nearest" });
    document.title = pages[current] + " · " + cfg.brand;
  }
  function openPage(p, reset = false) {
    if (!tabs.includes(p)) tabs.push(p);
    current = p;
    if (reset && [1, 2].includes(p)) tables[p - 1].state = fresh();
    activateDomain(p);
    if (innerWidth <= 760) fold = true;
    chromeUI();
    draw();
    main.scrollTop = 0;
  }
  function draw() {
    main.innerHTML =
      current === 0
        ? dashboard()
        : current === 4
          ? settings()
          : [1, 2].includes(current)
            ? listView(tables[current - 1])
            : analysisView();
    if ($("#query")) {
      const t = tables[current - 1];
      $("#query").onsubmit = (e) => {
        e.preventDefault();
        filter(t);
      };
      $("#query").onchange = (e) => {
        if (e.target.tagName === "SELECT" || !e.target.value) filter(t);
      };
      renderRows(t);
    }
    if ($("#prefs"))
      $("#prefs").onsubmit = (e) => {
        e.preventDefault();
        prefs.splice(0, prefs.length, ...new FormData(e.target).values());
        renderNav();
        toast(write(key + "prefs", prefs) ? "设置已保存" : "设置仅在本次页面有效");
      };
  }
  function popup(anchor, html, left = false) {
    pop.innerHTML = html;
    pop.hidden = false;
    const r = anchor.getBoundingClientRect();
    pop.style.top = r.bottom + 6 + "px";
    pop.style.left =
      Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, left ? r.left : r.right - pop.offsetWidth)) + "px";
  }
  function globalSearch() {
    const q = $("#global").value.trim().toLowerCase();
    let items = pages
      .map((name, p) => (name.toLowerCase().includes(q) ? jump(p, icon(icons[p]) + name, "") : ""))
      .join("");
    if (q)
      tables.forEach(
        (t, i) =>
          (items += t.rows
            .map((r, k) =>
              r.join(" ").toLowerCase().includes(q)
                ? btn(`found:${i + 1}:${k}`, esc(r[0] + " · " + r[i ? 2 : 1]))
                : "",
            )
            .join("")),
      );
    popup($("#global"), items || "<p>暂无匹配结果</p>", true);
  }
  if ($("#global")) {
    $("#global").onfocus = $("#global").oninput = globalSearch;
    $("#global").onkeydown = (e) => {
      if (e.key === "Enter" && !pop.hidden) {
        e.preventDefault();
        $("#global").blur();
        $("button", pop)?.click();
      }
    };
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      pop.hidden = true;
      $("#global")?.blur();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && $("#global") && !dialog.open) {
      e.preventDefault();
      $("#global").focus();
    }
  });
  $("#tabs").onwheel = (e) => {
    if (e.deltaY) {
      e.preventDefault();
      $("#tabs").scrollLeft += e.deltaY;
    }
  };
  window.addEventListener("resize", () => (pop.hidden = true));
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-action]");
    if (e.target.closest(".global")) return;
    pop.hidden = true;
    if (!b) return;
    const [act, arg, arg2] = b.dataset.action.split(":"),
      p = Number(arg),
      k = Number(arg2),
      t = tables[current - 1];
    switch (act) {
      case "go":
        openPage(p);
        break;
      case "close": {
        const i = tabs.indexOf(p);
        if (i < 1) return;
        tabs.splice(i, 1);
        if (current === p) openPage(tabs[i] ?? tabs[i - 1]);
        else chromeUI();
        break;
      }
      case "other":
        tabs.splice(1);
        if (current) tabs.push(current);
        chromeUI();
        break;
      case "all":
        tabs.splice(1);
        openPage(0);
        break;
      case "tools":
        popup(
          b,
          btn("refresh", icon("refresh", 16) + "刷新当前页签") + btn("other", "关闭其他") + btn("all", "关闭全部"),
        );
        break;
      case "refresh":
        if (current === 0) period = 0;
        if (current === 3 || current === 5) analysisPeriod = 0;
        openPage(current, true);
        toast("当前页签已刷新");
        break;
      case "fold":
        fold = !fold;
        chromeUI();
        break;
      case "branch":
        if (closed.has(p)) closed.delete(p);
        else closed.add(p);
        renderNav();
        break;

      case "account":
        popup(
          b,
          `<p>${cfg.name} · ${cfg.role}</p>` +
            jump(4, icon("settings") + pages[4], "") +
            btn("exit", icon("logout") + "退出登录"),
        );
        break;
      case "exit":
        write("auth", null, true);
        location.href = "login.html";
        break;
      case "notice":
        popup(b, "<p>业务通知</p>" + notifications());
        break;
      case "found":
        openPage(p, true);
        details(tables[p - 1], k);
        break;
      case "shortcut":
        openPage(p);
        edit(tables[p - 1]);
        break;
      case "period":
        period = p;
        draw();
        break;
      case "analysis":
        analysisPeriod = p;
        draw();
        break;
      case "restore":
        draw();
        toast("已恢复上次保存的设置");
        break;
      case "reset":
        t.state = fresh();
        draw();
        break;
      case "page":
        t.state.page = p;
        renderRows(t);
        break;
      case "new":
        edit(t);
        break;
      case "edit":
        edit(t, p);
        break;
      case "detail":
        details(t, p);
        break;
      case "del":
        removeRows(t, [p]);
        break;
      case "batch":
        removeRows(t, [...t.state.selection]);
        break;
      case "quick":
        quick(t, p);
        break;
      case "dismiss":
        dialog.close();
        break;
    }
  });

  const num = (n) => Number(n).toLocaleString("zh-CN");
  const cash = (n) => Number(n).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const tone = (v) =>
    ["正常", "已过账", "已入库", "已完工", "运行中", "正常合作", "已批准"].includes(v)
      ? "good"
      : ["故障", "已冻结", "缺货", "紧急"].includes(v)
        ? "bad"
        : ["低库存预警", "待审批", "考察中", "高", "维保中", "质检中"].includes(v)
          ? "amber"
          : ["草稿", "待机", "普通", "待排产"].includes(v)
            ? "dim"
            : "blue";
  const badge = (v) => `<span class="badge ${tone(v)}">${esc(v)}</span>`;
  const progress = (n, max) => `<div class="progress"><i style="width:${(n / max) * 100}%"></i></div>`;
  function valueAt(t, r, j) {
    if (j === t.status || t.labels[j] === "优先级") return badge(r[j]);
    if (t.types[j] === "money") return cash(r[j]);

    return typeof r[j] === "number" ? num(r[j]) : esc(r[j]);
  }
  function listView(t) {
    const { state, filters, labels, noun, rows, types } = t;
    return `<div class="title"><h1>${pages[current]}</h1>${btn("new", icon("plus") + "新增" + noun, "primary")}</div>
<form id="query" class="panel"><span class="input">${icon("search")}<input type="search" aria-label="关键词" name="q" placeholder="搜索${labels[0]}、${labels[noun === "凭证" ? 2 : 1]}…" value="${esc(state.q)}"></span>
${filters.map((j) => `<select aria-label="${labels[j]}" name="${j}"><option value="">全部${labels[j]}</option>${opts(Array.isArray(types[j]) ? types[j] : [...new Set(rows.map((r) => r[j]))], state.filters[j])}</select>`).join("")}
<button class="primary">查询</button>${btn("reset", "重置", "outline")}</form>
<section class="panel records"><div class="heading"><h2>${noun}列表 <small id="count"></small></h2><span id="selected"></span>${btn("batch", icon("trash", 16) + "批量删除", "outline danger")}</div><div id="results"></div></section>`;
  }
  function filter(t) {
    const data = new FormData($("#query"));
    t.state.q = data.get("q").trim();
    t.filters.forEach((j) => (t.state.filters[j] = data.get(String(j))));
    t.state.page = 1;
    t.state.selection.clear();
    renderRows(t);
  }
  function renderRows(t) {
    const { state: s, labels, filters, rows } = t;
    const indices = rows
      .map((_, i) => i)
      .filter(
        (i) =>
          rows[i].join(" ").toLowerCase().includes(s.q.toLowerCase()) &&
          filters.every((j) => !s.filters[j] || s.filters[j] === rows[i][j]),
      );
    const total = indices.length,
      last = Math.ceil(total / s.limit) || 1;
    s.page = Math.min(s.page, last);
    const visible = indices.slice((s.page - 1) * s.limit, s.page * s.limit);
    $("#count").textContent = total + " 条";
    $("#results").innerHTML =
      `<div class="scroll"><table><thead><tr><th><input type="checkbox" id="every" aria-label="全选本页"></th>${labels.map((v, j) => `<th class="${t.types[j] === "money" ? "numeric" : ""}">${v}</th>`).join("")}<th class="actions">操作</th></tr></thead>
 <tbody>${visible
   .map((i) => {
     const r = rows[i],
       next = quickLabel(t, r);
     return `<tr><td><input type="checkbox" aria-label="选择 ${esc(r[0])}" value="${i}" ${s.selection.has(i) ? "checked" : ""}></td>
 ${r.map((_, j) => `<td class="${t.types[j] === "money" ? "numeric" : ""}">${j === 0 ? btn("detail:" + i, esc(r[0]), "link", "查看详情") : valueAt(t, r, j)}</td>`).join("")}
 <td class="actions"><div>${next ? btn("quick:" + i, next, "link") : btn("detail:" + i, "详情", "link")}${ib("edit:" + i, "edit", "编辑")}${ib("del:" + i, "trash", "删除")}</div></td></tr>`;
   })
   .join("")}</tbody></table>${total ? "" : '<div class="empty">没有匹配的记录</div>'}</div>
 <footer class="pagination">共 ${total} 条<select id="limit" aria-label="每页条数">${[5, 8, 10, 20].map((n) => `<option value="${n}" ${n === s.limit ? "selected" : ""}>${n} 条/页</option>`).join("")}</select>
 ${ib("page:" + (s.page - 1), "left", "上一页")}${Array.from({ length: last }, (_, j) => btn("page:" + (j + 1), j + 1, s.page === j + 1 ? "primary" : "outline")).join("")}${ib("page:" + (s.page + 1), "right", "下一页")}</footer>`;
    $('[title="上一页"]').disabled = s.page === 1;
    $('[title="下一页"]').disabled = s.page === last;
    $("#limit").onchange = (e) => {
      s.limit = +e.target.value;
      s.page = 1;
      renderRows(t);
    };
    const every = $("#every"),
      checks = all("tbody input");
    function update() {
      let count = 0;
      checks.forEach((c) => {
        c.checked = s.selection.has(+c.value);
        count += +c.checked;
        c.closest("tr").classList.toggle("marked", c.checked);
      });
      every.checked = count > 0 && count === checks.length;
      every.indeterminate = count > 0 && !every.checked;
      every.disabled = !checks.length;
      $("#selected").textContent = s.selection.size ? `已选 ${s.selection.size} 条` : "";
      $("[data-action=batch]").disabled = !s.selection.size;
    }
    $("#results").onchange = (e) => {
      const c = e.target;
      if (c.type !== "checkbox") return;
      for (let i of c === every ? visible : [+c.value]) {
        if (c.checked) s.selection.add(i);
        else s.selection.delete(i);
      }
      update();
    };
    update();
  }
  function modal(title, body, onSave, submit = "保存", style = "") {
    dialog.className = style;
    dialog.innerHTML = `<form><div class="heading"><h2 id="dialogTitle">${title}</h2>${ib("dismiss", "x", "关闭")}</div><div class="body">${body}<p id="error" role="alert"></p></div><footer>${btn("dismiss", onSave ? "取消" : "关闭", "outline")}${onSave ? `<button class="primary">${submit}</button>` : ""}</footer></form>`;
    $("form", dialog).onsubmit = (e) => {
      e.preventDefault();
      if (!onSave) return;
      const err = onSave(Object.fromEntries(new FormData(e.target)));
      if (err) $("#error").textContent = err;
      else dialog.close();
    };
    dialog.showModal();
  }
  function details(t, i) {
    const r = t.rows[i];
    modal(
      t.noun + "详情",
      `<dl>${t.labels.map((l, j) => `<dt>${l}</dt><dd>${valueAt(t, r, j)}</dd>`).join("")}</dl>`,
      null,
      "",
      t.drawer ? "drawer" : "",
    );
  }
  function edit(t, i) {
    const old = t.rows[i];
    const fields = t.types
      .map((typ, j) => {
        if (!typ) return "";
        const val = old?.[j] ?? defaults(t, j);
        const numeric = ["int", "positive", "money"].includes(typ);
        return `<label>${t.labels[j]}<em>*</em>${Array.isArray(typ) ? `<select name="${j}">${opts(typ, val)}</select>` : `<input required name="${j}" type="${numeric ? "number" : typ}" value="${esc(val)}" ${numeric ? `max="9999999999" min="${typ === "int" ? 0 : typ === "positive" ? 1 : 0.01}" step="${typ === "money" ? 0.01 : 1}"` : 'maxlength="48"'}>`}</label>`;
      })
      .join("");
    modal(
      (old ? "编辑" : "新增") + t.noun,
      `<div class="fields">${fields}</div>`,
      (data) => {
        const r = t.types.map((typ, j) =>
          ["int", "positive", "money"].includes(typ) ? Number(data[j]) : data[j]?.trim(),
        );
        if (t.types.some((typ, j) => typ && r[j] === "")) return "请填写所有必填项";
        if (t.rows.some((a, k) => k !== i && a[0].toLowerCase() === r[0].toLowerCase()))
          return t.labels[0] + "已存在";
        const err = validate(t, r);
        if (err) return err;
        normalize(t, r);
        if (old) t.rows[i] = r;
        else {
          t.rows.unshift(r);
          t.state = fresh();
        }
        t.state.selection.clear();
        persist(t, t.noun + (old ? "已更新" : "已新增"));
        draw();
      },
      "保存",
      t.drawer ? "drawer" : "",
    );
  }
  function removeRows(t, ids) {
    modal(
      "确认删除",
      `<p>确定删除${ids.length === 1 ? "「" + esc(t.rows[ids[0]][0]) + "」" : `选中的 ${ids.length} 条${t.noun}`}吗？删除后无法恢复。</p>`,
      () => {
        t.rows = t.rows.filter((_, i) => !ids.includes(i));
        t.state.selection.clear();
        persist(t, `已删除 ${ids.length} 条记录`);
        draw();
      },
      "确认删除",
      "confirm",
    );
  }
  function changed(t, r, message) {
    normalize(t, r);
    persist(t, message);
    draw();
  }
  function settings() {
    return `<div class="title"><h1>${pages[4]}</h1></div><form class="panel prefs" id="prefs"><div class="heading">${icon("settings")}<h2>${esc(org)}</h2></div>${cfg.prefs.map(([label, ...options], j) => `<label>${label}<select name="s${j}">${opts(options, prefs[j])}</select></label>`).join("")}<footer>${btn("restore", "撤销更改", "outline")}<button class="primary">保存设置</button></footer></form>`;
  }

  const domainHome = [0, 1, 2, 3, 4];
  function activateDomain(p) {
    closed.delete(p);
  }
  function renderNav() {
    $("aside").innerHTML = `<div class="menu"><small>主导航</small>${entry(0)}${
      fold
        ? domainHome.slice(1).map(entry).join("")
        : groups
            .slice(1)
            .map((g, j) => tree(j + 1, g, [j + 1], icons[j + 1]))
            .join("")
    }</div>${foldButton()}`;
  }
  function normalize() {}
  function defaults() {
    return "";
  }
  function validate() {}
  function quickLabel(t, r) {
    return { 待审批: "审批", 已批准: "执行", 执行中: "入库", 草稿: "审核", 已审核: "过账" }[r[5]];
  }
  function quick(t, i) {
    const r = t.rows[i],
      states = t.types[5];
    r[5] = r[5] === "草稿" && prefs[1].includes("自动") ? "已过账" : states[states.indexOf(r[5]) + 1];
    changed(t, r, t.noun + "状态更新为" + r[5]);
  }
  function notifications() {
    return (
      jump(1, `待审批采购订单 · ${tables[0].rows.filter((r) => r[5] === "待审批").length} 笔`, "") +
      jump(2, `待审核凭证 · ${pending().length} 笔`, "")
    );
  }
  function pending() {
    return tables[1].rows.filter((r) => r[5] === "草稿");
  }

  const colors = ["#0A6ED1", "#107E3E", "#795CD2", "#E9730C"];
  function spark(points, id, c) {
    const line = points.map((y, j) => [(j * 120) / (points.length - 1), 46 - y]).join(" ");
    return `<svg class="spark" viewBox="0 0 120 50" preserveAspectRatio="none"><defs><linearGradient id="s${id}" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".26"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><polygon points="0,50 ${line} 120,50" fill="url(#s${id})"/><polyline points="${line}" fill="none" stroke="${c}" stroke-linejoin="round" stroke-width="2.2"/></svg>`;
  }
  function metric(title, v, unit, foot, ico, c, series) {
    return `<article class="panel metric" style="--tint:${c}"><label><i>${icon(ico, 18)}</i>${title}</label><strong>${v}<small>${unit}</small></strong><div>${foot}</div>${series ? spark(series, ico, c) : ""}</article>`;
  }
  const trend = (n, label = "较上月", down = false) => `${label} <b class="good">${down ? "↓" : "↑"} ${n}</b>`;
  const more = (p) => jump(p, "查看全部" + icon("right", 14));
  const heading = (title, right = "") => `<div class="heading"><h2>${title}</h2>${right}</div>`;
  const toggle = (options, action = "period") =>
    `<div class="toggle">${options.map((x, i) => btn(action + ":" + i, x, i === (action === "period" ? period : analysisPeriod) ? "on" : "")).join("")}</div>`;
  function preview(p, indices, rows) {
    const t = tables[p - 1];
    return `<div class="scroll"><table><thead><tr>${indices.map((j) => `<th>${t.labels[j]}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${indices.map((j) => `<td>${j === 0 ? btn(`found:${p}:${t.rows.indexOf(r)}`, esc(r[0]), "link") : valueAt(t, r, j)}</td>`).join("")}</tr>`).join("")}</tbody></table>${!rows.length ? '<div class="empty">暂无记录</div>' : ""}</div>`;
  }
  function legend(names, shades) {
    return `<div class="legend">${names.map((x, j) => `<span><i style="background:${shades[j]}"></i>${x}</span>`).join("")}</div>`;
  }
  function bars(labels, a, b, max, shades) {
    const dx = 560 / a.length,
      w = Math.min(22, dx * 0.32);
    return `<svg class="plot" viewBox="0 0 620 224" role="img" aria-label="分组柱状图">${[0, 1, 2, 3, 4].map((n) => `<path d="M48 ${190 - 44 * n}h562" stroke="var(--line)" stroke-dasharray="${n ? "4 4" : "0"}"/><text x="38" y="${195 - 44 * n}" text-anchor="end">${num((max * n) / 4)}</text>`).join("")}${labels.map((label, i) => `<g transform="translate(${48 + (i + 0.5) * dx} 190)"><text y="24" text-anchor="middle">${label}</text>${[a, b].map((array, j) => `<rect x="${j ? 2 : -w - 2}" y="${(-176 * array[i]) / max}" height="${(176 * array[i]) / max}" width="${w}" rx="2" fill="${shades[j]}"><title>${label} · ${num(array[i])}</title></rect>`).join("")}</g>`).join("")}</svg>`;
  }
  function analysisView() {
    const [titles, unit, labels, values, other] = analysisData();
    const series = analysisPeriod ? other : values,
      max = Math.max(...values, ...other) * 1.15;
    return `<div class="title"><h1>${pages[current]}</h1>${toggle(["本月", "上月"], "analysis")}</div><div class="metrics analysis">${titles.map((label, j) => metric(label, num(series[j]), unit, "对比期 " + num((analysisPeriod ? values : other)[j]) + unit, ["chart", "box", "pulse"][j], "var(--accent)")).join("")}</div>
<section class="panel summary">${heading("分项对比 · " + unit, legend(["本月", "上月"], ["var(--accent)", "var(--secondary)"]))}${labels.map((name, i) => `<div class="pair"><b>${name}</b><div>${progress(values[i], max)}${progress(other[i], max)}</div><strong>${num(series[i])} ${unit}</strong></div>`).join("")}</section>`;
  }

  function analysisData() {
    return [
      ["制造中心", "研发中心", "物流中心"],
      "万元",
      ["制造中心", "研发中心", "物流中心", "销售中心", "管理中心"],
      [456, 328, 186, 142, 96],
      [420, 289, 211, 162, 89],
    ];
  }
  function dashboard() {
    const docs = pending(),
      months = period ? ["一季度", "二季度", "三季度", "四季度"] : ["7月", "8月", "9月", "10月", "11月", "12月"];
    const shades = ["#0A6ED1", "#7DC5F6"];
    return `<div class="title"><h1>业财经营驾驶舱</h1><span class="date">${icon("calendar", 16)}2026 年 12 月</span>${btn("shortcut:1", icon("plus") + "新建采购订单", "primary")}</div>
 <div class="metrics">
 ${metric("本季营收", "8,642.50", "万元", trend("12.8%", "同比"), "money", colors[0], [8, 14, 10, 22, 18, 30, 24, 28, 23, 37, 32, 43])}
 ${metric("回款率", "96.8", "%", trend("3.2%", "同比"), "chart", colors[1], [10, 13, 22, 15, 17, 25, 29, 24, 31, 30, 36, 40])}
 ${metric("库存周转天数", "32.5", "天", trend("2.4 天", "环比", true), "box", colors[2], [38, 28, 32, 36, 22, 26, 15, 25, 22, 14, 18, 8])}
 ${metric("经营现金净流量", "1,286.40", "万元", trend("8.6%", "环比"), "book", colors[3], [9, 11, 25, 20, 22, 15, 29, 31, 23, 28, 37, 33, 41])}
 </div>
 <div class="split"><section class="panel">${heading("现金流对比", toggle(["近六个月", "按季度"]))}<div class="chartInfo"><small>单位 · 万元</small>${legend(["现金流入", "现金流出"], shades)}</div>${bars(months, period ? [6840, 8150, 7890, 9180] : [2460, 2910, 2520, 3050, 2670, 3460], period ? [5580, 6750, 6570, 7893.6] : [2100, 2320, 2150, 2510, 2380, 3003.6], period ? 10000 : 4000, shades)}</section>
 <section class="panel docs">${heading(`待审财务单据 <small>${docs.length}</small>`, more(2))}${
   docs
     .slice(0, 4)
     .map((r) =>
       btn(
         "found:2:" + tables[1].rows.indexOf(r),
         `<i>${icon("book", 20)}</i><span>${esc(r[2])}<small>${esc(r[0])}　${esc(r[4])}</small></span><b>¥${num(r[3])}</b>${icon("right", 15)}`,
       ),
     )
     .join("") || '<div class="empty">待审单据已全部处理</div>'
 }</section></div>
 <section class="panel preview">${heading("近期采购订单", more(1))}${preview(1, [0, 1, 2, 3, 4, 5], tables[0].rows.slice(0, 5))}</section>`;
  }

  openPage(0);
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("loaded")));
})();
