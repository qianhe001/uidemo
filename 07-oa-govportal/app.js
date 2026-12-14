(() => {
  "use strict";
  const cfg = {
      brand: "致远政企协同门户",
      user: "陈立新",
      role: "集团办公室",
      pages: ["政企门户工作台", "收发文与公文流转", "会议室与公务预约", "重点事项督办", "制度档案文库"],
      icons: ["home", "file", "calendar", "check", "book"],
      tabs: ["门户首页", "公文流转", "会议预约", "事项督办", "制度档案"],
      names: ["公文", "预约"],
      prefix: ["集办发", "HY"],
      filters: [
        [2, 3, 5],
        [2, 6],
      ],
      status: [5, 6],
      fields: [
        "文号|公文标题|公文类型:红头发文,收文登记,请示批复,纪要通知|缓急:特急,加急,平件|拟稿部门|流转状态:拟稿中,核稿中,领导签发,已印发,已归档|正文:textarea",
        "预约编号|会议主题|会议室:一号报告厅,党委会议室,多功能厅A,视频会议室B|主持人|会议时间段|参会人数:count|审批状态:待确认,已批准,进行中,已取消",
      ],
      rows: [
        "关于开展年度经营目标考核工作的通知 红头发文 加急 人力资源部 拟稿中 请各单位对照年度经营责任书完成自评，汇总佐证材料，于本月二十日前报送集团人力资源部。\n关于做好冬季安全生产工作的通知 红头发文 特急 安全管理部 核稿中 请各单位立即组织重点场所隐患排查，落实值班制度，确保冬季生产运行平稳有序。\n集团数字化转型专题会议纪要 纪要通知 平件 集团办公室 领导签发 会议审议通过数字化转型年度实施方案，要求各牵头部门细化工作计划，按月通报进度。\n关于加强预算执行管理的通知 红头发文 平件 财务管理部 已印发 请严格执行年度预算安排，规范各项支出审批程序，强化预算执行动态监测。\n关于省公司办公楼改造项目的批复 请示批复 加急 规划发展部 已印发 原则同意办公楼改造方案，请严格按照批复概算推进项目建设。\n关于报送科技创新成果的函 收文登记 平件 科技创新部 已归档 请梳理本年度重点科技成果，按要求报送成果清单及应用情况。\n关于调整领导班子联系点的通知 红头发文 平件 党委工作部 已印发 请各联系单位主动对接，及时汇总基层意见建议，做好跟踪反馈。\n第四季度经营分析会议纪要 纪要通知 加急 运营管理部 核稿中 请有关部门按照会议要求推进重点项目收尾工作，逐项落实责任。\n关于加强固定资产盘点工作的通知 红头发文 平件 财务管理部 已归档 各部门应确保账实相符，盘点结果经负责人签字后统一报送。\n关于组织青年干部培训的请示 请示批复 平件 党委工作部 拟稿中 拟于下月组织青年干部专题培训，重点开展管理能力提升课程，妥否请批示。",
        "集团经营调度例会 一号报告厅 陈立新 09:00-10:00 86 待确认\n党委理论学习中心组学习 党委会议室 刘明远 10:00-11:30 18 已批准\n信息化建设项目评审 多功能厅A 王琪 11:00-12:00 26 进行中\n省公司安全生产视频会 视频会议室B 张博文 14:00-15:30 38 已批准\n年度预算编制协调会 党委会议室 何建 15:30-16:30 16 待确认\n职工代表座谈会 多功能厅A 郑雪 16:30-17:30 30 已取消\n青年干部培训动员会 一号报告厅 徐东 14:00-16:00 110 已批准\n科技创新委工作会议 党委会议室 王琪 08:00-09:00 12 已批准\n重点项目推进会 视频会议室B 李建军 09:30-10:30 21 已取消\n档案工作专题培训 多功能厅A 张蕾 13:30-15:00 28 待确认",
      ],
      orgs: ["集团总部机关", "省公司运营中心"],
      add: ["起草公文", "新增预约"],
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
  const logo = `<svg viewBox="0 0 40 40" fill="none" stroke="#ffda87"><circle cx="20" cy="20" r="18" stroke-width="2"/><path d="M6 17l14-8 14 8zm2 2h24M7 30h26M9 28h22M12 20v7m5-7v7m6-7v7m5-7v7" stroke-width="2.2"/></svg>`;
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
      id = !t
        ? "集办发〔" + today.slice(0, 4) + "〕" + n++ + "号"
        : cfg.prefix[t] + "-" + today.slice(0, 4) + "-" + String(n++).padStart(3, "0");
    } while (used[t].has(id));
    return id;
  }
  const initial = cfg.rows.map((s, t) =>
    s.split("\n").map((line, i) => {
      const row = [code(t, 48 - i), ...line.split(" ")];
      if (t) row[4] = today + " " + row[4];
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
      `<header class="top">${brandBox}<div class="stampDate">${today}　${new Date().toLocaleDateString("zh-CN-u-ca-chinese", { month: "long", day: "numeric" })}<small>今日值班　集团办公室 · 8601</small></div>${btn("new:0", ic("file") + "快捷办文", "quick")}<span>${user}</span>${logout}</header><div class="desk"><aside><div class="unit"><b>${org}</b>${foldButton()}</div>${menu(0)}${group(0, "公文管理", [1, 4])}${group(1, "综合办公", [2, 3])}</aside><section class="work"><nav id="tabs"></nav><main id="main"></main></section></div>`;
    $("#app").classList.toggle("folded", folded);
  }
  function tabBar() {
    $("#tabs").innerHTML =
      iconBtn("left", "left", "向左滚动") +
      `<div id="strip">${opened.map((i) => `<div class="tab ${active === i ? "on" : ""}">${btn("go:" + i, tabs[i], "", pages[i])}${i ? iconBtn("close:" + i, "close", "关闭" + tabs[i]) : ""}</div>`).join("")}</div>` +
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
    if (i) closed.delete([1, 4].includes(i) ? 0 : 1);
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
    const move = (r, i) =>
      t
        ? (r[6] === "待确认" ? act("approve", i, "批准") : "") +
          (r[6] !== "已取消" ? act("cancel", i, "取消") : act("detail", i, "详情"))
        : act("detail", i, "预览") + (r[5] !== "已归档" ? act("nextDoc", i, steps[phases.indexOf(r[5])]) : "");
    const content = table(
      t
        ? ["预约编号", "会议主题", "会议室", "主持人", "会议时间段", "人数", "审批状态", "操作"]
        : ["文号", "公文标题", "公文类型", "缓急", "拟稿部门", "流转状态", "操作"],
      (r, i) => [
        esc(r[0]),
        detail(r, i),
        esc(r[2]),
        t ? esc(r[3]) : tag(r[3]),
        esc(r[4]),
        ...(t ? [r[5], tag(r[6])] : [tag(r[5])]),
        move(r, i) + actions(i),
      ],
    );
    return `<section class="paper"><h2>${pages[t + 1]}${add}</h2><div id="inline"></div><div class="tools">${tools}</div>${page.length ? content : empty}${pager}</section>`;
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
    const body = `<div class="fields">${indices.map((j) => field(t, j, row[j] ?? (t && j === 4 ? today + " 09:00-10:00" : ""))).join("")}</div><div id="warning" role="alert"></div>`;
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
        const match = draft[4].match(
          /^(\d{4}-\d\d-\d\d) ([01]\d:[0-5]\d|2[0-3]:[0-5]\d)-([01]\d:[0-5]\d|2[0-3]:[0-5]\d)$/,
        );
        if (
          !match ||
          match[2] >= match[3] ||
          Number.isNaN(Date.parse(match[1])) ||
          iso(new Date(match[1] + "T12:00:00")) !== match[1]
        )
          return fail("请按 " + today + " 09:00-10:00 的格式填写有效时间段");
      }
      if (isNew) {
        db.rows[t].unshift(draft);
        db.seq[t]++;
      } else db.rows[t][i] = draft;
      commit(names[t] + (isNew ? "已新增" : "已更新"), t);
    }
    const area = $("#inline");
    area.innerHTML = `<form id="draft"><h3>${title}</h3>${body}<footer>${btn("discard", "取消", "outline")}<button class="primary">保存${names[t]}</button></footer></form>`;
    $("#draft").onsubmit = (e) => {
      e.preventDefault();
      submit(Object.fromEntries(new FormData(e.target)));
    };
    $("#main").scrollTop = 0;
    $("#draft input").focus();
  }
  function details(t, i) {
    const row = db.rows[t][i];
    const info = `<dl>${fields[t].map((f, j) => `<dt>${f.label}</dt><dd>${f.type === "money" ? money(row[j]) : esc(row[j])}</dd>`).join("")}</dl>`;
    if (t) return show("公务预约详情", info);
    show(
      "红头公文预览",
      `<div class="redDoc"><div>${esc(row[3])}　·　${esc(row[2])}</div><h1>${org}文件</h1><center>${esc(row[0])}</center><h2>${esc(row[1])}</h2>各直属单位、总部各部门：<p>${esc(row[6])}</p><div class="sign">${esc(row[4])}<br>${new Date().toLocaleDateString("zh-CN", { dateStyle: "long" })}</div></div>`,
      "preview",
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
    if (el.id === "library") all(".archive").forEach((b) => (b.hidden = !b.textContent.includes(el.value.trim())));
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
      case "discard":
        $("#inline").replaceChildren();
        break;
      case "nextDoc":
        row[5] = phases[phases.indexOf(row[5]) + 1];
        commit("公文已流转至" + row[5]);
        break;
      case "approve":
      case "cancel":
        row[6] = action === "approve" ? "已批准" : "已取消";
        commit("预约" + row[6]);
        break;
      case "archive":
        show(archive[i][0], "<p>" + archive[i][1] + "</p><p>" + archive[i][2] + "</p>");
        break;
      case "preview":
        details(0, i);
        break;
    }
  });
  const phases = fields[0][5].values,
    steps = ["送核稿", "核稿", "签发", "归档"];
  const tasks = [
    ["年度经营目标责任制考核", 86],
    ["重点工程竣工验收", 72],
    ["集团信息系统整合", 63],
    ["安全生产专项排查", 95],
    ["总部资产清查", 78],
  ];
  const archive = [
    ["集团公文处理办法", "集团办公室 · 2026 年修订", "公文办理实行拟稿、核稿、签发、印发、归档全流程登记。"],
    [
      "会议管理实施细则",
      "集团办公室 · 2025 年修订",
      "会议实行分类审批，主办部门应提前登记会议主题、主持人及人数。",
    ],
    ["差旅费管理办法", "财务管理部 · 2026 年修订", "出差须事前申报行程及预算，结束后及时办理报销手续。"],
    ["固定资产管理制度", "财务管理部 · 2025 年修订", "资产管理实行归口负责、定期盘点、动态登记。"],
  ];
  function supervision(items) {
    return items
      .map(([name, n]) => `<div class="supervise">${name}<b>${n}%</b>${bar(n, "#c48732")}</div>`)
      .join("");
  }
  function home() {
    const pending = first.filter((r) => phases.indexOf(r[5]) < 3).length;
    const rooms = second
      .filter((r) => r[4].startsWith(iso()) && r[6] !== "已取消")
      .sort((a, b) => a[4].localeCompare(b[4]));
    return `<div class="headline"><h1>${org} · 协同门户</h1><span>${dateLabel}　　${role}　${user}</span></div>
<div class="summary">${btn("go:1", ic("file", 34) + "<span>待办公文<strong>" + pending + " <small>件</small></strong></span>")}${btn("go:3", ic("check", 34) + "<span>本月办结率<strong>94.6%</strong></span>")}${btn("go:2", ic("calendar", 34) + "<span>今日会议<strong>" + rooms.length + " <small>场</small></strong></span>")}${btn("go:4", ic("book", 34) + "<span>制度档案<strong>" + archive.length + " <small>份</small></strong></span>")}</div>
<div class="gazette"><section class="paper"><h2>公文通知${btn("go:1", "更多 〉", "link")}</h2>${first
      .slice(0, 6)
      .map((r, i) =>
        btn("preview:" + i, `<b>〔${r[3]}〕</b><span>${esc(r[1])}</span><small>${esc(r[4])}</small>`, "doc"),
      )
      .join(
        "",
      )}</section><section class="paper"><h2>重点事项督办${btn("go:3", "更多 〉", "link")}</h2>${supervision(tasks.slice(0, 4))}</section></div>
<section class="paper"><h2>今日会议安排${btn("new:1", "预约会议室", "link")}</h2><div class="rooms">${rooms.map((r) => btn("found:1:" + second.indexOf(r), `<b>${esc(r[4].slice(11))}　${esc(r[2])}</b><span>${esc(r[1])}</span><small>主持人　${esc(r[3])} · ${esc(r[6])}</small>`)).join("") || "<p>今天暂无会议安排</p>"}</div></section>`;
  }
  function extra(i) {
    return `<section class="paper"><h2>${pages[i]}</h2>${i === 3 ? supervision(tasks) : `<div class="tools"><input id="library" type="search" placeholder="按制度名称、部门检索"></div>${archive.map(([name, meta], k) => btn("archive:" + k, ic("book", 26) + "<span>" + name + "<small>" + meta + "</small></span>", "archive")).join("")}`}</section>`;
  }
  open(0);
})();
