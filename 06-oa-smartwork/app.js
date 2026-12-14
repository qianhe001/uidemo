(() => {
  "use strict";
  const cfg = {
      brand: "灵犀智能协同平台",
      user: "许知夏",
      role: "综合管理部",
      pages: ["个人工作台", "流程审批中心", "企业通讯录与员工", "智能考勤统计", "企业公告发布", "消息中心"],
      icons: ["grid", "check", "people", "clock", "bell", "mail"],
      tabs: ["工作台", "流程审批", "企业通讯录", "智能考勤", "企业公告", "消息"],
      names: ["申请", "员工"],
      prefix: ["SP", "QH"],
      filters: [
        [2, 6],
        [2, 6],
      ],
      status: [6, 6],
      fields: [
        "审批单号|申请标题|流程类型:请假申请,费用报销,用章申请,采购请示,出差申请|发起人|所属部门:产品设计部,财务部,市场部,研发中心,综合管理部,商务部|涉及金额 / 天数|当前状态:待审批,已通过,已驳回,已撤回",
        "工号|姓名|部门:产品设计部,财务部,市场部,研发中心,综合管理部,商务部|岗位职级|手机号:tel|工作邮箱:email|在职状态:正式,试用期,外派,离职中",
      ],
      rows: [
        "杭州客户调研差旅费 费用报销 林清和 产品设计部 2,480元 待审批\n年休假申请 请假申请 张一帆 研发中心 2天 待审批\n年度合作协议盖章 用章申请 赵小雨 商务部 无 待审批\n设计工作站采购 采购请示 方景 产品设计部 18,900元 待审批\n华南渠道走访 出差申请 李言 市场部 3天 待审批\n展厅物料制作费 费用报销 钟子涵 市场部 980元 已通过\n病假申请 请假申请 何静 财务部 1天 已通过\n新员工电脑采购 采购请示 许知夏 综合管理部 8,800元 已驳回\n深圳项目交付 出差申请 顾明 研发中心 5天 已撤回\n场地租赁合同用印 用章申请 孙玥 综合管理部 无 已通过",
        "林清和 产品设计部 交互设计师·P6 13758209871 lin.qh@qinghe.cn 正式\n张一帆 研发中心 后端工程师·P7 15858160327 zhang.yf@qinghe.cn 正式\n赵小雨 商务部 客户经理·P5 13918032765 zhao.xy@qinghe.cn 试用期\n方景 产品设计部 设计总监·M2 18005718431 fang.j@qinghe.cn 正式\n李言 市场部 区域经理·P7 13667120345 li.y@qinghe.cn 外派\n钟子涵 市场部 品牌专员·P5 18958126041 zhong.zh@qinghe.cn 正式\n何静 财务部 会计·P6 13567125603 he.j@qinghe.cn 离职中\n许知夏 综合管理部 人事主管·M1 15757892317 xu.zx@qinghe.cn 正式\n顾明 研发中心 技术经理·M2 15365872601 gu.m@qinghe.cn 外派\n孙玥 综合管理部 行政专员·P4 17767092356 sun.y@qinghe.cn 试用期",
      ],
      orgs: ["青禾科技", "青禾创新研究院"],
      add: ["发起申请", "新增员工"],
    },
    { brand, pages, icons, tabs, names, orgs, user, role } = cfg;
  const $ = (q) => document.querySelector(q),
    all = (q) => [...document.querySelectorAll(q)];
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (x) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[x],
    );
  const paths = {
    home: "M3 10L12 3L21 10V21H15V14H9V21H3Z",
    grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    building: "M2 21h20M4 21V4l10-2v19m0-13h6v13M8 7h2M8 11h2M8 15h2",
    people: "M15 20v-2a6 5 0 0 0-12 0v2M9 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M16 4q6 3 0 6m1 4q5 1 4 6",
    layers: "M2 7L12 2L22 7L12 12ZM2 12l10 5 10-5M2 17l10 5 10-5",
    chart: "M4 4v16h17M8 15l5-6 3 3 5-7M16 5h5v5",
    bolt: "M14 2L4 14h7l-1 8 10-13h-7z",
    check: "M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6q0-3 3-3h10M8 11l4 4 9-10",
    file: "M5 2h10l5 5v15H5zM14 3v5h6M9 12h7m-7 4h5",
    book: "M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5Q16 3 12 6v15",
    calendar: "M3 5h18v16H3ZM3 10h18M8 3v4M16 3v4M8 14h2m4 0h2",
    settings: "M3 6h9m4 0h5M3 12h4m4 0h10M3 18h10m4 0h4M12 4v4h4V4zM7 10v4h4v-4zM13 16v4h4v-4z",
    clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2",
    bell: "M3 18h18l-2-4v-4a7 7 0 0 0-14 0v4zM10 21h4",
    mail: "M3 4h18v14H9l-5 3v-3H3zM8 10h8",
    search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
    close: "M6 6l12 12M6 18L18 6",
    down: "M5 9l7 7 7-7",
    right: "M9 5l7 7-7 7",
    left: "M15 5l-7 7 7 7",
    plus: "M12 4v16M4 12h16",
    fold: "M2 4h20v16H2zM9 4v16m8-11-3 3 3 3",
    exit: "M11 4H4v16h7m-1-8h12m-5-5 5 5-5 5",
    list: "M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1",
    refresh: "M20 10a8 8 0 1 0-1 6M20 4v6h-6",
    board: "M3 4h4v16H3zM10 4h4v10h-4zM17 4h4v13h-4z",
    more: "M5 12h.1M12 12h.1M19 12h.1",
    arrow: "M3 12h18m-7-7 7 7-7 7",
    eye: "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    star: "M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z",
  };
  const ic = (k, w = 18) =>
    `<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="${k === "more" ? 4 : 1.75}"><path d="${paths[k]}"/></svg>`;
  const btn = (a, html, cl = "", title = "") =>
    `<button type="button" class="${cl}" data-do="${esc(a)}" ${title ? 'title="' + esc(title) + '" aria-label="' + esc(title) + '"' : ""}>${html}</button>`;
  const iconBtn = (a, k, title) => btn(a, ic(k), "icon", title);
  const opts = (values, sel) =>
    values.map((x) => `<option ${x === sel ? "selected" : ""} value="${esc(x)}">${esc(x)}</option>`).join("");
  const read = (key, def) => {
    try {
      return JSON.parse(localStorage.getItem(brand + key)) ?? def;
    } catch {
      return def;
    }
  };
  const write = (key, value) => {
    try {
      localStorage.setItem(brand + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };
  const logo = `<svg viewBox="0 0 40 40"><path fill="#0089ff" d="M3 7Q2 4 6 5l31 5q3 1 0 4L16 36q-3 2-4-2z"/><path fill="#65d5ff" d="M3 7l34 3-27 10z"/><path fill="white" d="M10 20l21-7-18 12z"/></svg>`;
  const brandBox = `<div class="brand">${logo}${brand}</div>`;
  if ($("#auth")) {
    const form = $("#auth"),
      saved = read("remember", {});
    form.org.innerHTML = opts(orgs, saved.org);
    if (saved.account) form.account.value = saved.account;
    form.remember.checked = !!saved.org;
    $("#eye").onclick = () => {
      form.password.type = form.password.type === "password" ? "text" : "password";
    };
    function mode(key) {
      all("[data-mode]").forEach((el) => el.classList.toggle("chosen", el.dataset.mode === key));
      all("fieldset").forEach((f) => (f.disabled = f.hidden = f.id !== key));
      $("#submit").innerHTML = $("#" + key).dataset.label + ic("arrow");
    }
    all("[data-mode]").forEach((el) => (el.onclick = () => mode(el.dataset.mode)));
    mode("scan");
    function enter() {
      write(
        "remember",
        form.remember.checked ? { org: form.org.value, account: form.account.value.trim() } : null,
      );
      location.href = "index.html?org=" + encodeURIComponent(form.org.value);
    }
    if ($("#ca")) $("#ca").onclick = enter;
    form.onsubmit = (e) => {
      e.preventDefault();
      if (!$("#accountMode").disabled && (!form.account.value.trim() || !form.password.value.trim())) {
        $("#error").textContent = "请填写有效的账号和密码";
        return;
      }
      enter();
    };
    return;
  }
  const org = orgs.find((v) => v === new URLSearchParams(location.search).get("org")) || orgs[0];
  const pad = (n) => String(n).padStart(2, "0"),
    iso = (d = new Date()) => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");
  const today = iso(),
    dateLabel = new Date().toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "long" });
  const money = (n) => "¥" + Number(n).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
  const wan = (n) => +(n / 10000).toFixed(2) + "万";
  const sum = (rows, i) => rows.reduce((a, r) => a + Number(r[i]), 0);
  const bar = (n, color = "var(--p)") =>
    `<div class="bar"><i style="width:${Math.max(0, Math.min(n, 100))}%;background:${color}"></i></div>`;
  const avatar = (name, i = 0) => `<span class="avatar hue${i % 5}">${esc(name[0])}</span>`;
  const person = `${avatar(user)}<span>${user}<small>${role}</small></span>`;
  const fields = cfg.fields.map((spec) =>
    spec.split("|").map((item) => {
      const [label, type = "text"] = item.split(":");
      return { label, type, values: type.includes(",") ? type.split(",") : null };
    }),
  );
  const used = [new Set(), new Set()];
  function code(t, n) {
    let id;
    do {
      id = cfg.prefix[t] + "-" + today.slice(0, 4) + "-" + String(n++).padStart(3, "0");
    } while (used[t].has(id));
    return id;
  }
  const initial = cfg.rows.map((s, t) =>
    s.split("\n").map((line, i) => {
      const row = [code(t, 48 - i), ...line.split(" ")];

      return row;
    }),
  );
  const db = read(org, { rows: initial, seq: [49, 49], rules: [true, true, false], logs: {}, punch: {} });
  const [first, second] = db.rows;
  function syncIds() {
    db.rows.forEach((rows, t) => (used[t] = new Set(rows.map((r) => r[0]))));
  }
  syncIds();
  const save = () => write(org, db);
  let active = 0,
    opened = [0],
    folded = innerWidth < 980,
    closed = new Set(),
    timer;
  const reset = () => ({ q: "", filters: {}, page: 1, view: 0 });
  const states = [reset(), reset()];
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => (el.hidden = true), 2400);
  }
  const menu = (i) =>
    btn("go:" + i, ic(icons[i]) + `<span>${pages[i]}</span>`, active === i ? "selected" : "", pages[i]);
  function group(i, label, items) {
    return `<section class="group ${closed.has(i) ? "shut" : ""}">${btn("group:" + i, label + ic("down", 15), "groupName")}<div>${items.map(menu).join("")}</div></section>`;
  }
  const globalSearch = `<label class="search global">${ic("search")}<input type="search" id="global" placeholder="搜索${names.join("、")}或菜单" aria-label="全局搜索"><kbd>Ctrl K</kbd></label>`;
  const foldButton = () => iconBtn("fold", "fold", folded ? "展开导航" : "收起导航");
  const logout = btn("exit", ic("exit") + "退出登录", "logout");
  function shell() {
    $("#app").innerHTML =
      `<div class="desk"><div class="dock">${logo}${[5, 0, 1, 2, 3].map((k, j) => btn("go:" + k, ic(icons[k], 23) + ["消息", "工作台", "审批", "通讯录", "考勤"][j] + (k === 5 && !db.seen ? "<i></i>" : ""), active === k ? "selected" : "")).join("")}${btn("profile", avatar(user), "", "账号菜单")}</div>
<aside><h2>灵犀工作台<span class="mobileFold">${foldButton()}</span></h2><small>${org}</small>${menu(0)}<h4>协同办公</h4>${menu(1)}${menu(2)}${menu(3)}<h4>企业空间</h4>${menu(4)}${menu(5)}<div class="bottom">${logout}</div></aside>
<section class="work"><div class="chrome">${foldButton()}<nav id="tabs"></nav></div><main id="main"></main></section></div>`;
    $("#app").classList.toggle("folded", folded);
  }
  function tabBar() {
    $("#tabs").innerHTML =
      iconBtn("left", "left", "向左滚动") +
      `<div id="strip">${opened.map((i) => `<div class="tab ${active === i ? "on" : ""}">${btn("go:" + i, ic(icons[i], 16) + tabs[i], "", pages[i])}${i ? iconBtn("close:" + i, "close", "关闭" + tabs[i]) : ""}</div>`).join("")}</div>` +
      iconBtn("right", "right", "向右滚动") +
      iconBtn("refresh", "refresh", "刷新当前页") +
      iconBtn("tabs", "down", "页签管理");
    const strip = $("#strip");
    strip.onwheel = (e) => {
      if (strip.scrollWidth > strip.clientWidth) {
        e.preventDefault();
        strip.scrollLeft += e.deltaY || e.deltaX;
      }
    };
    $(".tab.on").scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function open(i) {
    if (!opened.includes(i)) opened.push(i);
    active = i;
    if (innerWidth <= 760) folded = true;

    shell();
    tabBar();
    render();
    $("#main").scrollTop = 0;
  }
  function render() {
    $("#main").innerHTML = active === 0 ? home() : active <= 2 ? list(active - 1) : extra(active);
  }
  function popup(el, content) {
    const pop = $("#pop");
    pop.innerHTML = content;
    pop.hidden = false;
    const r = el.getBoundingClientRect();
    pop.style.left = Math.max(6, Math.min(innerWidth - pop.offsetWidth - 8, r.left)) + "px";
    pop.style.top = Math.max(6, Math.min(innerHeight - pop.offsetHeight - 6, r.bottom + 6)) + "px";
  }
  function show(title, body, kind = "", onSave = null, label = "保存") {
    const dialog = $("dialog");
    dialog.className = kind;
    dialog.innerHTML = `<form id="editor"><header><h2>${esc(title)}</h2>${iconBtn("dismiss", "close", "关闭")}</header><article>${body}</article><footer>${btn("dismiss", onSave ? "取消" : "关闭", "outline")}${onSave ? `<button class="primary">${label}</button>` : ""}</footer></form>`;
    if (!dialog.open) dialog.showModal();
    $("#editor").onsubmit = (e) => {
      e.preventDefault();
      if (!onSave || onSave(Object.fromEntries(new FormData(e.target))) !== false) dialog.close();
    };
  }
  function commit(msg, t) {
    syncIds();
    if (t !== undefined) states[t] = { ...reset(), view: states[t].view };
    const ok = save();
    render();
    toast(msg + (ok ? "" : "（仅本次有效）"));
  }
  function tag(value) {
    let color = /驳回|无效|输单|离职|特急/.test(value)
      ? "red"
      : /预警|待|加急|谈判|核稿|试用/.test(value)
        ? "amber"
        : /赢单|通过|活跃|已结清|已批准|正式|已转化|已印发/.test(value)
          ? "green"
          : /休眠|撤回|归档|取消/.test(value)
            ? "gray"
            : "blue";
    return `<span class="tag ${color}">${esc(value)}</span>`;
  }
  const selected = () => all("[name=pick]:checked").map((x) => Number(x.value));
  function matching(t) {
    const state = states[t];
    return db.rows[t]
      .map((r, i) => ({ r, i }))
      .filter(
        ({ r }) =>
          r.join(" ").toLowerCase().includes(state.q.trim().toLowerCase()) &&
          Object.entries(state.filters).every(([j, v]) => !v || r[j] === v),
      );
  }
  function list(t) {
    const state = states[t],
      rows = matching(t),
      n = 5,
      pagesCount = Math.max(1, Math.ceil(rows.length / n));
    state.page = Math.min(state.page, pagesCount);
    const page = rows.slice((state.page - 1) * n, state.page * n);
    const add = btn("new:" + t, ic("plus") + cfg.add[t], "primary");
    const query = `<label class="search">${ic("search")}<input type="search" id="query" placeholder="搜索${names[t]}…" value="${esc(state.q)}"></label>`;
    const filters = cfg.filters[t]
      .map((j) => {
        const f = fields[t][j],
          choices = f.values || [...new Set(db.rows[t].map((r) => r[j]))];
        return `<select data-filter="${j}" aria-label="${f.label}"><option value="">全部${f.label.split("（")[0]}</option>${opts(choices, state.filters[j])}</select>`;
      })
      .join("");
    const tools = query + filters + btn("reset", "重置", "outline") + btn("batch", "批量删除", "danger outline");
    const pickAll = '<input type="checkbox" id="pickAll" aria-label="全选本页">';
    const pick = (i) => `<input type="checkbox" name="pick" value="${i}" aria-label="选择第${i + 1}条">`;
    const act = (a, i, title, cl = "link") => btn(a + ":" + i, title, cl);
    const actions = (i) => act("edit", i, "编辑") + act("remove", i, "删除", "link danger");
    const detail = (r, i) => act("detail", i, esc(r[1]), "link subject");
    const pager = `<div class="pager"><span>共 ${rows.length} 条 · 第 ${state.page} / ${pagesCount} 页</span>${iconBtn("prev", "left", "上一页")}${Array.from({ length: pagesCount }, (_, i) => btn("page:" + (i + 1), i + 1, state.page === i + 1 ? "current" : "")).join("")}${iconBtn("next", "right", "下一页")}</div>`;
    const empty = '<div class="empty">暂无符合条件的数据</div>';
    const table = (cols, body) =>
      `<div class="scroll"><table><thead><tr><th>${pickAll}</th>${cols.map((k) => "<th>" + k + "</th>").join("")}</tr></thead><tbody>${page
        .map(
          ({ r, i }) =>
            `<tr data-row="${i}"><td>${pick(i)}</td>${body(r, i)
              .map((x) => "<td>" + x + "</td>")
              .join("")}</tr>`,
        )
        .join("")}</tbody></table></div>`;
    const actionButtons = (r, i) =>
      t
        ? act("move", i, "调岗 / 状态") + actions(i)
        : (r[6] === "待审批" ? act("pass", i, "同意", "positive") + act("reject", i, "驳回", "negative") : "") +
          actions(i);
    return `<div class="heading"><h1>${pages[t + 1]}</h1>${add}</div><div class="tools">${tools}</div><div class="choose">${pickAll} 全选本页</div>
<div class="${t ? "employees" : "flow"}">${page.map(({ r, i }) => `<section class="panel ticket" data-row="${i}"><div class="ticketHead">${pick(i)}${t ? avatar(r[5].slice(0, 1).toUpperCase(), i) : badge(r[2])}<div>${detail(r, i)}<small>${esc(r[0])}</small></div>${tag(r[6])}</div><div class="ticketInfo">${t ? esc(r[2] + " · " + r[3]) + "<small>" + esc(r[4] + "　" + r[5]) + "</small>" : esc(r[3] + " · " + r[4]) + "<small>" + esc(r[2] + "　" + r[5]) + "</small>"}</div><div class="actions">${actionButtons(r, i)}</div></section>`).join("") || empty}</div>${pager}`;
  }
  function field(t, j, value) {
    const { label, type, values } = fields[t][j],
      attrs = `name="f${j}" required aria-label="${label}"`;
    const rules = {
      money: 'type="number" min="0" max="99999999999" step="0.01"',
      percent: 'type="number" min="0" max="100"',
      count: 'type="number" min="1" max="9999"',
      tel: 'type="tel" pattern="1[3-9][0-9]{9}" title="请输入 11 位手机号"',
    };
    const input = values
      ? `<select ${attrs}>${opts(values, value)}</select>`
      : type === "textarea"
        ? `<textarea ${attrs} rows="5">${esc(value)}</textarea>`
        : `<input ${attrs} ${rules[type] || 'type="' + type + '"'} value="${esc(value)}" maxlength="80">`;
    return `<label class="${type === "textarea" ? "full" : ""}">${label}${input}</label>`;
  }
  function edit(t, i = -1, subset = null) {
    const isNew = i < 0,
      row = isNew ? [code(t, db.seq[t])] : db.rows[t][i];
    const indices = subset || fields[t].map((_, j) => j);
    const title = subset ? "员工调岗与状态变更" : isNew ? cfg.add[t] : "编辑" + names[t];
    const body = `<div class="fields">${indices.map((j) => field(t, j, row[j] ?? "")).join("")}</div><div id="warning" role="alert"></div>`;
    function submit(data) {
      const draft = [...row];
      for (const j of indices) draft[j] = data["f" + j].trim();
      const fail = (msg) => {
        $("#warning").textContent = msg;
        return false;
      };
      if (draft.some((x) => !x)) return fail("请完整填写必填项");
      if (db.rows[t].some((r, k) => k !== i && r[0] === draft[0])) return fail(fields[t][0].label + "已存在");
      if (!t && !isNew && draft[0] !== row[0] && db.logs[row[0]]) {
        db.logs[draft[0]] = db.logs[row[0]];
        delete db.logs[row[0]];
      }
      if (isNew) {
        db.rows[t].unshift(draft);
        db.seq[t]++;
      } else db.rows[t][i] = draft;
      commit(names[t] + (isNew ? "已新增" : "已更新"), t);
    }
    show(title, body, subset ? "confirm" : t ? "drawer" : "request", submit, isNew && !t ? "提交申请" : "保存");
  }
  function details(t, i) {
    const row = db.rows[t][i];
    const info = `<dl>${fields[t].map((f, j) => `<dt>${f.label}</dt><dd>${f.type === "money" ? money(row[j]) : esc(row[j])}</dd>`).join("")}</dl>`;
    show(
      t ? "员工资料" : "审批详情",
      info +
        (t
          ? ""
          : "<h3>审批记录</h3><p>" +
            esc(row[3]) +
            " 提交申请</p>" +
            (db.logs[row[0]] || []).map((v) => "<p>" + esc(v) + "</p>").join("") +
            "<p>当前状态　" +
            tag(row[6]) +
            "</p>"),
      "drawer",
    );
  }
  function removeItems(t, ids) {
    if (!ids.length) return toast("请先选择要删除的记录");
    show(
      "确认删除",
      `<p>确定删除${ids.length > 1 ? "选中的 " + ids.length + " 条记录" : "「" + esc(db.rows[t][ids[0]][1]) + "」"}？此操作无法撤销。</p>`,
      "confirm",
      () => {
        ids.sort((a, b) => b - a).forEach((i) => db.rows[t].splice(i, 1));
        commit("已删除 " + ids.length + " 条记录");
      },
      "确认删除",
    );
  }
  function searchMenu(el) {
    const q = el.value.trim().toLowerCase();
    const links = pages.flatMap((p, i) => (p.toLowerCase().includes(q) ? [menu(i)] : []));
    db.rows.forEach((rows, t) =>
      rows.forEach((r, i) => {
        if (q && r.join(" ").toLowerCase().includes(q))
          links.push(btn("found:" + t + ":" + i, ic(icons[t + 1]) + esc(r[1])));
      }),
    );
    popup(el, links.join("") || "<p>未找到匹配结果</p>");
  }
  document.addEventListener("compositionend", (e) => {
    if (e.target.matches("#query,#global,#navSearch,#library"))
      e.target.dispatchEvent(new Event("input", { bubbles: true }));
  });
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (e.isComposing) return;
    if (el.id === "global") searchMenu(el);
    if (el.id === "query") {
      const pos = el.selectionStart;
      Object.assign(states[active - 1], { q: el.value, page: 1 });
      render();
      $("#query").focus();
      $("#query").setSelectionRange(pos, pos);
    }
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (el.hasAttribute("data-filter")) {
      const s = states[active - 1];
      s.filters[el.dataset.filter] = el.value;
      s.page = 1;
      render();
    }
    if (el.id === "pickAll") all("[name=pick]").forEach((x) => (x.checked = el.checked));
    if (el.name === "pick" && $("#pickAll"))
      $("#pickAll").checked = selected().length === all("[name=pick]").length;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("#pop").hidden = true;
    if (e.ctrlKey && e.key.toLowerCase() === "k" && $("#global") && !$("dialog").open) {
      e.preventDefault();
      $("#global").focus();
      searchMenu($("#global"));
    }
    if (e.key === "Enter" && e.target.id === "global" && !$("#pop").hidden) $("#pop button")?.click();
  });
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-do]"),
      t = active - 1,
      s = states[t];
    $("#pop").hidden = true;
    if (e.target.id === "global") return searchMenu(e.target);
    if (!el) {
      if (e.target.closest("[data-row]") && !e.target.closest("input,button,label"))
        details(t, +e.target.closest("[data-row]").dataset.row);
      return;
    }
    const [action, x, y] = el.dataset.do.split(":"),
      i = Number(x),
      row = db.rows[t]?.[i];
    switch (action) {
      case "exit":
        location.href = "login.html";
        break;
      case "go":
        open(i);
        break;
      case "found":
        states[i] = reset();
        states[i].q = db.rows[i][+y][0];
        open(i + 1);
        break;
      case "fold":
        folded = !folded;
        shell();
        tabBar();
        render();
        break;
      case "group":
        closed.has(i) ? closed.delete(i) : closed.add(i);
        shell();
        tabBar();
        render();
        break;
      case "tabs":
        popup(
          el,
          opened.map((k) => menu(k)).join("") +
            "<hr>" +
            btn("refresh", "刷新当前页") +
            btn("others", "关闭其他") +
            btn("all", "关闭全部"),
        );
        break;
      case "close": {
        if (!i) break;
        const prev = opened[opened.indexOf(i) - 1];
        opened = opened.filter((k) => k !== i);
        open(active === i ? prev : active);
        break;
      }
      case "others":
        opened = active ? [0, active] : [0];
        open(active);
        break;
      case "all":
        opened = [0];
        open(0);
        break;
      case "refresh":
        if (s) states[t] = reset();
        render();
        toast("已刷新");
        break;
      case "left":
      case "right":
        $("#strip").scrollBy({ left: action === "left" ? -200 : 200, behavior: "smooth" });
        break;
      case "new":
        if (active !== i + 1) open(i + 1);
        edit(i);
        break;
      case "edit":
        edit(t, i);
        break;
      case "detail":
        details(t, i);
        break;
      case "remove":
        removeItems(t, [i]);
        break;
      case "batch":
        removeItems(t, selected());
        break;
      case "reset":
        states[t] = { ...reset(), view: s.view };
        render();
        break;
      case "page":
      case "prev":
      case "next":
        s.page = action === "page" ? i : Math.max(1, s.page + (action === "next" ? 1 : -1));
        render();
        break;
      case "dismiss":
        $("dialog").close();
        break;
      case "profile":
        popup(el, person + logout);
        break;
      case "move":
        edit(1, i, [2, 3, 6]);
        break;
      case "pass":
      case "reject": {
        const agree = action === "pass",
          decision = agree ? "同意" : "驳回";
        show(
          decision + "申请",
          `<p>${esc(row[1])}</p><label>审批意见<textarea name="comment" required rows="4">${agree ? "同意" : "请补充相关材料后重新提交"}</textarea></label>`,
          "confirm",
          ({ comment }) => {
            if (!comment.trim()) {
              const box = $("dialog textarea");
              box.value = "";
              box.reportValidity();
              return false;
            }
            row[6] = agree ? "已通过" : "已驳回";
            (db.logs[row[0]] ??= []).push(
              new Date().toLocaleString("zh-CN") + "　" + user + " · " + decision + "　" + comment.trim(),
            );
            commit("申请" + row[6]);
          },
          "确认" + decision,
        );
        break;
      }
      case "punch": {
        const log = (db.punch[iso()] ??= []);
        if (log.length >= 2) return toast("今日已完成上下班打卡");
        log.push(new Date().toTimeString().slice(0, 8));
        commit((log.length === 1 ? "上班" : "下班") + "打卡成功");
        break;
      }
      case "notice":
        show(notices[i][0], "<p>" + notices[i][1] + "</p><small>综合管理部　·　" + notices[i][2] + "</small>");
        break;
      case "pending":
        states[0] = reset();
        states[0].filters[6] = "待审批";
        open(1);
        break;
      case "seen":
        db.seen = true;
        save();
        open(5);
        break;
      case "mine":
        states[0] = reset();
        states[0].q = user;
        open(1);
        break;
    }
  });
  db.logs = Object.assign(Object.create(null), db.logs);
  const notices = [
    ["关于年度体检预约的通知", "本周起开放员工健康体检预约，请在月底前联系部门助理选择体检日期。", "12-12"],
    ["全员大会及年度分享会安排", "周五下午两点在一楼报告厅召开全员大会，异地同事可通过会议室视频参会。", "12-09"],
    ["新版差旅报销指引发布", "报销时请上传电子发票及出差申请单，财务部将在三个工作日内完成审核。", "12-06"],
    ["园区班车冬季时刻表调整", "园区晚班车发车时间调整为 18:15 和 19:30，请合理安排出行。", "12-03"],
    ["青禾读书会 · 冬日书单征集", "欢迎大家分享近期阅读的好书，周三午间在咖啡区交流。", "12-01"],
  ];
  function badge(type) {
    const i = fields[0][2].values.indexOf(type);
    return `<span class="badge hue${i}">${ic(["calendar", "file", "check", "layers", "bolt"][i], 21)}</span>`;
  }
  function punch() {
    const logs = db.punch[iso()] || [];
    return `<div class="punch"><div><b>${ic("clock")} 今日打卡</b><small>上班 ${logs[0] || "--:--"}　下班 ${logs[1] || "--:--"}</small></div>${btn("punch", ["上班打卡", "下班打卡", "已打卡"][logs.length], "primary")}</div>`;
  }
  function bulletin() {
    return notices
      .map(([title, , date], i) =>
        btn("notice:" + i, `<span>${i ? "" : "<em>置顶</em>"}${title}</span><time>${date}</time>`, "notice"),
      )
      .join("");
  }
  function home() {
    const pending = first.filter((r) => r[6] === "待审批");
    return `<section class="welcome"><div><h1>${new Date().getHours() < 12 ? "上午好" : new Date().getHours() < 18 ? "下午好" : "晚上好"}，${user}</h1><p>${dateLabel}　·　今天有 ${pending.length} 项审批待处理</p></div>
<svg viewBox="0 0 240 120"><g fill="white" opacity=".8"><path d="M0 92q3-23 29-20 14-45 50-11 28-3 31 31zM160 72q4-20 20-18 10-26 32-4 17-2 22 22z"/></g><path d="M15 112Q125 90 80 71T143 44" stroke="#339aff" fill="none" stroke-dasharray="4"/><path d="M97 28L185 10 146 77 135 49Z" fill="#49aaff"/><path d="M97 28L185 10 135 49Z" fill="#0089ff"/><path d="M125 44L185 10 135 49 124 65Z" fill="#fff"/></svg>${punch()}</section>
<div class="pills">${[
      ["待我审批", pending.length, "pending"],
      ["我的申请", first.filter((r) => r[3] === user).length, "mine"],
      ["未读消息", db.seen ? 0 : 2, "go:5"],
      ["企业公告", notices.length, "go:4"],
    ]
      .map(([name, n, a], i) =>
        btn(a, ic(["check", "file", "mail", "bell"][i], 20) + name + "<b>" + n + "</b>", "hue" + i),
      )
      .join("")}</div>
<div class="columns"><section class="panel"><h2>待我审批${btn("pending", "查看全部" + ic("right", 14), "link")}</h2>${pending.map((r) => btn("found:0:" + first.indexOf(r), `${badge(r[2])}<span>${esc(r[1])}<small>${esc(r[3])}　·　${esc(r[2])}</small></span><b>${esc(r[5])}</b>${ic("right", 15)}`, "task")).join("") || "<p>没有待审批的申请</p>"}</section>
<section class="panel"><h2>企业公告${btn("go:4", "更多" + ic("right", 14), "link")}</h2>${bulletin()}</section></div>`;
  }
  function extra(i) {
    return (
      "<h1>" +
      pages[i] +
      '</h1><section class="panel">' +
      (i === 3
        ? punch() +
          `<div class="ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" stroke="#e6f4ff" fill="none" stroke-width="18"/><circle cx="100" cy="100" r="80" stroke="#0089ff" stroke-width="18" stroke-dasharray="482 503" transform="rotate(-90 100 100)" fill="none"/><text x="100" y="110" text-anchor="middle" font-size="32">96%</text></svg><h2>团队本月出勤率</h2></div>`
        : i === 4
          ? bulletin()
          : `<h2>${db.seen ? "已全部阅读" : "2 条未读消息"}${btn("seen", "全部标为已读", "link")}</h2>${btn("pending", "审批助手　·　查看待处理的申请", "task")}${btn("go:4", "公告助手　·　企业公告已更新", "task")}`) +
      "</section>"
    );
  }
  open(0);
})();
