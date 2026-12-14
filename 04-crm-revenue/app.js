(() => {
  "use strict";
  const cfg = {
      brand: "星云营收 CRM",
      user: "林晓悦",
      role: "销售主管",
      pages: ["增长漏斗工作台", "商机管道管理", "潜在线索池", "营收预测报表", "自动化营销规则"],
      icons: ["home", "layers", "people", "chart", "bolt"],
      tabs: ["工作台", "商机管道", "线索池", "营收预测", "营销规则"],
      names: ["商机", "线索"],
      prefix: ["OP", "LD"],
      filters: [
        [3, 6],
        [4, 6],
      ],
      status: [3, 6],
      fields: [
        "商机编号|商机名称|关联客户|销售阶段:初步接洽,需求确认,方案报价,商务谈判,赢单,输单|预计成交额（¥）:money|成交概率（%）:percent|负责销售|预计结单日:date",
        "线索编号|客户公司|联系人|手机号:tel|来源渠道:官网留资,市场活动,渠道转介,电话外呼|线索评分:percent|跟进状态:待分配,跟进中,已转化,无效线索",
      ],
      rows: [
        "企业协作套件扩容 澄海数科 商务谈判 486000 90 林晓悦 18\n华东门店会员中台 七里茶集 方案报价 328000 65 韩旭 21\n智能仓配项目 云栖物流 需求确认 216000 40 江黎 23\n全渠道营销年框 棠梨美妆 商务谈判 752000 85 林晓悦 26\n销售云二期 恒远智造 初步接洽 196000 15 沈楠 27\n总部数据看板 星禾食品 赢单 368000 100 江黎 09\n出海业务增长计划 小满家居 方案报价 428000 55 韩旭 28\n导购助手试点 启明眼镜 输单 89000 0 沈楠 04\n售后工单平台 北辰电气 需求确认 168000 35 江黎 25\n年度服务续签 拾光文旅 赢单 526000 100 林晓悦 06",
        "杭州岸芷科技 陈嘉 13858067291 官网留资 96 跟进中\n上海荣景商贸 蔡慧 18621690873 市场活动 87 待分配\n南京盛泰机械 陆飞 15951872931 渠道转介 83 跟进中\n苏州清越光电 冯泽 13962173092 电话外呼 62 待分配\n宁波川岛供应链 严宁 13777158361 官网留资 89 跟进中\n无锡源合材料 潘静 18961839206 市场活动 53 无效线索\n合肥研思教育 蒋琳 15656082038 电话外呼 68 跟进中\n温州品格生活 秦宇 13587763412 渠道转介 91 待分配\n绍兴竹林纺织 李乐 15857582176 官网留资 72 跟进中\n上海星禾食品 王安 13601958243 市场活动 99 已转化",
      ],
      orgs: ["华东增长团队", "大客户部"],
      add: ["新建商机", "新增线索"],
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
  const logo = `<svg viewBox="0 0 40 40"><g fill="none" stroke="#ff5c35" stroke-width="4"><circle cx="24" cy="19" r="9"/><path d="M24 10V3M17 13 7 7m11 19L8 36"/></g><g fill="#ff5c35"><circle cx="6" cy="7" r="5"/><circle cx="24" cy="4" r="4"/><circle cx="8" cy="35" r="4"/></g></svg>`;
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
      if (!t) row[7] = today.slice(0, 8) + row[7];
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
      `<header class="top">${brandBox}${btn("quick", ic("plus", 21), "primary", "快速新建")}${globalSearch}<div class="goal">季度业绩目标　<b>76%</b>${bar(76)}</div>${btn("profile", person + ic("down", 15), "profile", "个人菜单")}</header>
<div class="desk"><aside><div class="team">${ic("layers", 22)}<b>${org}</b></div>${menu(0)}<h4>销售管理</h4>${menu(1)}${menu(2)}<h4>增长工具</h4>${menu(3)}${menu(4)}<div class="bottom">${foldButton()}<span>折叠侧栏</span></div></aside><section class="work"><nav id="tabs"></nav><main id="main"></main></section></div>`;
    $("#app").classList.toggle("folded", folded);
  }
  function tabBar() {
    $("#tabs").innerHTML =
      iconBtn("left", "left", "向左滚动") +
      `<div id="strip">${opened.map((i) => `<div class="tab ${active === i ? "on" : ""}">${btn("go:" + i, (i === active ? "<b></b>" : "") + tabs[i], "", pages[i])}${i ? iconBtn("close:" + i, "close", "关闭" + tabs[i]) : ""}</div>`).join("")}</div>` +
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
      n = 6,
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
    const switcher = t
      ? ""
      : `<div class="switch">${["列表", "看板"].map((name, i) => btn("view:" + i, ic(i ? "board" : "list", 16) + name, state.view === i ? "current" : "")).join("")}</div>`;
    const advance = (r, i) =>
      !t
        ? stages.indexOf(r[3]) < 4
          ? act("advance", i, "推进")
          : act("detail", i, "详情")
        : !["已转化", "无效线索"].includes(r[6])
          ? act("convert", i, "转化为商机")
          : act("detail", i, "详情");
    const heading = `<div class="heading"><h1>${pages[t + 1]}</h1>${switcher}${add}</div>`;
    let content;
    if (state.view) {
      content = `<div class="lanes">${stages
        .map((stage, k) => {
          const matches = page.filter(({ r }) => r[3] === stage);
          return `<section style="--stage:${colors[k]}"><h3>${stage} · ${matches.length}</h3>${matches.map(({ r, i }) => `<div class="deal">${pick(i)} ${detail(r, i)}<p>${esc(r[2])}</p><b>${money(r[4])}</b><p>${esc(r[6])} · ${r[5]}%</p>${advance(r, i)}${actions(i)}</div>`).join("") || "<small>本页暂无商机</small>"}</section>`;
        })
        .join("")}</div>`;
    } else
      content = table(
        t
          ? ["客户公司 / 编号", "联系人", "手机号码", "来源渠道", "评分", "跟进状态", "操作"]
          : ["商机名称 / 编号", "关联客户", "销售阶段", "预计成交额", "概率", "销售", "预计结单日", "操作"],
        (r, i) => [
          detail(r, i) + "<small>" + esc(r[0]) + "</small>",
          esc(r[2]),
          ...(t
            ? [esc(r[3]), esc(r[4]), `<strong class="amber">${ic("star", 14)} ${r[5]}</strong>`, tag(r[6])]
            : [tag(r[3]), money(r[4]), r[5] + "%", esc(r[6]), esc(r[7])]),
          advance(r, i) + actions(i),
        ],
      );
    return (
      heading +
      `<section class="panel"><div class="tools">${tools}</div>${page.length ? content : empty}${pager}</section>`
    );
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

      if (isNew) {
        db.rows[t].unshift(draft);
        db.seq[t]++;
      } else db.rows[t][i] = draft;
      commit(names[t] + (isNew ? "已新增" : "已更新"), t);
    }
    show(title, body, t ? "" : "drawer", submit);
  }
  function details(t, i) {
    const row = db.rows[t][i];
    const info = `<dl>${fields[t].map((f, j) => `<dt>${f.label}</dt><dd>${f.type === "money" ? money(row[j]) : esc(row[j])}</dd>`).join("")}</dl>`;
    show(names[t] + "详情", info);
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
      case "rule":
        db.rules[i] = !db.rules[i];
        commit("规则已" + (db.rules[i] ? "启用" : "停用"));
        break;
      case "profile":
        popup(el, `<p>${user} · ${org}</p>${logout}`);
        break;
      case "quick":
        popup(el, cfg.add.map((v, k) => btn("new:" + k, ic("plus") + v)).join(""));
        break;
      case "view":
        s.view = i;
        s.page = 1;
        render();
        break;
      case "advance": {
        const next = stages.indexOf(row[3]) + 1;
        row[3] = stages[next];
        row[5] = String([15, 40, 65, 85, 100][next]);
        commit("商机已推进至" + row[3]);
        break;
      }
      case "convert": {
        if (row[6] === "已转化") break;
        row[6] = "已转化";
        first.unshift([
          code(0, db.seq[0]++),
          row[1] + "合作项目",
          row[1],
          stages[0],
          "0",
          "15",
          user,
          iso(new Date(Date.now() + 30 * 86400000)),
        ]);
        states[0] = reset();
        commit("已转化为商机，可在商机管道查看");
        break;
      }
    }
  });
  function rules(labels) {
    return labels
      .map((v, k) => btn("rule:" + k, v + "<i></i>", "rule " + (db.rules[k] ? "enabled" : "")))
      .join("");
  }
  const stages = fields[0][3].values,
    colors = ["#ff5c35", "#ff8351", "#ffad75", "#00bda5", "#009da9", "#8394a3"];
  function spark(i) {
    const line = [
      "M0 41L16 30 30 35 46 18 62 22 78 8 94 14 110 3",
      "M0 44L16 33 32 36 48 26 64 11 80 18 96 7 110 10",
      "M0 38L16 43 32 20 48 28 64 17 80 23 96 6 110 4",
      "M0 40L16 24 32 32 48 12 64 17 80 11 96 16 110 4",
    ][i];
    return `<svg viewBox="0 0 112 52"><defs><linearGradient id="g${i}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".32"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="${line}V52H0" fill="url(#g${i})"/><path d="${line}" stroke="currentColor" stroke-width="3" fill="none" stroke-linejoin="round"/></svg>`;
  }
  function home() {
    const leadCount = second.length + 118;
    const focus = first.filter((r) => stages.indexOf(r[3]) < 4).slice(0, 5);
    return `<div class="heading"><div><h1>增长漏斗工作台</h1><small>${dateLabel}　·　${org}</small></div>${btn("new:0", ic("plus") + "新建商机", "primary")}</div>
<div class="metrics">${[
      ["本月新增线索", leadCount, "18.2"],
      [
        "在途商机金额",
        "¥" +
          wan(
            sum(
              first.filter((r) => stages.indexOf(r[3]) < 4),
              4,
            ),
          ),
        "12.6",
      ],
      [
        "本月赢单金额",
        "¥" +
          wan(
            sum(
              first.filter((r) => r[3] === "赢单"),
              4,
            ),
          ),
        "23.5",
      ],
      ["线索转化率", "32.8%", "6.4"],
    ]
      .map(
        ([label, value, rate], i) =>
          `<section style="--accent:${[colors[0], colors[4], colors[1], colors[3]][i]}"><div>${ic(["people", "layers", "chart", "bolt"][i])}${label}</div><strong>${value}</strong><small>较上月　<b>↑ ${rate}%</b></small>${spark(i)}</section>`,
      )
      .join("")}</div>
<div class="duo"><section class="panel"><h2>销售漏斗<small>本月累计</small></h2><div class="funnel">${["潜在线索", "需求确认", "方案报价", "商务谈判", "赢单"].map((l, i) => `<div><span>${l}</span><div><b style="width:${100 - 16 * i}%;background:${colors[i]}">${[leadCount, 86, 52, 31, 18][i]}</b></div><small>${+(([leadCount, 86, 52, 31, 18][i] / leadCount) * 100).toFixed(1)}%</small></div>`).join("")}</div><div class="note">${ic("bolt")} 从线索到赢单，平均成交周期 <b>24 天</b></div></section>
<section class="panel"><h2>本月重点商机${btn("go:1", "全部商机" + ic("right", 14), "link")}</h2>${focus.map((r, i) => btn("found:0:" + first.indexOf(r), `${avatar(r[2], i)}<span>${esc(r[1])}<small>${esc(r[2])} · ${esc(r[7].slice(5))} 结单</small></span><b>${money(r[4])}<small>${esc(r[3])}</small></b>`, "focus")).join("") || "<p>暂无待跟进商机</p>"}</section></div>`;
  }
  function extra(i) {
    return (
      "<h1>" +
      pages[i] +
      '</h1><section class="panel">' +
      (i === 3
        ? `<h2>营收趋势 · 万元<small>近六个月及下月预测</small></h2><svg viewBox="0 0 760 310" class="plot">${[0, 1, 2, 3, 4].map((j) => `<path d="M55 ${255 - j * 55}h660" stroke="#eae2db"/><text x="15" y="${260 - j * 55}">${j * 50}</text>`).join("")}<path d="M65 188L170 145 275 164 380 108 485 132 590 81" fill="none" stroke="#ff5c35" stroke-width="4"/><path d="M590 81L695 39" stroke-dasharray="7 5" stroke="#00a4bd" stroke-width="4"/>${[188, 145, 164, 108, 132, 81, 39].map((y, k) => `<circle cx="${65 + k * 105}" cy="${y}" r="6" fill="${k === 6 ? "#00a4bd" : "#ff5c35"}"/><text x="${50 + k * 105}" y="285">${k === 6 ? "预测" : k === 5 ? "本月" : 5 - k + "月前"}</text>`).join("")}</svg>`
        : rules(["官网留资自动分配销售", "高分线索提醒客户经理", "沉默客户唤醒邮件"])) +
      "</section>"
    );
  }
  open(0);
})();
