(() => {
  "use strict";
  const cfg = {
      brand: "锐销通 SCRM",
      user: "周晨",
      role: "大客户总监",
      pages: ["大客户营收驾驶舱", "企业客户 360 档案", "销售合同与回款", "渠道伙伴业绩", "公海回收规则"],
      icons: ["grid", "building", "file", "chart", "settings"],
      tabs: ["驾驶舱", "客户 360", "合同与回款", "渠道业绩", "回收规则"],
      names: ["客户", "合同"],
      prefix: ["KA", "HT"],
      filters: [
        [2, 3, 6],
        [3, 6],
      ],
      status: [6, 6],
      fields: [
        "客户编码|企业名称|所属行业:智能制造,金融服务,互联网,能源化工,生物医药,交通物流|客户等级:KA战略,核心,标准,潜力|年度合同额（¥）:money|客户经理|合作状态:活跃,续约预警,休眠",
        "合同编号|合同名称|签署客户|合同总额（¥）:money|已回款金额（¥）:money|签署日期:date|合同状态:审批中,履约中,待续签,已结清",
      ],
      rows: [
        "远东精密工业集团 智能制造 KA战略 6800000 周晨 活跃\n海隅城市商业银行 金融服务 KA战略 5600000 黄璐 续约预警\n九州新能源股份 能源化工 核心 3480000 罗锐 活跃\n杭城智联网络 互联网 核心 2850000 陈宁 续约预警\n津港国际物流 交通物流 标准 960000 陈宁 活跃\n东岭制药有限公司 生物医药 潜力 650000 黄璐 休眠\n中科云智技术 互联网 KA战略 4620000 周晨 活跃\n星汉装备制造 智能制造 核心 2240000 罗锐 续约预警\n冠宇资产管理 金融服务 标准 760000 黄璐 活跃\n衡岳生物科技 生物医药 潜力 520000 陈宁 活跃",
        "集团云平台年度框架 远东精密工业集团 6800000 4250000 03-16 履约中\n零售信贷系统续保 海隅城市商业银行 5600000 5040000 12-18 待续签\n分布式监控系统 九州新能源股份 3480000 870000 09-05 履约中\n数据中心托管协议 杭城智联网络 2850000 2450000 12-23 待续签\n多式联运平台升级 津港国际物流 960000 0 11-28 审批中\n研发管理实施服务 东岭制药有限公司 650000 650000 01-12 已结清\n专有云集成采购 中科云智技术 4620000 3200000 06-08 履约中\n产线运维服务 星汉装备制造 2240000 1860000 12-27 待续签\n合规咨询年包 冠宇资产管理 760000 760000 04-17 已结清\n实验室数字化改造 衡岳生物科技 520000 0 12-02 审批中",
      ],
      orgs: ["大客户事业部", "渠道业务部"],
      add: ["新增客户", "新建合同"],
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
  const logo = `<svg viewBox="0 0 40 40"><path fill="#6459ff" d="M1 9L19 1l18 8-18 9zM2 13l15 8v18L2 30z"/><path fill="#06c7e0" d="M21 21l16-8v9l-16 9z"/><path fill="#897fff" d="M21 34l16-9v5l-16 9z"/></svg>`;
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
    mode("accountMode");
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
      if (t) row[5] = String(today.slice(0, 4) - (row[6] === "待续签" ? 1 : 0)) + "-" + row[5];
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
      `<header class="top">${btn("launcher", Array(9).fill("<i></i>").join(""), "launcher", "应用切换")}${brandBox}<span class="org">${org}</span>${globalSearch}<div class="profile">${person}</div>${logout}</header>
<div class="desk"><aside><div class="sideTitle"><b>业务导航</b>${foldButton()}</div><label class="search">${ic("search")}<input id="navSearch" type="search" placeholder="过滤菜单"></label>${menu(0)}${group(0, "客户经营", [1, 2])}${group(1, "渠道与策略", [3, 4])}<small hidden id="noMenu">未找到菜单</small></aside><section class="work"><nav id="tabs"></nav><main id="main"></main></section></div>`;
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
    if (i) closed.delete(i > 2 ? 1 : 0);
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
          Object.entries(state.filters).every(
            ([j, v]) =>
              !v ||
              (t && +j === 3
                ? (+r[j] < 1000000 ? "百万元以下" : +r[j] <= 5000000 ? "100万至500万" : "500万以上") === v
                : r[j] === v),
          ),
      );
  }
  function list(t) {
    const state = states[t],
      rows = matching(t),
      n = 7,
      pagesCount = Math.max(1, Math.ceil(rows.length / n));
    state.page = Math.min(state.page, pagesCount);
    const page = rows.slice((state.page - 1) * n, state.page * n);
    const add = btn("new:" + t, ic("plus") + cfg.add[t], "primary");
    const query = `<label class="search">${ic("search")}<input type="search" id="query" placeholder="搜索${names[t]}…" value="${esc(state.q)}"></label>`;
    const filters = cfg.filters[t]
      .map((j) => {
        const f = fields[t][j],
          choices =
            t && j === 3
              ? ["百万元以下", "100万至500万", "500万以上"]
              : f.values || [...new Set(db.rows[t].map((r) => r[j]))];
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
    const content = table(
      t
        ? ["合同编号", "合同名称 / 客户", "合同总额", "回款金额 / 进度", "签署日期", "状态", "操作"]
        : ["客户编码", "企业名称", "行业", "等级", "年度合同额", "客户经理", "合作状态", "操作"],
      (r, i) => [
        esc(r[0]),
        ...(t
          ? [
              detail(r, i) + "<small>" + esc(r[2]) + "</small>",
              money(r[3]),
              progress(r),
              esc(r[5]),
              tag(r[6]),
              (+r[4] < +r[3] ? act("pay", i, "登记回款") : act("detail", i, "详情")) + actions(i),
            ]
          : [
              detail(r, i),
              esc(r[2]),
              `<b class="tier">${esc(r[3])}</b>`,
              money(r[4]),
              esc(r[5]),
              tag(r[6]),
              act("detail", i, "360°") + actions(i),
            ]),
      ],
    );
    return `<div class="crumb">销售云　 /　 客户经营　 /　 ${tabs[t + 1]}</div><div class="panel records"><div class="heading"><h1>${ic(icons[t + 1], 22)}${pages[t + 1]}</h1>${add}</div><div class="tools">${tools}</div>${page.length ? content : empty}${pager}</div>`;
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
      if (t) {
        if (+draft[3] <= 0 || +draft[4] > +draft[3]) return fail("合同总额须大于零，回款不能超过总额");
        if (+draft[4] === +draft[3]) draft[6] = "已结清";
        else if (draft[6] === "已结清") return fail("尚未足额回款");
      } else if (!isNew) second.filter((a) => a[2] === row[1]).forEach((a) => (a[2] = draft[1]));
      if (isNew) {
        db.rows[t].unshift(draft);
        db.seq[t]++;
      } else db.rows[t][i] = draft;
      commit(names[t] + (isNew ? "已新增" : "已更新"), t);
    }
    show(
      title,
      '<div class="formLine">' + ic(icons[t + 1]) + " 基本信息</div>" + body,
      "",
      submit,
      "保存" + names[t],
    );
  }
  function details(t, i) {
    const row = db.rows[t][i];
    const info = `<dl>${fields[t].map((f, j) => `<dt>${f.label}</dt><dd>${f.type === "money" ? money(row[j]) : esc(row[j])}</dd>`).join("")}</dl>`;
    if (t) return show("合同详情", info + progress(row));
    const contracts = second.filter((c) => c[2] === row[1]);
    const people = ["宋敏", "白涛", "万若楠", "黄远", "林越", "周燕", "王杰", "江南", "柳青", "何明"];
    show(
      "客户 360° 详情",
      `<div class="account">${ic("building", 34)}<strong>${esc(row[1])}</strong>${tag(row[6])}</div>${info}
<h3>主要联系人</h3><p>${people[(Number(row[0].slice(-2)) || 0) % 10]}　信息中心主任　138 **** 6829</p>
<h3>跟进记录</h3><p>12-08　${esc(row[5])} · 沟通下一年度合作计划</p><p>11-19　完成季度业务回顾</p>
<h3>关联合同（${contracts.length}）</h3>${contracts.map((c) => `<p>${esc(c[1])}　${money(c[3])}</p>${progress(c)}`).join("") || "暂无关联合同"}`,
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
    if (el.id === "navSearch") {
      let count = 0;
      all('aside [data-do^="go"]').forEach((b) => {
        b.hidden = !b.textContent.toLowerCase().includes(el.value.trim().toLowerCase());
        if (!b.hidden) count++;
      });
      all(".group").forEach((g, k) => {
        g.hidden = !g.querySelector('[data-do^="go"]:not([hidden])');
        g.classList.toggle("shut", !el.value && closed.has(k));
      });
      $("#noMenu").hidden = count > 0;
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
      case "rule":
        db.rules[i] = !db.rules[i];
        commit("规则已" + (db.rules[i] ? "启用" : "停用"));
        break;
      case "launcher":
        popup(el, "<p>应用中心</p>" + pages.map((p, j) => menu(j)).join(""));
        break;
      case "pay": {
        const left = (Math.round(row[3] * 100) - Math.round(row[4] * 100)) / 100;
        show(
          "登记回款",
          `<h3>${esc(row[1])}</h3>${progress(row)}<p>待回款 ${money(left)}</p><label>本次回款金额（¥）<input required name="amount" type="number" min="0.01" max="${left}" step="0.01"></label>`,
          "confirm",
          ({ amount }) => {
            row[4] = String((Math.round(row[4] * 100) + Math.round(amount * 100)) / 100);
            if (+row[4] === +row[3]) row[6] = "已结清";
            else if (row[6] === "审批中") row[6] = "履约中";
            commit("回款 " + money(amount) + " 已登记");
          },
          "确认登记",
        );
        break;
      }
    }
  });
  function rules(labels) {
    return labels
      .map((v, k) => btn("rule:" + k, v + "<i></i>", "rule " + (db.rules[k] ? "enabled" : "")))
      .join("");
  }
  function progress(r) {
    const pct = +((r[4] / r[3]) * 100).toFixed(1);
    return `<div class="progress">${money(r[4])} <b>${pct}%</b>${bar(pct, pct === 100 ? "#06b6d4" : "var(--p)")}</div>`;
  }
  function home() {
    const ranks = ["智能制造", "金融服务", "互联网", "能源化工", "生物医药", "交通物流"]
      .map((label) => [
        label,
        sum(
          first.filter((r) => r[2] === label && ["KA战略", "核心"].includes(r[3])),
          4,
        ),
      ])
      .sort((a, b) => b[1] - a[1]);
    const due = second.filter((c) => c[6] === "待续签");
    return `<div class="heading"><h1>大客户营收驾驶舱</h1><span>${ic("calendar")} ${today.slice(0, 4)} 财年　 /　 人民币</span></div>
<div class="cockpit"><section class="hero"><div>年度合同额　ARR</div><strong>${money(sum(first, 4))}</strong><span>同比增长　↑ 16.8%</span><svg viewBox="0 0 360 100" preserveAspectRatio="none"><path d="M0 91L40 77 69 82 105 45 130 53 163 37 192 51 236 24 267 42 310 20 360 7V100H0" fill="#ffffff22"/><path d="M0 91L40 77 69 82 105 45 130 53 163 37 192 51 236 24 267 42 310 20 360 7" fill="none" stroke="#8ffaff" stroke-width="2"/></svg></section>
<section class="panel nrr"><div>净收入续费率　NRR<strong>112.6%</strong><small>目标 105%　·　已达成</small></div><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="none" stroke="#eef2ff" stroke-width="12"/><circle cx="60" cy="60" r="46" fill="none" stroke="#06b6d4" stroke-width="12" stroke-dasharray="260 290" transform="rotate(-90 60 60)" stroke-linecap="round"/><path d="M40 58l15 15 26-28" fill="none" stroke="#06b6d4" stroke-width="6"/></svg></section>
<section class="panel paid">累计回款<strong>${money(sum(second, 4))}</strong>${bar((sum(second, 4) / (sum(second, 3) || 1)) * 100)}<small>应收余额　${money(sum(second, 3) - sum(second, 4))}</small></section></div>
<div class="analysis"><section class="panel"><h2>高价值客户分布<small>战略及核心客户 · 年度合同额</small></h2><svg viewBox="0 0 550 285" class="plot">${ranks.map(([name, v], i) => `<g transform="translate(0 ${i * 46 + 12})"><text y="17">${name}</text><rect x="90" width="360" height="20" rx="3" fill="#f5f7fc"/><rect x="90" width="${(360 * v) / (ranks[0][1] || 1)}" height="20" rx="3" fill="${i ? "#817af7" : "#4f46e5"}"/><text x="538" y="16" text-anchor="end">${wan(v)}</text></g>`).join("")}</svg></section>
<section class="panel"><h2>即将到期合同 <em>${due.length}</em>${btn("go:2", "合同中心", "link")}</h2>${due.map((r) => btn("found:1:" + second.indexOf(r), `<time>${r[5].slice(5)}</time><span>${esc(r[1])}<small>${esc(r[2])}</small></span><b>${wan(r[3])}</b>`, "expiry")).join("") || "<p>暂无待续签合同</p>"}${btn("go:1", "查看企业客户档案" + ic("arrow"), "wide")}</section></div>`;
  }
  function extra(i) {
    return (
      "<h1>" +
      pages[i] +
      '</h1><section class="panel">' +
      (i === 3
        ? ["华信集成", "云辰数字", "中联智通", "凌云咨询", "蓝鲸科技"]
            .map(
              (name, k) =>
                `<div class="rank"><b>0${k + 1}</b>${name}${bar(96 - k * 14)}${480 - 70 * k} 万元</div>`,
            )
            .join("")
        : rules(["连续 30 天未跟进自动回收", "战略客户豁免回收", "回收前 3 天通知客户经理"])) +
      "</section>"
    );
  }
  open(0);
})();
