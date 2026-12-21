/* Interactive model illustrations for the Research pages.
   Headline metrics are taken from the published case studies; intermediate
   trajectories are stylised so visitors can see how the models behave. */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var FONT = "Arial, 'Microsoft YaHei', 'PingFang SC', 'Noto Sans CJK SC', sans-serif";
  var lang = (document.documentElement.lang || "zh-CN").toLowerCase().indexOf("en") === 0 ? "en" : "zh";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var I18N = {
    zh: {
      note: "交互式模型机理示意（关键指标取自论文算例）",
      play: "播放",
      pause: "暂停",
      year: "年份",
      hour: "时刻",
      route: "路线",
      eafOnly: "仅 EAF",
      eafDri: "EAF+DRI",
      h2price: "氢价情景",
      h2base: "基准氢价",
      h2cut: "2033 年起氢价 −30%",
      mixTitle: "产能结构（示意）",
      pathTitle: "2025–2050 路径演进",
      kpiCost: "累计折现总成本（EAF+DRI 相对仅 EAF）",
      kpiEmis: "累计运行碳排放（EAF+DRI 相对仅 EAF）",
      kpiH2: "全氢路线采用时点",
      h2YearBase: "2048 年",
      h2YearCut: "2040 年",
      h2YearNa: "仅 EAF 路线不采用全氢 DRI",
      techExternal: "外购钢坯/钢材",
      techScrap: "废钢 EAF",
      techNg: "天然气 DRI + CCS",
      techMix: "天然气–氢混合 DRI",
      techH2: "全氢 DRI",
      transHintBase: "基准氢价下，EAF+DRI 路线在 2048 年转入全氢 DRI。",
      transHintCut: "自 2033 年起氢价额外下降 30% 时，全氢采用由 2048 年提前至 2040 年。中间年份的混合过渡为示意。",
      transHintEaf: "仅 EAF 路线在停用外购后以废钢电弧炉为主，不进入氢基直接还原。",
      transCaption: "路径分段依据论文基准氢价图示；−30% 情景仅锁定已发表的全氢采用年份。成本 +18.1% 与排放 −41.0% 为论文给出的路线比较。",
      makespan: "最大完工时间",
      bess: "电池储能",
      bessOn: "BESS 开（5 MW / 20 MWh）",
      bessOff: "BESS 关",
      paretoTitle: "成本—工期帕累托前沿（示意）",
      ganttTitle: "24 h 工序排产与电价 / 风光出力",
      kpiMs: "当前最大完工时间",
      kpiElec: "电费与排放成本",
      kpiInd: "间接排放",
      vsBase: "相对 785 min 固定排产基准",
      publishedCase: "已发表算例终点",
      needBess: "论文 −68.5% / −83.5% 对应 1430 min 且含 5 MW / 20 MWh 储能",
      interpNote: "中间点为示意插值，终点锁定论文指标",
      hintBaseBess: "相对 785 min 固定排产基准。中间点为示意插值，终点锁定论文指标。",
      hintBaseNoBess: "相对 785 min 固定排产基准。论文 −68.5% / −83.5% 对应 1430 min 且含 5 MW / 20 MWh 储能。",
      hintPublished: "已发表算例终点：电费与排放成本 −68.5%，间接排放 −83.5%。",
      hintInterp: "中间点为示意插值，终点锁定论文指标。",
      schCaption: "帕累托曲线形状参照论文图示；电费与排放成本 −68.5%、间接排放 −83.5% 仅在 1430 min、光伏 10 MW、风电 10 MW、储能 5 MW / 20 MWh 时作为已发表终点显示。排产条带为机理示意。",
      peak: "峰时电价",
      pv: "光伏 10 MW",
      wind10: "风电 10 MW",
      mode: "运行方案",
      baseline: "基准：533.8 k£",
      optimal: "协同最优：221.1 k£，−58.58%",
      flowTitle: "工艺与能量流（示意）",
      chartTitle: "24 h 电价、风电与 PEMEL / EAF 功率",
      kpiOpCost: "总运行成本",
      kpiSave: "相对基准降幅",
      tank: "储氢罐",
      windFarm: "风电",
      grid: "电网",
      pemel: "PEM 电解槽",
      shaft: "竖炉 / DRI",
      eaf: "电弧炉",
      batches: "批次",
      h2Caption: "最优方案曲线形状参照论文日前调度图；533.8 k£、221.1 k£ 与 −58.58% 为论文给出的总运行成本。小时轨迹为示意，用于展示低价/大风时段制氢、储氢缓冲与电弧炉避峰。",
      baselineHint: "基准方案下电解与电弧炉较少跟踪电价和风电，储氢缓冲作用较弱。",
      optimalHint: "协同最优方案在低价或大风时段提高电解功率，储氢罐缓冲波动，电弧炉批次避开电价高峰。",
      price: "电价",
      windP: "风电",
      pemelP: "PEMEL 功率",
      eafP: "EAF 功率",
      soc: "储氢状态",
      noJs: "请启用 JavaScript 以查看交互式模型示意。"
    },
    en: {
      note: "Interactive model illustration (headline metrics from published case study)",
      play: "Play",
      pause: "Pause",
      year: "Year",
      hour: "Hour",
      route: "Route",
      eafOnly: "EAF-only",
      eafDri: "EAF+DRI",
      h2price: "Hydrogen price",
      h2base: "Baseline H₂ price",
      h2cut: "−30% H₂ price from 2033",
      mixTitle: "Capacity mix (illustration)",
      pathTitle: "Pathway evolution, 2025–2050",
      kpiCost: "Cumulative discounted total cost (EAF+DRI vs EAF-only)",
      kpiEmis: "Cumulative operational emissions (EAF+DRI vs EAF-only)",
      kpiH2: "Full-H₂ adoption year",
      h2YearBase: "2048",
      h2YearCut: "2040",
      h2YearNa: "EAF-only does not adopt full-H₂ DRI",
      techExternal: "External procurement",
      techScrap: "Scrap EAF",
      techNg: "NG-DRI + CCS",
      techMix: "Mixed NG–H₂ DRI",
      techH2: "Full-H₂ DRI",
      transHintBase: "Under the baseline hydrogen price, the EAF+DRI route switches to full-H₂ DRI in 2048.",
      transHintCut: "A further 30% hydrogen-price reduction from 2033 advances full-H₂ adoption from 2048 to 2040. The mixed years in between are illustrative.",
      transHintEaf: "After external procurement ends, the EAF-only route stays with scrap-based EAF steelmaking and does not enter hydrogen DRI.",
      transCaption: "Pathway segments follow the published baseline-price figure. The −30% scenario locks only the published full-H₂ adoption year. +18.1% cost and −41.0% emissions are the published route comparison.",
      makespan: "Makespan",
      bess: "Battery storage",
      bessOn: "BESS on (5 MW / 20 MWh)",
      bessOff: "BESS off",
      paretoTitle: "Cost–makespan Pareto front (illustration)",
      ganttTitle: "24 h process schedule with tariff / PV / wind",
      kpiMs: "Current makespan",
      kpiElec: "Electricity & emission cost",
      kpiInd: "Indirect emissions",
      vsBase: "versus the fixed 785 min schedule",
      publishedCase: "Published case-study endpoint",
      needBess: "The published −68.5% / −83.5% figures are for 1430 min with 5 MW / 20 MWh storage",
      interpNote: "Intermediate points are illustrative interpolations; the endpoint locks the published metrics",
      hintBaseBess: "Versus the fixed 785 min schedule. Intermediate points are illustrative; the endpoint locks the published metrics.",
      hintBaseNoBess: "Versus the fixed 785 min schedule. The published −68.5% / −83.5% figures are for 1430 min with 5 MW / 20 MWh storage.",
      hintPublished: "Published case-study endpoint: electricity and emission cost −68.5%, indirect emissions −83.5%.",
      hintInterp: "Intermediate points are illustrative interpolations; the endpoint locks the published metrics.",
      schCaption: "Pareto-curve shape follows the published figure. Electricity and emission cost −68.5% and indirect emissions −83.5% are shown as published endpoints only at 1430 min with 10 MW PV, 10 MW wind and 5 MW / 20 MWh storage. Gantt bars are a mechanism illustration.",
      peak: "Peak tariff",
      pv: "PV 10 MW",
      wind10: "Wind 10 MW",
      mode: "Operating scheme",
      baseline: "Baseline: 533.8 k£",
      optimal: "Optimal coordinated: 221.1 k£, −58.58%",
      flowTitle: "Process and energy flows (illustration)",
      chartTitle: "24 h price, wind, and PEMEL / EAF power",
      kpiOpCost: "Total operating cost",
      kpiSave: "Reduction versus baseline",
      tank: "H₂ storage",
      windFarm: "Wind",
      grid: "Grid",
      pemel: "PEM electrolyser",
      shaft: "Shaft furnace / DRI",
      eaf: "EAF",
      batches: "batches",
      h2Caption: "Optimal-scheme curve shapes follow the published day-ahead figure. 533.8 k£, 221.1 k£ and −58.58% are the published operating costs. Hourly traces are illustrative, showing electrolysis in cheap or windy hours, tank buffering, and EAF batches avoiding price peaks.",
      baselineHint: "In the baseline scheme, electrolysis and EAF operation track price and wind only weakly, so the tank provides little buffering.",
      optimalHint: "The coordinated optimum raises electrolyser power in cheap or windy hours; the tank buffers variability and EAF batches avoid price peaks.",
      price: "Price",
      windP: "Wind",
      pemelP: "PEMEL power",
      eafP: "EAF power",
      soc: "H₂ state of charge",
      noJs: "Enable JavaScript to view the interactive model illustration."
    }
  };

  var T = I18N[lang];

  var TECH_COLOR = {
    external: "#d97868",
    scrap: "#2c3e6b",
    ngdri: "#8b9098",
    mixed: "#8fbf8a",
    fullh2: "#3d8b4a"
  };

  function el(name, attrs, children) {
    var node = document.createElement(name);
    setAttrs(node, attrs);
    append(node, children);
    return node;
  }

  function svg(name, attrs, children) {
    var node = document.createElementNS(SVG_NS, name);
    setAttrs(node, attrs);
    append(node, children);
    return node;
  }

  function setAttrs(node, attrs) {
    if (!attrs) return;
    Object.keys(attrs).forEach(function (key) {
      var value = attrs[key];
      if (value === undefined || value === null || value === false) return;
      if (key === "className") {
        if (node instanceof SVGElement) node.setAttribute("class", value);
        else node.className = value;
      } else if (key === "text") {
        node.textContent = value;
      } else if (key.slice(0, 2) === "on" && typeof value === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else {
        node.setAttribute(key, value === true ? "" : String(value));
      }
    });
  }

  function append(node, children) {
    if (children == null) return;
    (Array.isArray(children) ? children : [children]).forEach(function (child) {
      if (child == null) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function ease(t) {
    return t * t * (3 - 2 * t);
  }

  function fmtHour(h) {
    var hh = Math.floor(h) % 24;
    var mm = Math.round((h - Math.floor(h)) * 60);
    if (mm === 60) {
      hh = (hh + 1) % 24;
      mm = 0;
    }
    return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
  }

  function toggleGroup(options, value, onChange, labelledBy) {
    var wrap = el("div", { className: "research-demo__toggle", role: "group", "aria-labelledby": labelledBy });
    options.forEach(function (opt) {
      wrap.appendChild(el("button", {
        type: "button",
        "aria-pressed": opt.id === value ? "true" : "false",
        text: opt.label,
        onClick: function () {
          onChange(opt.id);
        }
      }));
    });
    return wrap;
  }

  function refreshToggle(wrap, value) {
    Array.prototype.forEach.call(wrap.querySelectorAll("button"), function (btn, i) {
      btn.setAttribute("aria-pressed", wrap._ids[i] === value ? "true" : "false");
    });
  }

  function bindToggle(wrap, options) {
    wrap._ids = options.map(function (o) { return o.id; });
    return wrap;
  }

  function shell(title) {
    var root = el("div");
    root.appendChild(el("div", { className: "research-demo__head" }, [
      el("p", { className: "research-demo__title", text: title }),
      el("p", { className: "research-demo__note", text: T.note })
    ]));
    var body = el("div", { className: "research-demo__body" });
    root.appendChild(body);
    return { root: root, body: body };
  }

  function kpiBox(label, valueId, extraClass) {
    return el("div", { className: "research-demo__kpi" + (extraClass ? " " + extraClass : "") }, [
      el("dl", {}, [
        el("dt", { text: label }),
        el("dd", { id: valueId, text: "—" })
      ])
    ]);
  }

  /* ------------------------------------------------------------------ */
  /* Demo 1 — transition pathways                                        */
  /* ------------------------------------------------------------------ */

  function techForYear(year, route, cheapH2) {
    if (year < 2028) return "external";
    if (route === "eaf") return "scrap";
    if (year < 2030) return "scrap";
    var adopt = cheapH2 ? 2040 : 2048;
    if (cheapH2 && year >= 2033 && year < adopt) return "mixed";
    if (year < adopt) return "ngdri";
    return "fullh2";
  }

  function techLabel(id) {
    return {
      external: T.techExternal,
      scrap: T.techScrap,
      ngdri: T.techNg,
      mixed: T.techMix,
      fullh2: T.techH2
    }[id];
  }

  function initTransition(mount) {
    var state = { route: "dri", cheap: false, year: 2025, playing: false, timer: 0 };
    var ui = shell(lang === "zh" ? "钢厂低碳转型路径规划" : "Low-carbon steelmaking transition planning");
    var routeId = mount.id + "-route";
    var priceId = mount.id + "-price";
    var yearId = mount.id + "-year";

    var controls = el("div", { className: "research-demo__controls" });
    var routeGroup = el("div", { className: "research-demo__group" }, [
      el("span", { className: "research-demo__label", id: routeId, text: T.route })
    ]);
    var routeToggle = bindToggle(toggleGroup([
      { id: "eaf", label: T.eafOnly },
      { id: "dri", label: T.eafDri }
    ], state.route, function (id) { state.route = id; draw(); }, routeId), [
      { id: "eaf" }, { id: "dri" }
    ]);
    routeGroup.appendChild(routeToggle);

    var priceGroup = el("div", { className: "research-demo__group" }, [
      el("span", { className: "research-demo__label", id: priceId, text: T.h2price })
    ]);
    var priceToggle = bindToggle(toggleGroup([
      { id: "base", label: T.h2base },
      { id: "cut", label: T.h2cut }
    ], "base", function (id) { state.cheap = id === "cut"; draw(); }, priceId), [
      { id: "base" }, { id: "cut" }
    ]);
    priceGroup.appendChild(priceToggle);

    var playBtn = el("button", {
      type: "button",
      className: "research-demo__btn",
      "aria-pressed": "false",
      text: T.play,
      onClick: function () { setPlaying(!state.playing); }
    });

    var slider = el("input", {
      type: "range", min: "2025", max: "2050", step: "1", value: "2025",
      id: yearId, "aria-label": T.year
    });
    slider.addEventListener("input", function () {
      state.year = Number(slider.value);
      if (state.playing) setPlaying(false);
      draw();
    });
    var readout = el("span", { className: "research-demo__readout", text: "2025" });

    controls.appendChild(routeGroup);
    controls.appendChild(priceGroup);
    controls.appendChild(playBtn);
    controls.appendChild(el("div", { className: "research-demo__slider" }, [
      el("label", { className: "research-demo__label", for: yearId, text: T.year }),
      slider,
      readout
    ]));

    var kpis = el("div", { className: "research-demo__kpis", "aria-live": "polite" }, [
      kpiBox(T.kpiCost, mount.id + "-kpi-cost", "research-demo__kpi--cost"),
      kpiBox(T.kpiEmis, mount.id + "-kpi-emis", "research-demo__kpi--accent"),
      kpiBox(T.kpiH2, mount.id + "-kpi-h2")
    ]);

    var mixPanel = el("div", { className: "research-demo__panel" }, [
      el("h4", { text: T.mixTitle }),
      svg("svg", { viewBox: "0 0 640 118", role: "img", "aria-label": T.mixTitle })
    ]);
    var pathPanel = el("div", { className: "research-demo__panel" }, [
      el("h4", { text: T.pathTitle }),
      svg("svg", { viewBox: "0 0 640 168", role: "img", "aria-label": T.pathTitle })
    ]);
    var mixSvg = mixPanel.querySelector("svg");
    var pathSvg = pathPanel.querySelector("svg");
    var legend = el("ul", { className: "research-demo__legend" });
    ["external", "scrap", "ngdri", "mixed", "fullh2"].forEach(function (id) {
      legend.appendChild(el("li", {}, [
        el("span", { className: "research-demo__swatch", style: "background:" + TECH_COLOR[id] }),
        techLabel(id)
      ]));
    });
    var hint = el("p", { className: "research-demo__hint" });
    var caption = el("p", { className: "research-demo__caption", text: T.transCaption });

    ui.body.appendChild(controls);
    ui.body.appendChild(kpis);
    ui.body.appendChild(el("div", { className: "research-demo__stage" }, [mixPanel, pathPanel]));
    ui.body.appendChild(legend);
    ui.body.appendChild(hint);
    ui.body.appendChild(caption);
    mount.appendChild(ui.root);

    function setPlaying(on) {
      state.playing = on;
      playBtn.setAttribute("aria-pressed", on ? "true" : "false");
      playBtn.textContent = on ? T.pause : T.play;
      if (state.timer) {
        window.clearInterval(state.timer);
        state.timer = 0;
      }
      if (on) {
        if (state.year >= 2050) state.year = 2025;
        state.timer = window.setInterval(function () {
          state.year = state.year >= 2050 ? 2025 : state.year + 1;
          draw();
        }, reduceMotion ? 900 : 420);
      }
    }

    function draw() {
      refreshToggle(routeToggle, state.route);
      refreshToggle(priceToggle, state.cheap ? "cut" : "base");
      slider.value = String(state.year);
      readout.textContent = String(state.year);

      var dri = state.route === "dri";
      document.getElementById(mount.id + "-kpi-cost").textContent = dri ? "+18.1%" : "—";
      document.getElementById(mount.id + "-kpi-emis").textContent = dri ? "−41.0%" : "—";
      document.getElementById(mount.id + "-kpi-h2").textContent = !dri ? T.h2YearNa : (state.cheap ? T.h2YearCut : T.h2YearBase);
      hint.textContent = !dri ? T.transHintEaf : (state.cheap ? T.transHintCut : T.transHintBase);

      drawMix(mixSvg, techForYear(state.year, state.route, state.cheap), state.year);
      drawPath(pathSvg, state);
    }
    draw();
  }

  function drawMix(root, tech, year) {
    clear(root);
    root.appendChild(svg("rect", { x: 0, y: 0, width: 640, height: 118, fill: "#fff" }));
    root.appendChild(svg("text", {
      x: 20, y: 28, fill: "#5c6266", "font-size": 12, "font-family": FONT,
      text: year + "  ·  " + techLabel(tech) + "  ·  3.2 Mt"
    }));
    root.appendChild(svg("rect", {
      x: 20, y: 46, width: 600, height: 36, rx: 2, fill: TECH_COLOR[tech]
    }));
    root.appendChild(svg("text", {
      x: 320, y: 69, fill: "#fff", "font-size": 13, "font-family": FONT,
      "text-anchor": "middle", "font-weight": "bold", text: techLabel(tech)
    }));
    root.appendChild(svg("text", {
      x: 20, y: 104, fill: "#7a8288", "font-size": 11, "font-family": FONT, text: "0"
    }));
    root.appendChild(svg("text", {
      x: 620, y: 104, fill: "#7a8288", "font-size": 11, "font-family": FONT,
      "text-anchor": "end", text: "3.2 Mt"
    }));
  }

  function drawPath(root, state) {
    clear(root);
    root.appendChild(svg("rect", { x: 0, y: 0, width: 640, height: 168, fill: "#fff" }));
    var x0 = 36;
    var y0 = 22;
    var w = 580;
    var h = 108;
    var years = 26;
    var bw = w / years;
    root.appendChild(svg("line", { x1: x0, y1: y0 + h, x2: x0 + w, y2: y0 + h, stroke: "#c9d2d9" }));
    root.appendChild(svg("text", {
      x: 14, y: y0 + 12, fill: "#7a8288", "font-size": 10, "font-family": FONT, text: "3.2"
    }));
    root.appendChild(svg("text", {
      x: 14, y: y0 + h, fill: "#7a8288", "font-size": 10, "font-family": FONT, text: "0"
    }));

    for (var i = 0; i < years; i++) {
      var year = 2025 + i;
      var tech = techForYear(year, state.route, state.cheap);
      var x = x0 + i * bw;
      root.appendChild(svg("rect", {
        x: x + 0.6, y: y0, width: Math.max(1, bw - 1.2), height: h,
        fill: TECH_COLOR[tech],
        opacity: year === state.year ? 1 : 0.82
      }));
    }

    var cx = x0 + (state.year - 2025) * bw + bw / 2;
    root.appendChild(svg("line", {
      x1: cx, y1: y0 - 4, x2: cx, y2: y0 + h + 4, stroke: "#1f2a30", "stroke-width": 1.4
    }));
    [2025, 2030, 2035, 2040, 2045, 2050].forEach(function (yr) {
      var x = x0 + (yr - 2025) * bw + (yr === 2050 ? bw : bw / 2);
      if (yr === 2050) x = x0 + w;
      root.appendChild(svg("text", {
        x: x, y: y0 + h + 18, fill: "#7a8288", "font-size": 10, "font-family": FONT,
        "text-anchor": "middle", text: String(yr)
      }));
    });

    if (state.route === "dri") {
      var adopt = state.cheap ? 2040 : 2048;
      var ax = x0 + (adopt - 2025) * bw;
      root.appendChild(svg("line", {
        x1: ax, y1: y0, x2: ax, y2: y0 + h, stroke: "#3d8b4a",
        "stroke-width": 1.2, "stroke-dasharray": "3 3"
      }));
      root.appendChild(svg("text", {
        x: Math.min(ax + 4, 560), y: 16, fill: "#3d8b4a", "font-size": 10,
        "font-family": FONT, text: (lang === "zh" ? "全氢 " : "Full-H₂ ") + adopt
      }));
    }
  }

  /* ------------------------------------------------------------------ */
  /* Demo 2 — multi-objective EAF scheduling                             */
  /* ------------------------------------------------------------------ */

  var PARETO_MS = [785, 840, 890, 940, 990, 1040, 1105, 1165, 1230, 1310, 1430];
  var PARETO_FLEX = [1.00, 0.92, 0.84, 0.755, 0.67, 0.595, 0.528, 0.455, 0.388, 0.338, 0.328];
  var PARETO_BESS = [0.985, 0.90, 0.82, 0.735, 0.65, 0.575, 0.508, 0.438, 0.372, 0.322, 0.312];

  function interpPareto(ms, series) {
    if (ms <= PARETO_MS[0]) return series[0];
    if (ms >= PARETO_MS[PARETO_MS.length - 1]) return series[series.length - 1];
    for (var i = 1; i < PARETO_MS.length; i++) {
      if (ms <= PARETO_MS[i]) {
        var t = (ms - PARETO_MS[i - 1]) / (PARETO_MS[i] - PARETO_MS[i - 1]);
        return lerp(series[i - 1], series[i], t);
      }
    }
    return series[series.length - 1];
  }

  function tariffAt(hour) {
    if (hour >= 8 && hour < 11) return 1;
    if (hour >= 17 && hour < 21) return 0.95;
    if (hour >= 23 || hour < 7) return 0.35;
    return 0.62;
  }

  function pvAt(hour) {
    if (hour < 6 || hour > 19) return 0;
    var x = (hour - 12.5) / 4.2;
    return Math.max(0, 10 * Math.exp(-x * x));
  }

  function windAt(hour) {
    return 4.2 + 3.4 * Math.sin((hour - 2) / 24 * Math.PI * 2) + 1.6 * Math.sin(hour / 3.1);
  }

  function buildSchedule(makespan) {
    var slack = (makespan - 785) / (1430 - 785);
    var heats = [];
    var durations = [
      { eaf: 0.85, aod: 0.7, lf: 0.55, cc: 0.75 },
      { eaf: 0.85, aod: 0.7, lf: 0.55, cc: 0.75 },
      { eaf: 0.85, aod: 0.7, lf: 0.55, cc: 0.75 }
    ];
    var starts = [
      lerp(6.2, 0.8, slack),
      lerp(11.4, 9.6, slack),
      lerp(16.2, 19.4, slack)
    ];
    for (var i = 0; i < 3; i++) {
      var t = starts[i];
      var d = durations[i];
      var gap = lerp(0.08, 0.35 + slack * 0.55, slack);
      heats.push({ unit: "EAF", start: t, dur: d.eaf, heat: i + 1 });
      t += d.eaf + gap * 0.3;
      heats.push({ unit: "AOD", start: t, dur: d.aod, heat: i + 1 });
      t += d.aod + gap * 0.3;
      heats.push({ unit: "LF", start: t, dur: d.lf, heat: i + 1 });
      t += d.lf + gap * 0.25;
      heats.push({ unit: "CC", start: t, dur: d.cc, heat: i + 1 });
    }
    return heats;
  }

  function initScheduling(mount) {
    var state = { makespan: 785, bess: true };
    var ui = shell(lang === "zh" ? "电弧炉炼钢多目标调度" : "Multi-objective EAF scheduling");
    var msId = mount.id + "-ms";
    var bessId = mount.id + "-bess";

    var bessGroup = el("div", { className: "research-demo__group" }, [
      el("span", { className: "research-demo__label", id: bessId, text: T.bess })
    ]);
    var bessToggle = bindToggle(toggleGroup([
      { id: "on", label: T.bessOn },
      { id: "off", label: T.bessOff }
    ], "on", function (id) { state.bess = id === "on"; draw(); }, bessId), [
      { id: "on" }, { id: "off" }
    ]);
    bessGroup.appendChild(bessToggle);

    var slider = el("input", {
      type: "range", min: "785", max: "1430", step: "1", value: "785",
      id: msId, "aria-label": T.makespan
    });
    slider.addEventListener("input", function () {
      state.makespan = Number(slider.value);
      draw();
    });
    var readout = el("span", { className: "research-demo__readout", text: "785 min" });

    var controls = el("div", { className: "research-demo__controls" }, [
      bessGroup,
      el("div", { className: "research-demo__slider" }, [
        el("label", { className: "research-demo__label", for: msId, text: T.makespan }),
        slider,
        readout
      ])
    ]);

    var kpis = el("div", { className: "research-demo__kpis", "aria-live": "polite" }, [
      kpiBox(T.kpiMs, mount.id + "-kpi-ms"),
      kpiBox(T.kpiElec, mount.id + "-kpi-elec", "research-demo__kpi--accent"),
      kpiBox(T.kpiInd, mount.id + "-kpi-ind", "research-demo__kpi--accent")
    ]);

    var paretoPanel = el("div", { className: "research-demo__panel" }, [
      el("h4", { text: T.paretoTitle }),
      svg("svg", { viewBox: "0 0 420 280", role: "img", "aria-label": T.paretoTitle })
    ]);
    var ganttPanel = el("div", { className: "research-demo__panel" }, [
      el("h4", { text: T.ganttTitle }),
      svg("svg", { viewBox: "0 0 520 312", role: "img", "aria-label": T.ganttTitle })
    ]);
    var hint = el("p", { className: "research-demo__hint" });
    var caption = el("p", { className: "research-demo__caption", text: T.schCaption });
    var legend = el("ul", { className: "research-demo__legend" }, [
      el("li", {}, [el("span", { className: "research-demo__swatch", style: "background:#2c3e6b" }), "MO-FlexSP"]),
      el("li", {}, [el("span", { className: "research-demo__swatch", style: "background:#b5523a" }), "MO-FlexSP+BESS"]),
      el("li", {}, [el("span", { className: "research-demo__swatch", style: "background:#e8c27a" }), T.peak]),
      el("li", {}, [el("span", { className: "research-demo__swatch", style: "background:#7aa36a" }), T.pv + " / " + T.wind10])
    ]);

    ui.body.appendChild(controls);
    ui.body.appendChild(kpis);
    ui.body.appendChild(el("div", { className: "research-demo__stage research-demo__stage--split" }, [paretoPanel, ganttPanel]));
    ui.body.appendChild(legend);
    ui.body.appendChild(hint);
    ui.body.appendChild(caption);
    mount.appendChild(ui.root);

    function draw() {
      refreshToggle(bessToggle, state.bess ? "on" : "off");
      readout.textContent = state.makespan + " min";
      document.getElementById(mount.id + "-kpi-ms").textContent = state.makespan + " min";

      var published = state.bess && state.makespan >= 1430;
      var atBase = state.makespan <= 785;
      var t = ease((state.makespan - 785) / (1430 - 785));
      var elecEl = document.getElementById(mount.id + "-kpi-elec");
      var indEl = document.getElementById(mount.id + "-kpi-ind");
      if (atBase) {
        elecEl.textContent = "0%";
        indEl.textContent = "0%";
        hint.textContent = state.bess ? T.hintBaseBess : T.hintBaseNoBess;
      } else if (published) {
        elecEl.textContent = "−68.5%";
        indEl.textContent = "−83.5%";
        hint.textContent = T.hintPublished;
      } else if (state.bess) {
        elecEl.textContent = "−" + (68.5 * t).toFixed(1) + "%";
        indEl.textContent = "−" + (83.5 * t).toFixed(1) + "%";
        hint.textContent = T.hintInterp;
      } else {
        elecEl.textContent = "—";
        indEl.textContent = "—";
        hint.textContent = T.needBess + (lang === "zh" ? "。" : ".");
      }

      drawPareto(paretoPanel.querySelector("svg"), state);
      drawGantt(ganttPanel.querySelector("svg"), state);
    }
    draw();
  }

  function drawPareto(root, state) {
    clear(root);
    root.appendChild(svg("rect", { x: 0, y: 0, width: 420, height: 280, fill: "#fff" }));
    var x0 = 48, y0 = 22, w = 340, h = 210;
    function X(ms) { return x0 + (ms - 760) / (1460 - 760) * w; }
    function Y(c) { return y0 + (1.08 - c) / 1.08 * h; }

    root.appendChild(svg("rect", { x: x0, y: y0, width: w, height: h, fill: "#fbfcfc", stroke: "#e3e6e8" }));
    [0.3, 0.5, 0.7, 0.9, 1.0].forEach(function (c) {
      root.appendChild(svg("line", { x1: x0, y1: Y(c), x2: x0 + w, y2: Y(c), stroke: "#eef1f3" }));
    });

    function pathFor(series, color, dash) {
      var d = PARETO_MS.map(function (ms, i) {
        return (i ? "L" : "M") + X(ms).toFixed(1) + " " + Y(series[i]).toFixed(1);
      }).join(" ");
      root.appendChild(svg("path", {
        d: d, fill: "none", stroke: color, "stroke-width": 2,
        "stroke-dasharray": dash || "none"
      }));
      PARETO_MS.forEach(function (ms, i) {
        root.appendChild(svg("circle", {
          cx: X(ms), cy: Y(series[i]), r: 3.1, fill: color
        }));
      });
    }
    pathFor(PARETO_FLEX, "#2c3e6b", "5 3");
    pathFor(PARETO_BESS, "#b5523a");

    var series = state.bess ? PARETO_BESS : PARETO_FLEX;
    var cy = Y(interpPareto(state.makespan, series));
    var cx = X(state.makespan);
    root.appendChild(svg("circle", {
      cx: cx, cy: cy, r: 7, fill: "#fff", stroke: state.bess ? "#b5523a" : "#2c3e6b", "stroke-width": 2.4
    }));
    root.appendChild(svg("circle", { cx: cx, cy: cy, r: 3.2, fill: state.bess ? "#b5523a" : "#2c3e6b" }));

    root.appendChild(svg("text", {
      x: x0 + w / 2, y: 268, fill: "#5c6266", "font-size": 11, "font-family": FONT,
      "text-anchor": "middle", text: T.makespan + " (min)"
    }));
    root.appendChild(svg("text", {
      x: 14, y: y0 + h / 2, fill: "#5c6266", "font-size": 11, "font-family": FONT,
      transform: "rotate(-90 14 " + (y0 + h / 2) + ")", "text-anchor": "middle",
      text: lang === "zh" ? "示意成本" : "Illustrative cost"
    }));
    [785, 1040, 1230, 1430].forEach(function (ms) {
      root.appendChild(svg("text", {
        x: X(ms), y: y0 + h + 16, fill: "#7a8288", "font-size": 10, "font-family": FONT,
        "text-anchor": "middle", text: String(ms)
      }));
    });
  }

  function drawGantt(root, state) {
    clear(root);
    root.appendChild(svg("rect", { x: 0, y: 0, width: 520, height: 312, fill: "#fff" }));
    var x0 = 46, y0 = 16, w = 456, hProfile = 72, yG = 108, rowH = 34;
    function X(hour) { return x0 + hour / 24 * w; }

    for (var hr = 0; hr < 24; hr++) {
      if (tariffAt(hr + 0.5) >= 0.9) {
        root.appendChild(svg("rect", {
          x: X(hr), y: y0, width: w / 24, height: hProfile + 10 + rowH * 4 + 22,
          fill: "#f4e6c4", opacity: 0.55
        }));
      }
    }

    var priceD = "";
    var pvD = "M" + X(0) + " " + (y0 + hProfile);
    var windD = "";
    for (var i = 0; i <= 48; i++) {
      var hour = i / 2;
      var px = X(hour);
      var py = y0 + hProfile - tariffAt(hour) * (hProfile - 8);
      var vy = y0 + hProfile - (pvAt(hour) / 10) * (hProfile - 10);
      var wy = y0 + hProfile - (clamp(windAt(hour), 0, 10) / 10) * (hProfile - 10);
      priceD += (i ? "L" : "M") + px.toFixed(1) + " " + py.toFixed(1);
      pvD += " L" + px.toFixed(1) + " " + vy.toFixed(1);
      windD += (i ? "L" : "M") + px.toFixed(1) + " " + wy.toFixed(1);
    }
    pvD += " L" + X(24) + " " + (y0 + hProfile) + " Z";
    root.appendChild(svg("path", { d: pvD, fill: "#cfe3c4", opacity: 0.9 }));
    root.appendChild(svg("path", { d: windD, fill: "none", stroke: "#5f8f78", "stroke-width": 1.3 }));
    root.appendChild(svg("path", { d: priceD, fill: "none", stroke: "#8a4b3a", "stroke-width": 1.6 }));

    var units = ["EAF", "AOD", "LF", "CC"];
    var colors = { EAF: "#2c3e6b", AOD: "#4d7ea8", LF: "#6b8f71", CC: "#8a6a4f" };
    units.forEach(function (unit, idx) {
      var y = yG + idx * rowH;
      root.appendChild(svg("text", {
        x: 8, y: y + 18, fill: "#5c6266", "font-size": 11, "font-family": FONT, text: unit
      }));
      root.appendChild(svg("line", { x1: x0, y1: y + rowH, x2: x0 + w, y2: y + rowH, stroke: "#eef1f3" }));
    });

    buildSchedule(state.makespan).forEach(function (task) {
      var idx = units.indexOf(task.unit);
      var x = X(task.start);
      var width = Math.max(3, task.dur / 24 * w);
      root.appendChild(svg("rect", {
        x: x, y: yG + idx * rowH + 7, width: width, height: 20, rx: 2,
        fill: colors[task.unit]
      }));
      if (width > 14) {
        root.appendChild(svg("text", {
          x: x + width / 2, y: yG + idx * rowH + 21, fill: "#fff",
          "font-size": 10, "font-family": FONT, "text-anchor": "middle",
          text: String(task.heat)
        }));
      }
    });

    var yBess = yG + rowH * 4 + 6;
    root.appendChild(svg("text", {
      x: 8, y: yBess + 12, fill: "#5c6266", "font-size": 10, "font-family": FONT, text: "BESS"
    }));
    if (state.bess) {
      for (var b = 0; b < 24; b++) {
        var charge = pvAt(b + 0.5) + clamp(windAt(b + 0.5), 0, 10) > 9 && tariffAt(b + 0.5) < 0.7;
        var discharge = tariffAt(b + 0.5) >= 0.9;
        if (charge || discharge) {
          root.appendChild(svg("rect", {
            x: X(b) + 1, y: yBess + 2, width: w / 24 - 2, height: 10, rx: 1,
            fill: charge ? "#5f8f78" : "#b5523a"
          }));
        }
      }
    }

    [0, 6, 12, 18, 24].forEach(function (h) {
      root.appendChild(svg("text", {
        x: X(h), y: 300, fill: "#7a8288", "font-size": 10, "font-family": FONT,
        "text-anchor": "middle", text: (h < 10 ? "0" : "") + h + ":00"
      }));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Demo 3 — hydrogen coordination                                      */
  /* ------------------------------------------------------------------ */

  var H2 = {
    price: [52, 56, 53, 51, 49, 52, 52, 63, 65, 80, 72, 65, 52, 52, 50, 54, 61, 58, 70, 76, 81, 68, 61, 58],
    wind: [90, 45, 230, 25, 12, 18, 8, 95, 35, 42, 420, 55, 490, 48, 95, 320, 22, 65, 100, 230, 110, 55, 75, 140],
    optPemel: [90, 20, 70, 240, 640, 360, 700, 40, 20, 85, 30, 70, 270, 640, 480, 490, 360, 430, 70, 60, 110, 230, 360, 220],
    optEaf: [0, 220, 0, 0, 420, 0, 0, 0, 0, 0, 0, 220, 0, 0, 420, 0, 0, 0, 0, 0, 0, 220, 0, 420],
    optSoc: [0.11, 0.12, 0.20, 0.26, 0.31, 0.28, 0.29, 0.12, 0.11, 0.17, 0.17, 0.25, 0.31, 0.37, 0.43, 0.69, 0.57, 0.34, 0.33, 0.16, 0.16, 0.28, 0.43, 0.62],
    basePemel: [280, 300, 310, 290, 300, 320, 340, 360, 380, 400, 390, 370, 350, 340, 330, 340, 360, 380, 400, 390, 360, 330, 310, 290],
    baseEaf: [0, 0, 0, 0, 0, 0, 0, 220, 0, 420, 0, 0, 220, 0, 0, 0, 220, 0, 420, 0, 220, 0, 0, 0],
    baseSoc: [0.22, 0.24, 0.26, 0.27, 0.28, 0.27, 0.26, 0.24, 0.22, 0.20, 0.19, 0.20, 0.21, 0.20, 0.18, 0.17, 0.18, 0.17, 0.16, 0.15, 0.16, 0.18, 0.20, 0.21]
  };

  function sample(series, hour) {
    var h = ((hour % 24) + 24) % 24;
    var i = Math.floor(h);
    var t = h - i;
    var j = (i + 1) % 24;
    return lerp(series[i], series[j], t);
  }

  function initHydrogen(mount) {
    var state = { hour: 0, optimal: true, playing: false, raf: 0, last: 0, particle: 0 };
    var ui = shell(lang === "zh" ? "氢基钢铁流程协同调度" : "Hydrogen-based steelmaking coordination");
    var modeId = mount.id + "-mode";
    var hourId = mount.id + "-hour";

    var modeGroup = el("div", { className: "research-demo__group" }, [
      el("span", { className: "research-demo__label", id: modeId, text: T.mode })
    ]);
    var modeToggle = bindToggle(toggleGroup([
      { id: "base", label: T.baseline },
      { id: "opt", label: T.optimal }
    ], "opt", function (id) { state.optimal = id === "opt"; drawStatic(); }, modeId), [
      { id: "base" }, { id: "opt" }
    ]);
    modeGroup.appendChild(modeToggle);

    var playBtn = el("button", {
      type: "button",
      className: "research-demo__btn",
      "aria-pressed": "false",
      text: T.play,
      onClick: function () { setPlaying(!state.playing); }
    });
    var slider = el("input", {
      type: "range", min: "0", max: "24", step: "0.1", value: "0",
      id: hourId, "aria-label": T.hour
    });
    slider.addEventListener("input", function () {
      state.hour = Number(slider.value);
      if (state.playing) setPlaying(false);
      drawStatic();
    });
    var readout = el("span", { className: "research-demo__readout", text: "00:00" });

    var controls = el("div", { className: "research-demo__controls" }, [
      modeGroup,
      playBtn,
      el("div", { className: "research-demo__slider" }, [
        el("label", { className: "research-demo__label", for: hourId, text: T.hour }),
        slider,
        readout
      ])
    ]);

    var kpis = el("div", { className: "research-demo__kpis", "aria-live": "polite" }, [
      kpiBox(T.kpiOpCost, mount.id + "-kpi-cost", "research-demo__kpi--cost"),
      kpiBox(T.kpiSave, mount.id + "-kpi-save", "research-demo__kpi--accent"),
      kpiBox(T.soc, mount.id + "-kpi-soc")
    ]);

    var flowPanel = el("div", { className: "research-demo__panel" }, [
      el("h4", { text: T.flowTitle }),
      svg("svg", { viewBox: "0 0 640 250", role: "img", "aria-label": T.flowTitle })
    ]);
    var chartPanel = el("div", { className: "research-demo__panel" }, [
      el("h4", { text: T.chartTitle }),
      svg("svg", { viewBox: "0 0 640 268", role: "img", "aria-label": T.chartTitle })
    ]);
    var hint = el("p", { className: "research-demo__hint" });
    var caption = el("p", { className: "research-demo__caption", text: T.h2Caption });
    var legend = el("ul", { className: "research-demo__legend" }, [
      el("li", {}, [el("span", { className: "research-demo__swatch", style: "background:#2c3e6b" }), T.price]),
      el("li", {}, [el("span", { className: "research-demo__swatch", style: "background:#7aa36a" }), T.windP]),
      el("li", {}, [el("span", { className: "research-demo__swatch", style: "background:#3d5a80" }), T.pemelP]),
      el("li", {}, [el("span", { className: "research-demo__swatch", style: "background:#b5523a" }), T.eafP])
    ]);

    ui.body.appendChild(controls);
    ui.body.appendChild(kpis);
    ui.body.appendChild(el("div", { className: "research-demo__stage" }, [flowPanel, chartPanel]));
    ui.body.appendChild(legend);
    ui.body.appendChild(hint);
    ui.body.appendChild(caption);
    mount.appendChild(ui.root);

    var flowSvg = flowPanel.querySelector("svg");
    var chartSvg = chartPanel.querySelector("svg");
    buildFlow(flowSvg);
    buildChart(chartSvg);

    function setPlaying(on) {
      state.playing = on;
      playBtn.setAttribute("aria-pressed", on ? "true" : "false");
      playBtn.textContent = on ? T.pause : T.play;
      if (state.raf) {
        window.cancelAnimationFrame(state.raf);
        state.raf = 0;
      }
      if (on) {
        state.last = 0;
        state.raf = window.requestAnimationFrame(tick);
      } else if (!reduceMotion) {
        state.raf = window.requestAnimationFrame(idleParticles);
      }
    }

    function tick(ts) {
      if (!state.playing) return;
      if (!state.last) state.last = ts;
      var dt = Math.min(0.08, (ts - state.last) / 1000);
      state.last = ts;
      state.hour += dt * (reduceMotion ? 1.2 : 1.8);
      if (state.hour >= 24) state.hour = 0;
      state.particle += dt;
      drawStatic();
      if (!reduceMotion) animateParticles(flowSvg, state);
      state.raf = window.requestAnimationFrame(tick);
    }

    function idleParticles(ts) {
      if (state.playing || reduceMotion) return;
      if (!state.last) state.last = ts;
      var dt = Math.min(0.08, (ts - state.last) / 1000);
      state.last = ts;
      state.particle += dt;
      animateParticles(flowSvg, state);
      state.raf = window.requestAnimationFrame(idleParticles);
    }

    function drawStatic() {
      refreshToggle(modeToggle, state.optimal ? "opt" : "base");
      slider.value = String(state.hour);
      readout.textContent = fmtHour(state.hour);
      var pemel = sample(state.optimal ? H2.optPemel : H2.basePemel, state.hour);
      var eaf = sample(state.optimal ? H2.optEaf : H2.baseEaf, state.hour);
      var soc = sample(state.optimal ? H2.optSoc : H2.baseSoc, state.hour);
      var wind = sample(H2.wind, state.hour);
      var price = sample(H2.price, state.hour);
      document.getElementById(mount.id + "-kpi-cost").textContent = state.optimal ? "221.1 k£" : "533.8 k£";
      document.getElementById(mount.id + "-kpi-save").textContent = state.optimal ? "−58.58%" : "—";
      document.getElementById(mount.id + "-kpi-soc").textContent = (soc * 100).toFixed(0) + "%";
      hint.textContent = state.optimal ? T.optimalHint : T.baselineHint;
      updateFlow(flowSvg, { pemel: pemel, eaf: eaf, soc: soc, wind: wind, price: price, hour: state.hour, optimal: state.optimal });
      updateChart(chartSvg, state);
    }

    drawStatic();
    if (!reduceMotion) {
      state.last = 0;
      state.raf = window.requestAnimationFrame(idleParticles);
    }
  }

  function buildFlow(root) {
    clear(root);
    root.appendChild(svg("rect", { x: 0, y: 0, width: 640, height: 250, fill: "#fff" }));

    function box(x, y, w, h, fill, label, id) {
      root.appendChild(svg("rect", {
        id: id, x: x, y: y, width: w, height: h, rx: 4,
        fill: fill, stroke: "#c9d2d9"
      }));
      root.appendChild(svg("text", {
        x: x + w / 2, y: y + h / 2 + 4, fill: "#2f383d", "font-size": 11,
        "font-family": FONT, "text-anchor": "middle", text: label
      }));
    }

    box(18, 28, 88, 42, "#eef5ea", T.windFarm, "flow-wind");
    box(18, 168, 88, 42, "#f4f1ea", T.grid, "flow-grid");
    box(168, 96, 110, 48, "#e8eef6", T.pemel, "flow-pemel");
    box(330, 78, 92, 84, "#f7fbff", "", "flow-tank-box");
    root.appendChild(svg("text", {
      x: 376, y: 72, fill: "#5c6266", "font-size": 11, "font-family": FONT,
      "text-anchor": "middle", text: T.tank
    }));
    root.appendChild(svg("rect", {
      x: 352, y: 92, width: 48, height: 56, rx: 3, fill: "#eef3f7", stroke: "#8aa0b3"
    }));
    root.appendChild(svg("rect", {
      id: "flow-tank-fill", x: 354, y: 146, width: 44, height: 0, fill: "#5b8fb8"
    }));
    root.appendChild(svg("text", {
      id: "flow-tank-label", x: 376, y: 160, fill: "#3d454a", "font-size": 10,
      "font-family": FONT, "text-anchor": "middle", text: "0%"
    }));
    box(470, 36, 140, 46, "#f8ece8", T.shaft, "flow-shaft");
    box(470, 150, 140, 58, "#f7f1ea", T.eaf, "flow-eaf");
    root.appendChild(svg("text", {
      id: "flow-batch-label", x: 540, y: 196, fill: "#5c6266", "font-size": 10,
      "font-family": FONT, "text-anchor": "middle", text: ""
    }));

    function pipe(id, d, color) {
      root.appendChild(svg("path", {
        id: id, d: d, fill: "none", stroke: color, "stroke-width": 2.2, "stroke-linecap": "round"
      }));
    }
    pipe("pipe-wind", "M106 49 H150 V110 H168", "#5f8f78");
    pipe("pipe-grid", "M106 189 H150 V130 H168", "#8a6a4f");
    pipe("pipe-h2", "M278 120 H330", "#5b8fb8");
    pipe("pipe-dri", "M422 108 H470 V82", "#5b8fb8");
    pipe("pipe-eaf", "M540 82 V150", "#b5523a");
    pipe("pipe-eaf-p", "M150 189 H470", "#8a6a4f");

    var particles = svg("g", { id: "flow-particles" });
    root.appendChild(particles);
  }

  function updateFlow(root, s) {
    var fill = root.querySelector("#flow-tank-fill");
    var label = root.querySelector("#flow-tank-label");
    var h = clamp(s.soc, 0.08, 0.92) * 52;
    fill.setAttribute("y", String(146 - h));
    fill.setAttribute("height", String(h));
    label.textContent = Math.round(s.soc * 100) + "%";

    var eafSeries = s.optimal ? H2.optEaf : H2.baseEaf;
    var started = 0;
    var seen = false;
    for (var k = 0; k <= Math.floor(s.hour); k++) {
      var on = eafSeries[k] > 50;
      if (on && !seen) started += 1;
      seen = on;
    }
    root.querySelector("#flow-batch-label").textContent = T.batches + " " + Math.min(6, started) + " / 6";
    root.querySelector("#flow-pemel").setAttribute("fill", s.pemel > 80 ? "#d5e3f4" : "#e8eef6");
    root.querySelector("#flow-eaf").setAttribute("fill", s.eaf > 40 ? "#f0d2c6" : "#f7f1ea");
    root.querySelector("#flow-wind").setAttribute("fill", s.wind > 180 ? "#d7ebcc" : "#eef5ea");
    root.setAttribute("data-pemel", String(s.pemel));
    root.setAttribute("data-eaf", String(s.eaf));
    root.setAttribute("data-wind", String(s.wind));
  }

  function animateParticles(root, state) {
    var g = root.querySelector("#flow-particles");
    if (!g) return;
    clear(g);
    var pemel = Number(root.getAttribute("data-pemel") || 0);
    var eaf = Number(root.getAttribute("data-eaf") || 0);
    var wind = Number(root.getAttribute("data-wind") || 0);
    var paths = [
      { d: [[106, 49], [150, 49], [150, 110], [168, 110]], n: wind > 80 ? 4 : 2, c: "#5f8f78", spd: 0.35 + wind / 900 },
      { d: [[106, 189], [150, 189], [150, 130], [168, 130]], n: 3, c: "#8a6a4f", spd: 0.28 },
      { d: [[278, 120], [330, 120]], n: pemel > 80 ? 4 : 1, c: "#5b8fb8", spd: 0.25 + pemel / 1400 },
      { d: [[422, 108], [470, 108], [470, 82]], n: 3, c: "#5b8fb8", spd: 0.3 },
      { d: [[540, 82], [540, 150]], n: eaf > 40 ? 3 : 1, c: "#b5523a", spd: 0.32 },
      { d: [[150, 189], [470, 189]], n: eaf > 40 ? 4 : 1, c: "#8a6a4f", spd: 0.3 }
    ];
    paths.forEach(function (p, pi) {
      for (var i = 0; i < p.n; i++) {
        var t = (state.particle * p.spd + i / p.n + pi * 0.13) % 1;
        var pt = pointOn(p.d, t);
        g.appendChild(svg("circle", { cx: pt[0], cy: pt[1], r: 2.4, fill: p.c, opacity: 0.9 }));
      }
    });
  }

  function pointOn(pts, t) {
    var segs = [];
    var total = 0;
    for (var i = 1; i < pts.length; i++) {
      var len = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      segs.push(len);
      total += len;
    }
    var dist = t * total;
    for (var j = 0; j < segs.length; j++) {
      if (dist <= segs[j] || j === segs.length - 1) {
        var u = segs[j] ? dist / segs[j] : 0;
        return [lerp(pts[j][0], pts[j + 1][0], u), lerp(pts[j][1], pts[j + 1][1], u)];
      }
      dist -= segs[j];
    }
    return pts[pts.length - 1];
  }

  function buildChart(root) {
    clear(root);
    root.appendChild(svg("rect", { x: 0, y: 0, width: 640, height: 268, fill: "#fff" }));
    root.appendChild(svg("g", { id: "h2-chart-static" }));
    root.appendChild(svg("g", { id: "h2-chart-dyn" }));
  }

  function updateChart(root, state) {
    var stat = root.querySelector("#h2-chart-static");
    var dyn = root.querySelector("#h2-chart-dyn");
    clear(stat);
    clear(dyn);
    var x0 = 42, w = 572;
    function X(h) { return x0 + h / 24 * w; }

    function panel(y, h, seriesList) {
      stat.appendChild(svg("rect", { x: x0, y: y, width: w, height: h, fill: "#fbfcfc", stroke: "#e3e6e8" }));
      seriesList.forEach(function (s) {
        if (s.bars) {
          for (var i = 0; i < 24; i++) {
            var bh = (s.data[i] / s.max) * (h - 8);
            stat.appendChild(svg("rect", {
              x: X(i) + 1, y: y + h - bh, width: w / 24 - 2, height: bh,
              fill: s.color, opacity: 0.55
            }));
          }
        } else {
          var d = "";
          for (var k = 0; k <= 24; k++) {
            var val = s.data[k % 24];
            d += (k ? "L" : "M") + X(k).toFixed(1) + " " + (y + h - (val / s.max) * (h - 8)).toFixed(1);
          }
          stat.appendChild(svg("path", { d: d, fill: "none", stroke: s.color, "stroke-width": 1.6 }));
        }
      });
    }

    panel(12, 70, [
      { data: H2.wind, max: 520, color: "#7aa36a", bars: true },
      { data: H2.price, max: 95, color: "#2c3e6b" }
    ]);
    panel(98, 70, [
      { data: state.optimal ? H2.optPemel : H2.basePemel, max: 760, color: "#3d5a80", bars: true },
      { data: state.optimal ? H2.optEaf : H2.baseEaf, max: 760, color: "#b5523a", bars: true }
    ]);
    panel(184, 48, [
      { data: state.optimal ? H2.optSoc : H2.baseSoc, max: 1, color: "#5b8fb8" }
    ]);

    var cx = X(state.hour);
    dyn.appendChild(svg("line", {
      x1: cx, y1: 10, x2: cx, y2: 234, stroke: "#1f2a30", "stroke-width": 1.2
    }));
    [0, 6, 12, 18, 24].forEach(function (h) {
      dyn.appendChild(svg("text", {
        x: X(h), y: 256, fill: "#7a8288", "font-size": 10, "font-family": FONT,
        "text-anchor": "middle", text: (h < 10 ? "0" : "") + h + ":00"
      }));
    });
    dyn.appendChild(svg("text", {
      x: 8, y: 28, fill: "#7a8288", "font-size": 10, "font-family": FONT, text: T.price
    }));
    dyn.appendChild(svg("text", {
      x: 8, y: 114, fill: "#7a8288", "font-size": 10, "font-family": FONT, text: "MW"
    }));
    dyn.appendChild(svg("text", {
      x: 8, y: 200, fill: "#7a8288", "font-size": 10, "font-family": FONT, text: T.soc
    }));
  }

  /* ------------------------------------------------------------------ */

  function init() {
    var mounts = document.querySelectorAll("[data-research-demo]");
    Array.prototype.forEach.call(mounts, function (mount) {
      try {
        var kind = mount.getAttribute("data-research-demo");
        if (kind === "transition") initTransition(mount);
        else if (kind === "scheduling") initScheduling(mount);
        else if (kind === "hydrogen") initHydrogen(mount);
      } catch (err) {
        if (window.console && console.error) console.error(err);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
