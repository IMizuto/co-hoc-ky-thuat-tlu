(function () {
  const STORAGE_KEY = "tlu_mech_done_v1";
  const THEME_KEY = "tlu_mech_theme_v1";
  const FONT_KEY = "tlu_mech_font_v1";
  const SIDEBAR_KEY = "tlu_mech_sidebar_v1";
  const allChapters = [...(window.TLU_STATICS || []), ...(window.TLU_KINEMATICS || [])];
  const guides = window.TLU_GUIDES || {};
  const formulas = window.TLU_FORMULAS || [];
  const formulaMap = window.TLU_FORMULA_MAP || {};
  const stepFormulas = window.TLU_STEP_FORMULAS || {};
  const glossary = window.TLU_GLOSSARY || [];

  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  const savedTheme = safeGet(THEME_KEY);
  const savedFont = safeGet(FONT_KEY);

  const state = {
    view: "guide",
    searchQuery: "",
    activeProblemByChapter: {},
    layers: {}, // stateKey -> { showFbd, showAxes, showHints }
    revealedSteps: {}, // stateKey -> number of revealed steps (1..5)
    showExplain: {}, // stateKey -> boolean (default true)
    doneIds: new Set(JSON.parse(safeGet(STORAGE_KEY) || "[]")),
    supportFilter: "ALL",
    supportFlashcardMode: false,
    revealedSupports: new Set(),
    formulaFilter: "ALL",
    formulaTab: "formulas",
    glossaryFilter: "ALL",
    chapterTab: {},
    quizAnswers: {},
    theoryOpen: {},
    theme: savedTheme === "dark" ? "dark" : "light",
    fontSize: savedFont === "sm" || savedFont === "lg" ? savedFont : "md",
    sidebarCollapsed: safeGet(SIDEBAR_KEY) === "collapsed"
  };

  const mainEl = document.getElementById("mainContent");
  const sidebarEl = document.getElementById("sidebar");
  const backdropEl = document.getElementById("backdrop");
  const searchEl = document.getElementById("searchInput");
  const modalEl = document.getElementById("formulaModal");

  function applyPreferencesUI() {
    const root = document.documentElement;
    root.dataset.theme = state.theme;
    root.dataset.fontSize = state.fontSize;
    root.dataset.sidebar = state.sidebarCollapsed ? "collapsed" : "expanded";

    const meta = document.getElementById("themeColorMeta");
    if (meta) {
      meta.setAttribute("content", state.theme === "dark" ? "#150E07" : "#F5EFE1");
    }

    const isDark = state.theme === "dark";
    const tBtn = document.getElementById("themeToggle");
    if (tBtn) {
      tBtn.setAttribute("aria-pressed", String(isDark));
      const lbl = tBtn.querySelector(".theme-label");
      if (lbl) lbl.textContent = isDark ? "Sáng" : "Tối";
    }
    const mtBtn = document.getElementById("mobileThemeToggle");
    if (mtBtn) mtBtn.setAttribute("aria-pressed", String(isDark));

    document.querySelectorAll('[data-action="set-font"]').forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.size === state.fontSize));
    });
  }

  function saveDone() {
    safeSet(STORAGE_KEY, JSON.stringify([...state.doneIds]));
    updateProgressUI();
  }

  function totalProblemsCount() {
    return allChapters.reduce((sum, ch) => sum + ch.problems.length, 0);
  }

  function updateProgressUI() {
    const total = totalProblemsCount();
    const done = state.doneIds.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const pText = document.getElementById("progressText");
    const pFill = document.getElementById("progressFill");
    const mProg = document.getElementById("mobileProgress");
    if (pText) pText.textContent = `${done} / ${total} bài`;
    if (pFill) pFill.style.width = `${pct}%`;
    if (mProg) mProg.textContent = `${done}/${total}`;
  }

  function getLayerState(id) {
    if (!state.layers[id]) {
      state.layers[id] = { showFbd: true, showAxes: true, showHints: false };
    }
    return state.layers[id];
  }

  function getRevealedCount(key, defaultVal = 1) {
    if (state.revealedSteps[key] === undefined) {
      state.revealedSteps[key] = defaultVal;
    }
    return state.revealedSteps[key];
  }

  function isExplainVisible(key) {
    return state.showExplain[key] !== false;
  }

  function findProblemById(problemId) {
    for (const ch of allChapters) {
      const p = ch.problems.find((x) => x.id === problemId);
      if (p) return { chapter: ch, problem: p };
    }
    return null;
  }

  function formatSigFigs(num, sig = 3) {
    if (!isFinite(num)) return "0";
    if (num === 0) return "0";
    const abs = Math.abs(num);
    if (abs >= 1e-4 && abs < 1e6) {
      return Number(num.toPrecision(sig)).toString().replace(".", ",");
    }
    return num.toExponential(sig - 1).replace(".", ",");
  }

  /* === CONVERTER DATA === */
  const CONVERTER_GROUPS = {
    length: {
      label: "Chiều dài",
      base: "m",
      units: {
        m: { name: "Mét (m)", toBase: 1 },
        mm: { name: "Milimét (mm)", toBase: 0.001 },
        ft: { name: "Foot (ft)", toBase: 0.3048 },
        in: { name: "Inch (in)", toBase: 0.0254 },
        mi: { name: "Dặm (mi)", toBase: 1609.344 }
      }
    },
    force: {
      label: "Lực / Trọng lượng",
      base: "N",
      units: {
        N: { name: "Newton (N)", toBase: 1 },
        kN: { name: "Kilonewton (kN)", toBase: 1000 },
        lb: { name: "Pound-force (lb)", toBase: 4.4482216 },
        kip: { name: "Kip (1000 lb)", toBase: 4448.2216 }
      }
    },
    mass: {
      label: "Khối lượng",
      base: "kg",
      units: {
        kg: { name: "Kilôgam (kg)", toBase: 1 },
        tan: { name: "Tấn (1000 kg)", toBase: 1000 },
        slug: { name: "Slug (lb\u00B7s\u00B2/ft)", toBase: 14.593903 }
      }
    },
    moment: {
      label: "Mômen / Ngẫu lực",
      base: "Nm",
      units: {
        Nm: { name: "Newton-mét (N\u00B7m)", short: "N\u00B7m", toBase: 1 },
        kNm: { name: "Kilonewton-mét (kN\u00B7m)", short: "kN\u00B7m", toBase: 1000 },
        lbft: { name: "Pound-foot (lb\u00B7ft)", short: "lb\u00B7ft", toBase: 1.355818 },
        lbin: { name: "Pound-inch (lb\u00B7in)", short: "lb\u00B7in", toBase: 0.112985 }
      }
    },
    pressure: {
      label: "Áp suất / Ứng suất",
      base: "Pa",
      units: {
        Pa: { name: "Pascal (N/m\u00B2)", toBase: 1 },
        kPa: { name: "Kilopascal (kPa)", toBase: 1000 },
        psf: { name: "lb/ft\u00B2 (psf)", toBase: 47.880259 },
        psi: { name: "lb/in\u00B2 (psi)", toBase: 6894.7573 }
      }
    },
    velocity: {
      label: "Vận tốc dài",
      base: "ms",
      units: {
        ms: { name: "Mét/giây (m/s)", toBase: 1 },
        kmh: { name: "Km/giờ (km/h)", toBase: 1 / 3.6 },
        fts: { name: "Foot/giây (ft/s)", toBase: 0.3048 },
        mih: { name: "Dặm/giờ (mi/h)", toBase: 0.44704 }
      }
    },
    omega: {
      label: "Tốc độ quay góc",
      base: "rads",
      units: {
        rads: { name: "Radian/giây (rad/s)", toBase: 1 },
        rpm: { name: "Vòng/phút (rpm)", toBase: (2 * Math.PI) / 60 },
        degs: { name: "Độ/giây (\u00B0/s)", toBase: Math.PI / 180 }
      }
    }
  };

  let convState = { group: "moment", from: "lbft", to: "Nm", value: "450" };

  /* === RENDERERS === */
  function renderProblemCard(p, chId, opts = {}) {
    const stateKey = opts.stateKey || p.id;
    const defaultRev = opts.defaultRevealed !== undefined ? opts.defaultRevealed : p.steps.length;
    const layers = getLayerState(stateKey);
    const revealed = getRevealedCount(stateKey, defaultRev);
    const showExplain = isExplainVisible(stateKey);
    const hasExplain = p.steps.some((st) => Boolean(st.explainHtml));
    const isDone = state.doneIds.has(p.id);
    const svgHtml = window.TLU_SVG.renderProblemSvg(p.id, layers);
    const supported = window.TLU_SVG.getSupportedLayers
      ? window.TLU_SVG.getSupportedLayers(p.id)
      : { fbd: true, axes: true, hints: true };
    const layerBtnsHtml = [
      supported.fbd
        ? `<button class="layer-btn ${layers.showFbd ? "active" : ""}" type="button" data-action="toggle-layer" data-id="${p.id}" data-key="${stateKey}" data-layer="showFbd">Véctơ</button>`
        : "",
      supported.axes
        ? `<button class="layer-btn ${layers.showAxes ? "active" : ""}" type="button" data-action="toggle-layer" data-id="${p.id}" data-key="${stateKey}" data-layer="showAxes">Hệ trục</button>`
        : "",
      supported.hints
        ? `<button class="layer-btn ${layers.showHints ? "active-amber" : ""}" type="button" data-action="toggle-layer" data-id="${p.id}" data-key="${stateKey}" data-layer="showHints">Gợi ý</button>`
        : ""
    ]
      .filter(Boolean)
      .join("");

    const seenFids = new Set();
    const stepsHtml = p.steps
      .map((st, idx) => {
        if (idx < revealed) {
          const fIds = (stepFormulas[p.id] && stepFormulas[p.id][idx]) || [];
          const newFids = fIds.filter((fid) => formulaMap[fid] && !seenFids.has(fid));
          newFids.forEach((fid) => seenFids.add(fid));
          const formulaLinksHtml = newFids
            .map((fid) => {
              const f = formulaMap[fid];
              return `<button class="formula-inline-link" type="button" data-action="open-formula" data-fid="${fid}" title="Xem giải thích công thức ${f.name}"><span class="fx-mark">fx</span><span>${f.name}</span></button>`;
            })
            .join("");

          let stepBodyHtml = st.html;
          let headFormulaHtml = "";
          if (formulaLinksHtml) {
            const mathContainerRe = /(<div class="math-(?:lines|block)[^"]*">)/;
            if (mathContainerRe.test(stepBodyHtml)) {
              stepBodyHtml = stepBodyHtml.replace(
                mathContainerRe,
                (m) => `${m}<div class="math-formula-bar">${formulaLinksHtml}</div>`
              );
            } else {
              headFormulaHtml = `<div class="step-formula-inline">${formulaLinksHtml}</div>`;
            }
          }

          const stepSvgInner =
            st.svgId && window.TLU_SVG && window.TLU_SVG.renderStepSvg
              ? window.TLU_SVG.renderStepSvg(st.svgId)
              : "";
          const stepSvgHtml = stepSvgInner
            ? `<figure class="step-svg-box">
                 ${st.svgCaption ? `<figcaption class="step-svg-caption">${st.svgCaption}</figcaption>` : ""}
                 <div class="step-svg-canvas">${stepSvgInner}</div>
               </figure>`
            : "";
          const explainHtml =
            hasExplain && st.explainHtml && showExplain
              ? `<div class="explain-box">
                   <div class="explain-body">${st.explainHtml}</div>
                 </div>`
              : "";
          return `
            <div class="step-item">
              <div class="step-head">
                <div class="step-head-main">
                  <span class="step-num">0${idx + 1}</span>
                  <h3 class="step-title">${st.title}</h3>
                </div>
                ${headFormulaHtml}
              </div>
              <div class="step-content">${stepBodyHtml}</div>
              ${stepSvgHtml}
              ${explainHtml}
            </div>`;
        }
        return `
          <div class="step-item locked">
            <span><strong>${st.title}</strong> (đang ẩn để bạn tự nháp trước)</span>
            <button class="btn btn-sm" type="button" data-action="reveal-step" data-id="${p.id}" data-key="${stateKey}" data-step="${idx + 1}">Mở bước này</button>
          </div>`;
      })
      .join("");

    const showResult = revealed >= p.steps.length;

    const paramSeen = new Set();
    const paramItems = [];
    (stepFormulas[p.id] || []).forEach((arr) => {
      (arr || []).forEach((fid) => {
        const fm = formulaMap[fid];
        if (!fm || !Array.isArray(fm.variables)) return;
        fm.variables.forEach((v) => {
          const norm = v.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().toLowerCase();
          if (norm && !paramSeen.has(norm)) {
            paramSeen.add(norm);
            paramItems.push(v);
          }
        });
      });
    });
    const paramsHtml = paramItems.length
      ? `<details class="params-strip" open>
           <summary class="params-summary">Thông số &amp; ký hiệu trong bài (${paramItems.length})</summary>
           <ul class="params-list">${paramItems.map((v) => `<li>${v}</li>`).join("")}</ul>
         </details>`
      : "";

    return `
      <article class="problem-card" id="prob-${stateKey}">
        <div class="problem-head">
          <div class="problem-title-wrap">
            <span class="problem-id">${p.id}</span>
            <h2 class="problem-title">${p.title}</h2>
          </div>
          <button class="btn btn-teal btn-sm ${isDone ? "is-done" : ""}" type="button" data-action="toggle-done" data-id="${p.id}">
            ${isDone ? "Đã nắm" : "Đánh dấu"}
          </button>
        </div>

        <div class="problem-statement">${p.statement}</div>

        ${paramsHtml}

        <div class="diagram-box">
          <div class="diagram-toolbar">
            <span class="diagram-label">Hình vẽ</span>
            ${layerBtnsHtml ? `<div class="layer-toggles">${layerBtnsHtml}</div>` : ""}
          </div>
          <div class="diagram-canvas">${svgHtml}</div>
        </div>

        <div class="steps-toolbar">
          <strong class="steps-toolbar-title">Lời giải (${revealed}/${p.steps.length} bước)</strong>
          <div class="steps-actions">
            ${hasExplain
              ? `<button class="btn btn-sm ${showExplain ? "btn-explain-on" : ""}" type="button" data-action="toggle-explain" data-id="${p.id}" data-key="${stateKey}">
                   ${showExplain ? "Ẩn ghi chú" : "Hiện ghi chú"}
                 </button>`
              : ""}
            ${revealed < p.steps.length
              ? `<button class="btn btn-primary btn-sm" type="button" data-action="reveal-next" data-id="${p.id}" data-key="${stateKey}">Hiện bước tiếp theo</button>
                 <button class="btn btn-sm" type="button" data-action="reveal-all" data-id="${p.id}" data-key="${stateKey}">Mở tất cả</button>`
              : `<button class="btn btn-sm" type="button" data-action="collapse-steps" data-id="${p.id}" data-key="${stateKey}">Tự luyện</button>`}
          </div>
        </div>

        <div class="step-list">${stepsHtml}</div>

        ${showResult
          ? `<div class="answer-box"><strong>Đáp số:</strong> ${p.answer}</div>
             <div class="trap-box"><strong>Lưu ý:</strong> ${p.trap}</div>`
          : ""}
      </article>
    `;
  }

  function renderChapterView(ch) {
    const activeTab = state.chapterTab[ch.id] || "problems";
    const activeId = state.activeProblemByChapter[ch.id] || (ch.problems[0] ? ch.problems[0].id : "ALL");
    const listToShow = activeId === "ALL" ? ch.problems : ch.problems.filter((p) => p.id === activeId);
    const curIdx = activeId === "ALL" ? -1 : ch.problems.findIndex((p) => p.id === activeId);
    const prevProb = curIdx > 0 ? ch.problems[curIdx - 1] : null;
    const nextProb = curIdx >= 0 && curIdx < ch.problems.length - 1 ? ch.problems[curIdx + 1] : null;
    const sectionLabel = ch.id === "ch5" || ch.id === "ch6" ? "Phần II · Động học" : "Phần I · Tĩnh học";

    const tabsHtml = `
      <div class="chapter-tabs" role="tablist" aria-label="Chuyển đổi Bài giảng và Bài tập">
        <button class="chapter-tab ${activeTab === "lecture" ? "active" : ""}" type="button" role="tab" aria-selected="${activeTab === "lecture"}" data-action="set-chapter-tab" data-ch="${ch.id}" data-tab="lecture">
          <span>Bài giảng &amp; Thông số</span>
          <span class="tab-badge">Đọc hiểu</span>
        </button>
        <button class="chapter-tab ${activeTab === "problems" ? "active" : ""}" type="button" role="tab" aria-selected="${activeTab === "problems"}" data-action="set-chapter-tab" data-ch="${ch.id}" data-tab="problems">
          <span>Bài tập</span>
          <span class="tab-badge">${ch.problems.length}</span>
        </button>
      </div>`;

    if (activeTab === "lecture") {
      return `
        <div class="page-header">
          <p class="page-eyebrow">${sectionLabel} &middot; ${ch.code}</p>
          <h1>${ch.title}</h1>
          <p>${ch.subtitle}</p>
        </div>
        ${tabsHtml}
        <article class="card lecture-card">
          ${ch.theoryHtml}
          <div class="lecture-cta">
            <button class="btn btn-primary" type="button" data-action="set-chapter-tab" data-ch="${ch.id}" data-tab="problems" data-scroll="top">
              Đã hiểu bản chất &rarr; Làm ${ch.problems.length} bài tập ${ch.code}
            </button>
          </div>
        </article>
      `;
    }

    const pillsHtml = `
      <div class="problem-pills">
        <button class="pill-btn ${activeId === "ALL" ? "active" : ""}" type="button" data-action="pick-problem" data-ch="${ch.id}" data-pid="ALL">
          Tất cả (${ch.problems.length} bài)
        </button>
        ${ch.problems
          .map((p) => {
            const doneCls = state.doneIds.has(p.id) ? "done-pill" : "";
            const actCls = activeId === p.id ? "active" : "";
            return `<button class="pill-btn ${doneCls} ${actCls}" type="button" data-action="pick-problem" data-ch="${ch.id}" data-pid="${p.id}">${p.id}</button>`;
          })
          .join("")}
      </div>`;

    const pagerHtml =
      activeId !== "ALL" && curIdx >= 0
        ? `<nav class="problem-pager" aria-label="Chuyển bài tập trong chương">
             <button class="btn btn-sm" type="button" ${prevProb ? `data-action="pick-problem" data-ch="${ch.id}" data-pid="${prevProb.id}" data-scroll="top"` : "disabled"}>
               &larr; ${prevProb ? `Bài ${prevProb.id}` : "Đầu chương"}
             </button>
             <span class="pager-info">Bài ${curIdx + 1} / ${ch.problems.length}</span>
             <button class="btn btn-primary btn-sm" type="button" ${nextProb ? `data-action="pick-problem" data-ch="${ch.id}" data-pid="${nextProb.id}" data-scroll="top"` : "disabled"}>
               ${nextProb ? `Bài ${nextProb.id}` : "Cuối chương"} &rarr;
             </button>
           </nav>`
        : "";

    return `
      <div class="page-header">
        <p class="page-eyebrow">${sectionLabel} &middot; ${ch.code}</p>
        <h1>${ch.title}</h1>
        <p>${ch.subtitle}</p>
      </div>
      ${tabsHtml}
      ${pillsHtml}
      ${listToShow.map((p) => renderProblemCard(p, ch.id)).join("")}
      ${pagerHtml}
    `;
  }

  function renderGuideView() {
    const flowHtml = (guides.thinkingFlow || [])
      .map(
        (b) => `
        <div class="guide-row">
          <h3 class="guide-row-title">${b.branch}</h3>
          <ul>${b.items.map((it) => `<li>${it}</li>`).join("")}</ul>
        </div>`
      )
      .join("");

    const presHtml = (guides.presentationSteps || [])
      .map(
        (st) => `
        <div class="guide-row">
          <h3 class="guide-row-title">${st.title}</h3>
          <p>${st.desc}</p>
        </div>`
      )
      .join("");

    const axesRows = (guides.axesStrategies || [])
      .map(
        (row) => `<tr><td>${row.situation}</td><td>${row.choice}</td><td>${row.benefit}</td></tr>`
      )
      .join("");

    const samplesHtml = (guides.sampleIds || [])
      .map((pid) => {
        const found = findProblemById(pid);
        if (!found) return "";
        return renderProblemCard(found.problem, found.chapter.id, {
          stateKey: "sample-" + pid,
          defaultRevealed: found.problem.steps.length
        });
      })
      .join("");

    return `
      <div class="page-header">
        <p class="page-eyebrow">Sổ tay Ôn tập &middot; 5 Chương (47 Bài)</p>
        <h1>Cẩm nang Tư duy, Vẽ hình, Trục tự do &amp; Trình bày Tự luận</h1>
        <p>Quy trình chuẩn hóa cho cả 5 chương Cơ học Kỹ thuật ĐH Thủy lợi (Ch. 1, 2, 3, 5, 6 &mdash; lớp không học Ch. 4).</p>
      </div>

      <section class="card">
        <h2>Lưu đồ Nhận dạng Bài toán trong 30 Giây</h2>
        <div class="guide-list">${flowHtml}</div>
      </section>

      <section class="card">
        <h2>Khung Trình bày Tự luận 5 Bước Chuẩn Chấm Điểm TLU</h2>
        <div class="guide-list">${presHtml}</div>
      </section>

      <section class="card">
        <h2>Chiến thuật Chọn Hệ trục Tự do &amp; Tâm Lấy Mômen Tối ưu</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Tình huống trên đề bài</th><th>Cách chọn tối ưu</th><th>Lợi ích trực tiếp</th></tr></thead>
            <tbody>${axesRows}</tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <h2>Hai Bài Mẫu Tự luận 10/10 Điểm (Bài 3-8 Tĩnh học &amp; Bài 6-13 Coriolis)</h2>
        <p>Đã mở sẵn đầy đủ 5 bước giải liền mạch, hộp Giải thích Vì sao và sơ đồ SVG tương tác để bạn xem cách trình bày mẫu.</p>
      </section>
      ${samplesHtml}
    `;
  }

  function renderConverterView() {
    const grp = CONVERTER_GROUPS[convState.group];
    const unitKeys = Object.keys(grp.units);
    if (!grp.units[convState.from]) convState.from = unitKeys[0];
    if (!grp.units[convState.to]) convState.to = unitKeys[1] || unitKeys[0];

    const numVal = parseFloat(String(convState.value).replace(",", "."));
    const valid = !isNaN(numVal);
    const fromU = grp.units[convState.from];
    const toU = grp.units[convState.to];
    const factor = fromU.toBase / toU.toBase;
    const rawOut = valid ? numVal * factor : 0;

    return `
      <div class="page-header">
        <p class="page-eyebrow">Công cụ Tính nhanh &middot; 7 Nhóm Đại lượng</p>
        <h1>Máy tính Đổi Đơn vị Kỹ thuật SI &harr; Hệ Anh (US)</h1>
        <p>Quy đổi tức thời và hiển thị bước tính trung gian + đáp số làm tròn 3 chữ số có nghĩa chuẩn TLU.</p>
      </div>

      <section class="card">
        <div class="converter-grid">
          <div class="field">
            <label for="convGroup">Nhóm đại lượng</label>
            <select id="convGroup">
              ${Object.entries(CONVERTER_GROUPS)
                .map(([k, v]) => `<option value="${k}" ${k === convState.group ? "selected" : ""}>${v.label}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="convVal">Giá trị cần đổi</label>
            <input id="convVal" type="text" value="${convState.value}" placeholder="Nhập số...">
          </div>
          <div class="field">
            <label for="convFrom">Từ đơn vị</label>
            <select id="convFrom">
              ${unitKeys.map((k) => `<option value="${k}" ${k === convState.from ? "selected" : ""}>${grp.units[k].name}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="convTo">Sang đơn vị</label>
            <select id="convTo">
              ${unitKeys.map((k) => `<option value="${k}" ${k === convState.to ? "selected" : ""}>${grp.units[k].name}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="converter-result">
          <div class="converter-main">
            ${valid ? `Kết quả chuẩn (3 chữ số có nghĩa): ${formatSigFigs(rawOut, 3)} ${toU.short || convState.to}` : "Vui lòng nhập giá trị số hợp lệ"}
          </div>
          ${valid
            ? `<div>Giá trị chính xác: <span class="math">${rawOut.toFixed(6).replace(".", ",")}</span> | Cách viết tự luận: <span class="math">${convState.value} &times; ${factor.toPrecision(6).replace(".", ",")} = ${formatSigFigs(rawOut, 3)}</span></div>`
            : ""}
        </div>

        <h3>Quy tắc vàng về gia tốc trọng trường g</h3>
        <ul>
          <li>Bài cho đơn vị <strong>m, kg, N</strong> &rArr; dùng <strong>g = 9,81 m/s<sup>2</sup></strong>.</li>
          <li>Bài cho đơn vị <strong>ft, lb</strong> &rArr; dùng <strong>g = 32,2 ft/s<sup>2</sup></strong> (và nhớ <code>lb</code> bản thân đã là lực).</li>
        </ul>
      </section>
    `;
  }

  function renderSupportsView() {
    const all = guides.supports || [];
    const list = state.supportFilter === "ALL" ? all : all.filter((s) => s.group === state.supportFilter);

    return `
      <div class="page-header">
        <p class="page-eyebrow">Công cụ Thực hành &middot; Bảng 3-1 &amp; 3-2</p>
        <h1>20 Loại Liên kết Phẳng (2D) &amp; Không gian (3D)</h1>
        <p>Đầy đủ Bảng 3-1 (10 liên kết phẳng) và Bảng 3-2 (10 liên kết không gian) kèm chế độ Flashcard tự kiểm tra số ẩn.</p>
      </div>

      <section class="card">
        <div class="steps-toolbar">
          <div class="problem-pills pills-compact">
            <button class="pill-btn ${state.supportFilter === "ALL" ? "active" : ""}" type="button" data-action="filter-support" data-val="ALL">Tất cả (20)</button>
            <button class="pill-btn ${state.supportFilter === "2D" ? "active" : ""}" type="button" data-action="filter-support" data-val="2D">Bảng 3-1: Phẳng 2D (10)</button>
            <button class="pill-btn ${state.supportFilter === "3D" ? "active" : ""}" type="button" data-action="filter-support" data-val="3D">Bảng 3-2: Không gian 3D (10)</button>
          </div>
          <button class="btn ${state.supportFlashcardMode ? "btn-primary" : ""}" type="button" data-action="toggle-support-flash">
            ${state.supportFlashcardMode ? "Đang bật Chế độ Tự kiểm tra" : "Bật Chế độ Flashcard ẩn đáp án"}
          </button>
        </div>
      </section>

      <div class="support-grid">
        ${list
          .map((s) => {
            const hiddenAnswer = state.supportFlashcardMode && !state.revealedSupports.has(s.id);
            return `
              <div class="support-card">
                <div class="support-head">
                  <div>
                    <span class="badge-group">${s.group} &middot; ${s.id}</span>
                    <h3 class="support-name">${s.name}</h3>
                  </div>
                  ${hiddenAnswer ? "" : `<span class="badge-unknown">${s.unknowns} ẩn</span>`}
                </div>
                <div class="support-svg">${window.TLU_SVG.renderSupportSvg(s.svgType, hiddenAnswer)}</div>
                ${hiddenAnswer
                  ? `<button class="btn btn-sm" type="button" data-action="flip-support" data-sid="${s.id}">Lật xem số ẩn &amp; phản lực</button>`
                  : `<div><strong>Phản lực:</strong> ${s.reaction}</div>
                     <div class="support-tip"><strong>Mẹo nhớ:</strong> ${s.tip}</div>`
                }
              </div>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderTrapsView() {
    const traps = guides.traps || [];
    return `
      <div class="page-header">
        <p class="page-eyebrow">Cảnh báo Phòng thi &middot; 12 Lỗi Phổ biến</p>
        <h1>12 Bẫy Mất Điểm Kinh Điển Khi Thi TLU</h1>
        <p>Rà nhanh các lỗi sinh viên hay mắc nhất và bấm mở ngay bài tập minh họa tương ứng.</p>
      </div>
      <div class="trap-list">
        ${traps
          .map(
            (t) => `
          <div class="card trap-card">
            <div class="problem-head">
              <h3 class="trap-card-title">Bẫy ${t.id}: ${t.title}</h3>
              <button class="btn btn-sm btn-primary" type="button" data-action="jump-problem" data-view="${t.refView}" data-pid="${t.refProblem}">
                Xem Bài ${t.refProblem}
              </button>
            </div>
            <p class="trap-card-desc">${t.desc}</p>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderQuizView() {
    const quiz = guides.quiz || [];
    const answeredCount = Object.keys(state.quizAnswers).length;
    const score = quiz.reduce((acc, q, idx) => acc + (state.quizAnswers[idx] === q.answerIndex ? 1 : 0), 0);

    return `
      <div class="page-header">
        <p class="page-eyebrow">Tự kiểm tra &middot; 10 Câu hỏi</p>
        <h1>Kiểm tra nhanh Tư duy &amp; Công thức (10 câu)</h1>
        <p>Điểm hiện tại: <strong>${score} / ${quiz.length}</strong> (đã trả lời ${answeredCount}/${quiz.length} câu).</p>
      </div>

      <div class="section-actions-bar">
        <button class="btn" type="button" data-action="reset-quiz">Làm lại từ đầu</button>
      </div>

      ${quiz
        .map((q, qi) => {
          const picked = state.quizAnswers[qi];
          const hasPicked = picked !== undefined;
          return `
            <div class="card">
              <h3 class="section-heading-tight">${q.q}</h3>
              <div>
                ${q.options
                  .map((opt, oi) => {
                    let cls = "quiz-option";
                    if (hasPicked) {
                      if (oi === q.answerIndex) cls += " correct";
                      else if (oi === picked) cls += " wrong";
                    }
                    return `<button class="${cls}" type="button" data-action="answer-quiz" data-qi="${qi}" data-oi="${oi}" ${hasPicked ? "disabled" : ""}>${opt}</button>`;
                  })
                  .join("")}
              </div>
              ${hasPicked ? `<div class="answer-box quiz-explain"><strong>Giải thích:</strong> ${q.explain}</div>` : ""}
            </div>`;
        })
        .join("")}
    `;
  }

  function renderSearchView(query) {
    const q = query.trim().toLowerCase();
    const hits = [];
    for (const ch of allChapters) {
      for (const p of ch.problems) {
        const hay = `${p.id} ${p.title} ${p.topic} ${p.statement}`.toLowerCase();
        if (hay.includes(q)) hits.push({ ch, p });
      }
    }
    return `
      <div class="page-header">
        <p class="page-eyebrow">Tìm kiếm &middot; 47 Bài tập</p>
        <h1>Kết quả tìm kiếm: "${query}"</h1>
        <p>Tìm thấy ${hits.length} bài tập phù hợp trong 5 chương.</p>
      </div>
      ${hits.length === 0
        ? `<div class="card"><p>Không có bài nào khớp từ khóa "${query}". Thử tìm theo mã bài (<code>2-4</code>, <code>3-8</code>, <code>C5-6</code>, <code>6-13</code>) hoặc chủ đề (<code>Coriolis</code>, <code>puli</code>, <code>ngàm</code>).</p></div>`
        : hits.map(({ ch, p }) => renderProblemCard(p, ch.id)).join("")
      }
    `;
  }

  function getRelatedProblemsForFormula(fid) {
    const out = [];
    for (const ch of allChapters) {
      for (const p of ch.problems) {
        const arr = stepFormulas[p.id] || [];
        if (arr.some((stepList) => stepList.includes(fid))) {
          out.push({ view: ch.id, pid: p.id });
        }
      }
    }
    return out;
  }

  function openFormulaModal(fid) {
    const f = formulaMap[fid];
    if (!f || !modalEl) return;
    const related = getRelatedProblemsForFormula(fid);
    modalEl.innerHTML = `
      <div class="formula-modal">
        <div class="formula-modal-head">
          <div>
            <span class="badge-group">${f.chapter}</span>
            <h2 id="formulaModalTitle" class="formula-modal-title">${f.name}</h2>
          </div>
          <button class="btn btn-sm" type="button" data-action="close-formula">Đóng</button>
        </div>

        <div class="formula-hero">${f.formulaHtml}</div>

        <div class="formula-section-title">Giải thích ký hiệu &amp; đơn vị</div>
        <ul class="formula-vars">${f.variables.map((v) => `<li>${v}</li>`).join("")}</ul>

        <div class="formula-section-title">Khi nào áp dụng?</div>
        <p class="formula-when">${f.whenToUse}</p>

        <div class="trap-box"><strong>Mẹo nhớ nhanh:</strong> ${f.memoryTip}</div>

        ${related.length
          ? `<div class="formula-section-title">Bài tập sử dụng công thức này (${related.length} bài)</div>
             <div class="formula-related">
               ${related
                 .map(
                   (r) =>
                     `<button class="pill-btn" type="button" data-action="jump-from-formula" data-view="${r.view}" data-pid="${r.pid}">Bài ${r.pid}</button>`
                 )
                 .join("")}
             </div>`
          : ""}
      </div>
    `;
    modalEl.hidden = false;
  }

  function closeFormulaModal() {
    if (modalEl) {
      modalEl.hidden = true;
      modalEl.innerHTML = "";
    }
  }

  function renderFormulasView() {
    const tab = state.formulaTab || "formulas";
    const tabsHtml = `
      <div class="chapter-tabs" role="tablist" aria-label="Chuyển đổi Công thức và Thông số">
        <button class="chapter-tab ${tab === "formulas" ? "active" : ""}" type="button" role="tab" aria-selected="${tab === "formulas"}" data-action="set-formula-tab" data-tab="formulas">
          <span>Kho Công thức Giải nhanh</span>
          <span class="tab-badge">${formulas.length}</span>
        </button>
        <button class="chapter-tab ${tab === "glossary" ? "active" : ""}" type="button" role="tab" aria-selected="${tab === "glossary"}" data-action="set-formula-tab" data-tab="glossary">
          <span>Bảng Giải thích Thông số &amp; Ký hiệu</span>
          <span class="tab-badge">${glossary.length}</span>
        </button>
      </div>`;

    if (tab === "glossary") {
      const groups = ["ALL", "Chung & Hệ đơn vị", "Tĩnh học (Ch. 1–3)", "Động học (Ch. 5–6)"];
      const gList = state.glossaryFilter === "ALL" ? glossary : glossary.filter((g) => g.group === state.glossaryFilter);
      return `
        <div class="page-header">
          <p class="page-eyebrow">Tra cứu Ký hiệu &middot; ${glossary.length} mục</p>
          <h1>Bảng Giải thích Thông số &amp; Ký hiệu (Chuẩn TLU)</h1>
          <p>Tra nhanh tên gọi, đơn vị SI / hệ Anh (US), ý nghĩa vật lý và quy ước dấu (+ / &minus;) của mọi ký hiệu dùng trong 5 chương.</p>
        </div>
        ${tabsHtml}
        <section class="card">
          <div class="problem-pills pills-compact">
            ${groups
              .map(
                (gp) =>
                  `<button class="pill-btn ${state.glossaryFilter === gp ? "active" : ""}" type="button" data-action="filter-glossary" data-val="${gp}">${gp === "ALL" ? `Tất cả (${glossary.length})` : gp}</button>`
              )
              .join("")}
          </div>
        </section>
        <section class="card">
          <div class="table-wrap">
            <table class="data-table glossary-table">
              <thead>
                <tr>
                  <th>Ký hiệu</th>
                  <th>Tên gọi</th>
                  <th>Đơn vị (SI / US)</th>
                  <th>Ý nghĩa &amp; Quy ước dấu</th>
                </tr>
              </thead>
              <tbody>
                ${gList
                  .map(
                    (g) => `
                  <tr>
                    <td class="glossary-sym"><span class="math">${g.html}</span></td>
                    <td><strong>${g.name}</strong><div class="glossary-group">${g.group}</div></td>
                    <td><div class="glossary-unit"><strong>SI:</strong> ${g.unitSi}</div><div class="glossary-unit"><strong>US:</strong> ${g.unitUs}</div></td>
                    <td><div>${g.meaning}</div><div class="glossary-sign">${g.signRule}</div></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      `;
    }

    const chaptersFilter = ["ALL", "Chương 1", "Chương 2", "Chương 3", "Chương 5", "Chương 6"];
    const list = state.formulaFilter === "ALL" ? formulas : formulas.filter((f) => f.chapter === state.formulaFilter);

    return `
      <div class="page-header">
        <p class="page-eyebrow">Tra cứu Nhanh &middot; ${formulas.length} Công thức</p>
        <h1>Kho 29 Công thức Giải nhanh &amp; Bảng Thông số</h1>
        <p>Bấm vào từng thẻ để mở cửa sổ nổi xem ký hiệu, điều kiện áp dụng, mẹo nhớ nhanh và các bài tập liên quan.</p>
      </div>
      ${tabsHtml}
      <section class="card">
        <div class="problem-pills pills-compact">
          ${chaptersFilter
            .map(
              (cf) =>
                `<button class="pill-btn ${state.formulaFilter === cf ? "active" : ""}" type="button" data-action="filter-formula" data-val="${cf}">${cf === "ALL" ? `Tất cả (${formulas.length})` : cf}</button>`
            )
            .join("")}
        </div>
      </section>

      <div class="formula-grid">
        ${list
          .map(
            (f) => `
          <div class="formula-card-mini">
            <div>
              <span class="badge-group">${f.chapter}</span>
              <h3 class="formula-card-title">${f.name}</h3>
              <div class="math-block formula-card-math">${f.formulaHtml}</div>
            </div>
            <button class="btn btn-primary btn-sm" type="button" data-action="open-formula" data-fid="${f.id}">
              Mở chi tiết &amp; Mẹo nhớ
            </button>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  function render() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", !state.searchQuery && btn.dataset.view === state.view);
    });

    const section =
      state.searchQuery.trim()
        ? "default"
        : state.view === "ch5" || state.view === "ch6"
          ? "kinematics"
          : state.view === "traps"
            ? "traps"
            : state.view === "ch1" || state.view === "ch2" || state.view === "ch3"
              ? "statics"
              : "default";
    document.documentElement.dataset.section = section;

    let html = "";
    if (state.searchQuery.trim()) {
      html = renderSearchView(state.searchQuery);
    } else if (state.view === "guide") {
      html = renderGuideView();
    } else if (state.view === "formulas") {
      html = renderFormulasView();
    } else if (state.view === "converter") {
      html = renderConverterView();
    } else if (state.view === "supports") {
      html = renderSupportsView();
    } else if (state.view === "traps") {
      html = renderTrapsView();
    } else if (state.view === "quiz") {
      html = renderQuizView();
    } else {
      const ch = allChapters.find((c) => c.id === state.view) || allChapters[0];
      html = renderChapterView(ch);
    }

    mainEl.innerHTML = html;
    bindConverterInputs();
  }

  function bindConverterInputs() {
    const gEl = document.getElementById("convGroup");
    const vEl = document.getElementById("convVal");
    const fEl = document.getElementById("convFrom");
    const tEl = document.getElementById("convTo");
    if (!gEl) return;

    gEl.addEventListener("change", (e) => {
      convState.group = e.target.value;
      const keys = Object.keys(CONVERTER_GROUPS[convState.group].units);
      convState.from = keys[0];
      convState.to = keys[1] || keys[0];
      render();
    });
    fEl.addEventListener("change", (e) => {
      convState.from = e.target.value;
      render();
    });
    tEl.addEventListener("change", (e) => {
      convState.to = e.target.value;
      render();
    });
    vEl.addEventListener("input", (e) => {
      convState.value = e.target.value;
      const grp = CONVERTER_GROUPS[convState.group];
      const numVal = parseFloat(String(convState.value).replace(",", "."));
      const valid = !isNaN(numVal);
      const toU = grp.units[convState.to];
      const factor = grp.units[convState.from].toBase / toU.toBase;
      const rawOut = valid ? numVal * factor : 0;
      const box = document.querySelector(".converter-result");
      if (box) {
        box.innerHTML = `
          <div class="converter-main">
            ${valid ? `Kết quả chuẩn (3 chữ số có nghĩa): ${formatSigFigs(rawOut, 3)} ${toU.short || convState.to}` : "Vui lòng nhập giá trị số hợp lệ"}
          </div>
          ${valid ? `<div>Giá trị chính xác: <span class="math">${rawOut.toFixed(6).replace(".", ",")}</span> | Cách viết tự luận: <span class="math">${convState.value} &times; ${factor.toPrecision(6).replace(".", ",")} = ${formatSigFigs(rawOut, 3)}</span></div>` : ""}
        `;
      }
    });
  }

  /* === EVENT DELEGATION === */
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest(".nav-btn");
    if (navBtn) {
      state.searchQuery = "";
      if (searchEl) searchEl.value = "";
      state.view = navBtn.dataset.view;
      sidebarEl.classList.remove("open");
      backdropEl.classList.remove("open");
      render();
      window.scrollTo({ top: 0 });
      return;
    }

    const actBtn = e.target.closest("[data-action]");
    if (!actBtn) return;
    const action = actBtn.dataset.action;
    const id = actBtn.dataset.id;
    const stateKey = actBtn.dataset.key || id;

    if (action === "toggle-theory") {
      const chId = actBtn.dataset.ch;
      state.theoryOpen[chId] = !state.theoryOpen[chId];
      render();
    } else if (action === "set-chapter-tab") {
      state.chapterTab[actBtn.dataset.ch] = actBtn.dataset.tab;
      render();
      if (actBtn.dataset.scroll === "top") {
        window.scrollTo({ top: 0 });
      }
    } else if (action === "set-formula-tab") {
      state.formulaTab = actBtn.dataset.tab;
      render();
    } else if (action === "filter-glossary") {
      state.glossaryFilter = actBtn.dataset.val;
      render();
    } else if (action === "pick-problem") {
      state.chapterTab[actBtn.dataset.ch] = "problems";
      state.activeProblemByChapter[actBtn.dataset.ch] = actBtn.dataset.pid;
      render();
      if (actBtn.dataset.scroll === "top") {
        window.scrollTo({ top: 0 });
      }
    } else if (action === "set-font") {
      const sz = actBtn.dataset.size;
      if (sz === "sm" || sz === "md" || sz === "lg") {
        state.fontSize = sz;
        safeSet(FONT_KEY, sz);
        applyPreferencesUI();
      }
    } else if (action === "toggle-layer") {
      const l = getLayerState(stateKey);
      const key = actBtn.dataset.layer;
      l[key] = !l[key];
      render();
    } else if (action === "toggle-explain") {
      state.showExplain[stateKey] = !isExplainVisible(stateKey);
      render();
    } else if (action === "reveal-step") {
      state.revealedSteps[stateKey] = Number(actBtn.dataset.step);
      render();
    } else if (action === "reveal-next") {
      const cur = getRevealedCount(stateKey);
      state.revealedSteps[stateKey] = cur + 1;
      render();
    } else if (action === "reveal-all") {
      const found = findProblemById(id);
      state.revealedSteps[stateKey] = found ? found.problem.steps.length : 5;
      render();
    } else if (action === "collapse-steps") {
      state.revealedSteps[stateKey] = 1;
      render();
    } else if (action === "toggle-done") {
      if (state.doneIds.has(id)) state.doneIds.delete(id);
      else state.doneIds.add(id);
      saveDone();
      render();
    } else if (action === "filter-support") {
      state.supportFilter = actBtn.dataset.val;
      render();
    } else if (action === "toggle-support-flash") {
      state.supportFlashcardMode = !state.supportFlashcardMode;
      state.revealedSupports.clear();
      render();
    } else if (action === "flip-support") {
      state.revealedSupports.add(actBtn.dataset.sid);
      render();
    } else if (action === "jump-problem") {
      state.searchQuery = "";
      if (searchEl) searchEl.value = "";
      state.view = actBtn.dataset.view;
      state.chapterTab[state.view] = "problems";
      state.activeProblemByChapter[state.view] = actBtn.dataset.pid;
      render();
      window.scrollTo({ top: 0 });
    } else if (action === "open-formula") {
      openFormulaModal(actBtn.dataset.fid);
    } else if (action === "close-formula") {
      closeFormulaModal();
    } else if (action === "filter-formula") {
      state.formulaFilter = actBtn.dataset.val;
      render();
    } else if (action === "jump-from-formula") {
      closeFormulaModal();
      state.searchQuery = "";
      if (searchEl) searchEl.value = "";
      state.view = actBtn.dataset.view;
      state.chapterTab[state.view] = "problems";
      state.activeProblemByChapter[state.view] = actBtn.dataset.pid;
      render();
      window.scrollTo({ top: 0 });
    } else if (action === "answer-quiz") {
      state.quizAnswers[Number(actBtn.dataset.qi)] = Number(actBtn.dataset.oi);
      render();
    } else if (action === "reset-quiz") {
      state.quizAnswers = {};
      render();
    }
  });

  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      render();
    });
  }

  document.getElementById("menuToggle").addEventListener("click", () => {
    sidebarEl.classList.toggle("open");
    backdropEl.classList.toggle("open");
  });

  backdropEl.addEventListener("click", () => {
    sidebarEl.classList.remove("open");
    backdropEl.classList.remove("open");
  });

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    safeSet(THEME_KEY, state.theme);
    applyPreferencesUI();
  }

  const themeToggleBtn = document.getElementById("themeToggle");
  if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);

  const mobileThemeToggleBtn = document.getElementById("mobileThemeToggle");
  if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener("click", toggleTheme);

  const sidebarCollapseBtn = document.getElementById("sidebarCollapseBtn");
  if (sidebarCollapseBtn) {
    sidebarCollapseBtn.addEventListener("click", () => {
      state.sidebarCollapsed = true;
      safeSet(SIDEBAR_KEY, "collapsed");
      applyPreferencesUI();
    });
  }

  const sidebarExpandBtn = document.getElementById("sidebarExpandBtn");
  if (sidebarExpandBtn) {
    sidebarExpandBtn.addEventListener("click", () => {
      state.sidebarCollapsed = false;
      safeSet(SIDEBAR_KEY, "expanded");
      applyPreferencesUI();
    });
  }

  if (modalEl) {
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeFormulaModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalEl && !modalEl.hidden) {
      closeFormulaModal();
    }
  });

  applyPreferencesUI();
  updateProgressUI();
  render();
})();
