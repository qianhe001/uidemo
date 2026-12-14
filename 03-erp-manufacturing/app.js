(function () {
  "use strict";
  const cfg = {
    id: "manufacturing",
    brand: "智造云",
    sub: "MES / ERP",
    name: "周启明",
    role: "生产主管",
    org: "苏州一号智能工厂",
    pages: ["生产监控台", "生产工单管理", "设备点检与台账", "质检不良率分析", "排程班次设置"],
    icons: ["monitor", "list", "chip", "pulse", "calendar"],
    groups: ["生产调度", "设备运维", "质量追溯"],
    prefs: [
      ["默认班次", "白班", "夜班"],
      ["换班时间", "08:00 / 20:00", "07:30 / 19:30", "09:00 / 21:00"],
      ["排程策略", "优先级优先", "交期优先", "产能均衡"],
    ],
    tables: [
      {
        noun: "工单",
        labels: ["工单号", "产线编号", "产品型号", "计划产量", "已完成量", "优先级", "工单状态"],
        types: [
          "text",
          ["A-01", "A-02", "B-01", "B-02", "C-01"],
          "text",
          "positive",
          "int",
          ["普通", "高", "紧急"],
          ["待排产", "生产中", "质检中", "已完工"],
        ],
        filters: [1, 5, 6],
        rows: [
          ["WO-261214-01", "A-01", "伺服驱动器 SD-750", 1200, 864, "紧急", "生产中"],
          ["WO-261214-02", "A-02", "控制主板 PCB-X2", 2000, 1120, "高", "生产中"],
          ["WO-261214-03", "B-01", "精密减速机 RV-40", 600, 600, "普通", "质检中"],
          ["WO-261214-04", "B-02", "传动模组 TM-08", 800, 320, "高", "生产中"],
          ["WO-261214-05", "C-01", "工业控制器 IC-30", 1500, 0, "普通", "待排产"],
          ["WO-261214-06", "A-01", "电源模块 PS-24V", 2200, 0, "高", "待排产"],
          ["WO-261214-07", "B-02", "联轴器 CP-26", 900, 0, "普通", "待排产"],
          ["WO-261213-08", "C-01", "执行器 AT-50", 300, 300, "紧急", "质检中"],
          ["WO-261213-07", "A-02", "传感板 TS-09", 1600, 1600, "高", "已完工"],
          ["WO-261213-06", "B-01", "主轴套筒 ST-35", 680, 680, "普通", "已完工"],
        ],
      },
      {
        noun: "设备",
        labels: ["设备编号", "设备名称", "所属车间", "运行状态", "下次维保日期", "责任工程师"],
        types: [
          "text",
          "text",
          ["精密加工车间", "电子装联车间", "总装车间", "检测车间"],
          ["运行中", "待机", "维保中", "故障"],
          "date",
          "text",
        ],
        filters: [2, 3],
        status: 3,
        rows: [
          ["EQ-A101", "五轴加工中心", "精密加工车间", "运行中", "2026-12-22", "许向东"],
          ["EQ-A102", "数控精密车床", "精密加工车间", "故障", "2026-12-16", "刘洋"],
          ["EQ-B201", "高速贴片机", "电子装联车间", "维保中", "2026-12-14", "王志远"],
          ["EQ-B202", "全自动回流焊炉", "电子装联车间", "运行中", "2026-12-26", "孙林"],
          ["EQ-C301", "六轴装配机器人", "总装车间", "待机", "2026-12-18", "郑凯"],
          ["EQ-D401", "三坐标测量仪", "检测车间", "运行中", "2026-12-20", "何敏"],
          ["EQ-C302", "伺服压装机", "总装车间", "运行中", "2026-12-30", "郑凯"],
          ["EQ-A103", "激光切割机", "精密加工车间", "维保中", "2026-12-15", "许向东"],
          ["EQ-B203", "自动点胶机", "电子装联车间", "运行中", "2026-12-28", "孙林"],
          ["EQ-D402", "光学检测仪", "检测车间", "运行中", "2027-01-06", "何敏"],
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

  const key = ":" + org + ":";
  const prefs = read(
    key + "prefs",
    cfg.prefs.map((p) => p[1]),
  );
  if (identity && cfg.id === "manufacturing") prefs[0] = identity.split(" · ")[1];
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
      `<span class="org">${icon(cfg.id === "manufacturing" ? "factory" : "building", 17)}${esc(org)}</span>${ib("notice", "bell", "消息通知")}${btn("account", `<b>${cfg.name[0]}</b><span>${cfg.name}</span>${icon("down", 14)}`, "user")}`;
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
  document.addEventListener("keydown", (e) => {});
  $("#tabs").onwheel = (e) => {
    if (e.deltaY) {
      e.preventDefault();
      $("#tabs").scrollLeft += e.deltaY;
    }
  };
  window.addEventListener("resize", () => (pop.hidden = true));
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-action]");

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
      case "domain":
        openPage(domainHome[p]);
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
    if (t.labels[j] === "已完成量")
      return `<div class="completion">${num(r[j])} <small>${Math.round((r[j] / r[j - 1]) * 100)}%</small>${progress(r[j], r[j - 1])}</div>`;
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

  const domainHome = [0, 2, 3],
    branches = [[0, 1, 4], [2], [3]];
  function activateDomain(p) {
    domain = branches.findIndex((items) => items.includes(p));
    closed.delete(domain);
  }
  function renderNav() {
    $("#domain").innerHTML = groups
      .map((g, i) => btn("domain:" + i, icon(["grid", "chip", "pulse"][i]) + g, domain === i ? "active" : ""))
      .join("");
    $("aside").innerHTML =
      `<div class="menu"><small>工段导航</small>${fold ? [0, 1, 4, 2, 3].map(entry).join("") : branches.map((items, j) => tree(j, ["生产管理", "设备管理", "质量管理"][j], items, ["factory", "chip", "pulse"][j])).join("")}</div><div class="shift">${icon("clock")} <span>${prefs[0]}　${prefs[1].split(" / ")[prefs[0] === "白班" ? 0 : 1]} – ${prefs[1].split(" / ")[prefs[0] === "白班" ? 1 : 0]}</span></div>${foldButton()}`;
  }
  function normalize() {}
  function defaults(t, j) {
    return t === tables[0] && j === 4 ? 0 : "";
  }
  function validate(t, r) {
    if (t !== tables[0]) return;
    if (r[4] > r[3]) return "已完成量不能超过计划产量";
    if (r[6] === "待排产" && r[4]) return "待排产工单的已完成量应为 0";
    if (["质检中", "已完工"].includes(r[6]) && r[4] !== r[3]) return "进入质检前需完成全部计划产量";
  }
  function quickLabel(t, r) {
    return t === tables[1]
      ? { 故障: "维修", 维保中: "恢复", 待机: "启动", 运行中: "报修" }[r[3]]
      : { 待排产: "开工", 生产中: "报工", 质检中: "完工" }[r[6]];
  }
  function quick(t, i) {
    const r = t.rows[i];
    if (t === tables[1]) {
      r[3] = { 故障: "维保中", 维保中: "运行中", 待机: "运行中", 运行中: "故障" }[r[3]];
      changed(t, r, "设备状态更新为" + r[3]);
      return;
    }
    if (r[6] === "生产中" && r[3] > r[4]) {
      const remain = r[3] - r[4];
      modal(
        "生产报工",
        `<p>${esc(r[0])} · 剩余 ${num(remain)} 件</p><label>本次完成量<input name="qty" type="number" min="1" max="${remain}" value="${remain}" required></label>`,
        (data) => {
          r[4] += Number(data.qty);
          if (r[4] === r[3]) r[6] = "质检中";
          changed(t, r, "报工成功 · " + r[6]);
        },
        "确认报工",
      );
      return;
    }
    r[6] = t.types[6][t.types[6].indexOf(r[6]) + 1];
    changed(t, r, "工单状态更新为" + r[6]);
  }
  function warnings() {
    return tables[1].rows.filter((r) => ["故障", "维保中"].includes(r[3]));
  }
  function notifications() {
    return (
      jump(2, "设备异常与维保 · " + warnings().length + " 台", "") +
      jump(
        1,
        "紧急在制工单 · " + tables[0].rows.filter((r) => r[5] === "紧急" && r[6] === "生产中").length + " 张",
        "",
      )
    );
  }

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
  function breakdown(values, shades, title, amount) {
    const sum = values.reduce((a, v) => a + v[1], 0) || 1;
    let at = 0;
    const segments = values
      .map(([, v], i) => {
        const size = (v * 100) / sum;
        const el = `<circle cx="70" cy="70" r="55" pathLength="100" stroke="${shades[i]}" stroke-dasharray="${Math.max(0, size - 0.65)} 100" stroke-dashoffset="${-at}"/>`;
        at += size;
        return el;
      })
      .join("");
    return `<div class="donut"><div><svg viewBox="0 0 140 140"><g transform="rotate(-90 70 70)" stroke-width="16" fill="none"><circle cx="70" cy="70" r="55" stroke="var(--line)"/>${segments}</g></svg><div><strong>${amount}</strong><small>${title}</small></div></div><section>${values.map(([name, v], i) => `<p><i style="background:${shades[i]}"></i>${name}<b>${v}</b><small>${Math.round((v / sum) * 100)}%</small></p>`).join("")}</section></div>`;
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
      ["加工不良率", "装配不良率", "检测不良率"],
      "%",
      ["加工", "装配", "检测", "包装"],
      [1.6, 1.2, 0.8, 0.4],
      [1.8, 1.5, 0.6, 0.5],
    ];
  }
  function linePlot() {
    const x = ["08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"];
    const target = period
      ? [110, 138, 132, 150, 142, 110, 154, 146, 160, 164, 158, 169, 174]
      : [90, 116, 129, 125, 146, 98, 125, 153, 143, 170, 165, 172, 180];
    const vals = period
      ? [95, 114, 130, 116, 125, 86, 121, 139, 118, 122, 142, 130, 156]
      : [72, 85, 110, 93, 122, 62, 101, 126, 107, 141, 119, 151, 163];
    const pts = (data) => data.map((v, i) => `${40 + i * 45},${190 - v * 0.88}`).join(" ");
    return `<svg class="plot" viewBox="0 0 606 224"><defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#F59E0B" stop-opacity=".32"/><stop offset="1" stop-color="#F59E0B" stop-opacity="0"/></linearGradient></defs>
 ${[0, 50, 100, 150, 200].map((v) => `<text x="32" y="${194 - v * 0.88}" text-anchor="end">${v}</text><path d="M40 ${190 - v * 0.88}h540" stroke="var(--line)" stroke-dasharray="4 4"/>`).join("")}
 <polygon fill="url(#area)" points="40,190 ${pts(vals)} 580,190"/>
 <polyline fill="none" stroke="#38BDF8" stroke-dasharray="5 4" stroke-width="2" points="${pts(target)}"/>
 <polyline fill="none" stroke="#F59E0B" stroke-width="2.5" points="${pts(vals)}"/>
 ${x.map((v, j) => `<text class="hour" x="${40 + j * 45}" y="215" text-anchor="middle">${v}:00</text><circle cx="${40 + j * 45}" cy="${190 - vals[j] * 0.88}" r="3.5" fill="#151F32" stroke="#F59E0B" stroke-width="2"><title>${v}:00 · ${vals[j]} 件</title></circle>`).join("")}</svg>`;
  }
  function dashboard() {
    const work = tables[0].rows.filter((r) => ["生产中", "质检中"].includes(r[6]));
    const devices = tables[1].rows;
    const values = tables[1].types[3].map((s) => [s, devices.filter((r) => r[3] === s).length]);
    const alerts = warnings();
    return `<div class="title"><h1>车间生产实时监控台</h1><span class="live"><b></b>实时监控</span><span class="date">${icon("clock", 16)}${prefs[0]}　<time>${new Date().toLocaleTimeString("zh-CN", { hour12: false })}</time></span>${btn("shortcut:1", icon("plus") + "新建工单", "primary")}</div>
 <div class="metrics">
 ${metric("OEE 综合效率", "86.7", "%", trend("2.4%", "较昨日"), "pulse", "#F59E0B", [10, 18, 16, 27, 20, 33, 26, 30, 23, 35, 30, 41])}
 ${metric("当日产线良率", "98.6", "%", trend("0.8%", "较昨日"), "check", "#10B981", [18, 20, 28, 22, 30, 26, 35, 28, 29, 36, 32, 39])}
 ${metric("在制工单数", work.length, "张", jump(1, "查看工单" + icon("right", 14)), "list", "#38BDF8")}
 ${metric("当日完成产量", "12,860", "件", trend("6.3%", "较昨日"), "factory", "#A78BFA", [10, 16, 12, 22, 25, 20, 31, 28, 24, 30, 41, 37])}
 </div><div class="split"><section class="panel">${heading("产线小时产出", toggle(["A 线", "B 线"]))}<div class="chartInfo">单位 · 件${legend(["实际产量", "计划产量"], ["#F59E0B", "#38BDF8"])}</div>${linePlot()}</section>
 <section class="panel">${heading("设备稼动率", more(2))}${breakdown(values, ["#10B981", "#38BDF8", "#F59E0B", "#EF4444"], "运行占比", Math.round((values[0][1] * 100) / (devices.length || 1)) + "%")}</section>
 <section class="panel">${heading("在制工单进度", more(1))}${preview(1, [0, 1, 4, 5, 6], work.slice(0, 5))}</section>
 <section class="panel docs">${heading("产线异常告警 <small>" + alerts.length + "</small>", more(2))}${
   alerts
     .slice(0, 4)
     .map((r) =>
       btn(
         "found:2:" + devices.indexOf(r),
         `<i class="${tone(r[3])}">${icon("warn")}</i><span>${esc(r[1])}<small>${esc(r[0])}　${esc(r[2])}</small></span>${badge(r[3])}`,
       ),
     )
     .join("") || '<div class="empty">当前无设备告警</div>'
 }</section></div>`;
  }
  function tick() {
    if ($("time")) $("time").textContent = new Date().toLocaleTimeString("zh-CN", { hour12: false });
  }
  setInterval(tick, 1000);

  openPage(0);
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("loaded")));
  tick();
})();
