import { REGIONS, CASKS, BOTTLES, GLOSSARY, HK_GUIDE } from "./data.js";

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const JOURNAL_KEY = "wutong:whisky-journal:v1";
const STYLES = ["全部", "重泥煤", "雪莉炸彈", "清新果香", "平衡複雜", "辛香濃郁"];

let activeRegionId = REGIONS[0].id;
let activeStyle = "全部";
let bottleQuery = "";
let glossaryQuery = "";

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function paintIcons() {
  if (typeof lucide !== "undefined" && lucide.createIcons) {
    lucide.createIcons();
  }
}

/* ---------- Tabs ---------- */
function initTabs() {
  const buttons = $$(".tab-btn");
  const panels = $$(".tab-panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      panels.forEach((p) => {
        p.classList.toggle("active", p.id === `panel-${target}`);
      });
    });
  });
}

/* ---------- SVG Flavor Radar Chart ---------- */
function buildRadarSvg(profile) {
  const axes = [
    { key: "peat", label: "泥煤煙燻" },
    { key: "fruit", label: "花果甜香" },
    { key: "sherry", label: "雪莉果乾" },
    { key: "spice", label: "木質辛香" },
    { key: "body", label: "酒體厚度" }
  ];

  const cx = 105;
  const cy = 105;
  const maxR = 68;
  const count = axes.length;

  const pointAt = (idx, ratio) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count;
    return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
  };

  const rings = [0.25, 0.5, 0.75, 1]
    .map((r) => {
      const pts = axes.map((_, i) => pointAt(i, r).join(",")).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="rgba(226,174,108,0.18)" stroke-width="1" />`;
    })
    .join("");

  const spokes = axes
    .map((_, i) => {
      const [x, y] = pointAt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(226,174,108,0.16)" stroke-width="1" />`;
    })
    .join("");

  const dataPts = axes
    .map((a, i) => pointAt(i, (profile[a.key] || 1) / 5).join(","))
    .join(" ");

  const dots = axes
    .map((a, i) => {
      const [x, y] = pointAt(i, (profile[a.key] || 1) / 5);
      return `<circle cx="${x}" cy="${y}" r="3.4" fill="#f2be74" />`;
    })
    .join("");

  const labels = axes
    .map((a, i) => {
      const [x, y] = pointAt(i, 1.25);
      return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" fill="#f2e4d2" font-size="10.5">${a.label}</text>`;
    })
    .join("");

  return `
    <svg viewBox="0 0 210 210" width="205" height="205" role="img" aria-label="五維風味雷達圖">
      ${rings}
      ${spokes}
      <polygon points="${dataPts}" fill="rgba(217,147,58,0.32)" stroke="#f2be74" stroke-width="2" />
      ${dots}
      ${labels}
    </svg>
  `;
}

/* ---------- Regions ---------- */
function renderRegions() {
  const list = $("#regionList");
  const detail = $("#regionDetail");
  if (!list || !detail) return;

  list.innerHTML = REGIONS.map(
    (r) => `
      <button type="button" class="region-item ${r.id === activeRegionId ? "active" : ""}" data-region="${r.id}">
        <span>
          <span class="region-item-name">${escapeHtml(r.name)}</span>
          <span class="region-item-en">${escapeHtml(r.en)}</span>
        </span>
        <span class="region-country-tag">${escapeHtml(r.country)}</span>
      </button>
    `
  ).join("");

  list.querySelectorAll(".region-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRegionId = btn.dataset.region;
      renderRegions();
    });
  });

  const current = REGIONS.find((r) => r.id === activeRegionId) || REGIONS[0];
  detail.innerHTML = `
    <div class="region-detail-top">
      <div>
        <span class="region-country-tag">${escapeHtml(current.country)}</span>
        <h3 style="margin: 10px 0 4px; font-size: 26px">${escapeHtml(current.name)} <span style="font-size: 15px; color: var(--muted); font-weight: 400">${escapeHtml(current.en)}</span></h3>
        <p style="margin: 8px 0 0; color: var(--muted); font-size: 14px">${escapeHtml(current.summary)}</p>
        <div class="tag-row">
          ${current.keywords.map((k) => `<span class="pill-tag">${escapeHtml(k)}</span>`).join("")}
        </div>
      </div>
      <div class="radar-wrap">
        ${buildRadarSvg(current.profile)}
        <span class="radar-caption">產區典型風味雷達（滿分 5）</span>
      </div>
    </div>

    <div class="meta-grid">
      <div class="meta-box">
        <h4>代表酒廠</h4>
        <p>${escapeHtml(current.distilleries)}</p>
      </div>
      <div class="meta-box">
        <h4>入門推薦</h4>
        <p>${escapeHtml(current.starter)}</p>
      </div>
      <div class="meta-box">
        <h4>進階老饕之選</h4>
        <p>${escapeHtml(current.enthusiast)}</p>
      </div>
      <div class="meta-box">
        <h4>香港酒友小貼士</h4>
        <p>${escapeHtml(current.hkTip)}</p>
      </div>
    </div>
  `;
}

/* ---------- Bottles ---------- */
function renderStyleChips() {
  const wrap = $("#styleChips");
  if (!wrap) return;
  wrap.innerHTML = STYLES.map(
    (st) =>
      `<button type="button" class="chip ${st === activeStyle ? "active" : ""}" data-style="${st}">${st}</button>`
  ).join("");

  wrap.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeStyle = chip.dataset.style;
      renderStyleChips();
      renderBottles();
    });
  });
}

function renderBottles() {
  const grid = $("#bottleGrid");
  const badge = $("#bottleCountBadge");
  if (!grid) return;

  const q = bottleQuery.trim().toLowerCase();
  const filtered = BOTTLES.filter((b) => {
    const matchStyle = activeStyle === "全部" || b.style === activeStyle;
    const haystack = `${b.name} ${b.en} ${b.regionLabel} ${b.style} ${b.cask} ${b.desc} ${b.nose} ${b.palate}`.toLowerCase();
    const matchQuery = !q || haystack.includes(q);
    return matchStyle && matchQuery;
  });

  if (badge) badge.textContent = `顯示 ${filtered.length} / ${BOTTLES.length} 款`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="card" style="grid-column: 1 / -1; text-align: center; color: var(--muted)">找不到符合「${escapeHtml(bottleQuery)}」的酒款，試試換個關鍵字或切換風味分類。</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (b) => `
      <article class="card card-interactive" data-bottle-id="${b.id}">
        <div class="bottle-top">
          <div>
            <h4 class="bottle-title">${escapeHtml(b.name)}</h4>
            <p class="bottle-en">${escapeHtml(b.en)}</p>
          </div>
          <span class="bottle-price">${escapeHtml(b.hkPrice)}</span>
        </div>
        <div class="tag-row">
          <span class="pill-tag">${escapeHtml(b.regionLabel)}</span>
          <span class="pill-tag subtle">${escapeHtml(b.style)}</span>
          <span class="pill-tag subtle">${escapeHtml(b.abv)}</span>
        </div>
        <p class="bottle-desc">${escapeHtml(b.desc)}</p>
        <div class="mini-bars">
          ${renderMiniBar("泥煤煙燻", b.scores.peat)}
          ${renderMiniBar("花果甜香", b.scores.fruit)}
          ${renderMiniBar("雪莉果乾", b.scores.sherry)}
          ${renderMiniBar("酒體厚度", b.scores.body)}
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-bottle-id]").forEach((card) => {
    card.addEventListener("click", () => {
      const bottle = BOTTLES.find((b) => b.id === card.dataset.bottleId);
      if (bottle) openBottleModal(bottle);
    });
  });
}

function renderMiniBar(label, val) {
  const pct = Math.max(10, Math.min(100, (val / 5) * 100));
  return `
    <div class="mini-bar-row">
      <span>${label}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      <span>${val}/5</span>
    </div>
  `;
}

function openBottleModal(b) {
  const modal = $("#bottleModal");
  const title = $("#modalTitle");
  const sub = $("#modalSub");
  const body = $("#modalBody");
  if (!modal || !title || !sub || !body) return;

  title.textContent = b.name;
  sub.textContent = `${b.en} · ${b.regionLabel} · ${b.abv} · 香港參考價 ${b.hkPrice}`;
  body.innerHTML = `
    <div class="tag-row" style="margin-top: 0; margin-bottom: 12px">
      <span class="pill-tag">${escapeHtml(b.style)}</span>
      <span class="pill-tag subtle">桶型：${escapeHtml(b.cask)}</span>
    </div>
    <p style="margin: 0 0 14px; color: var(--muted); font-size: 14px">${escapeHtml(b.desc)}</p>
    <div class="meta-grid">
      <div class="meta-box">
        <h4>香氣（Nose）</h4>
        <p>${escapeHtml(b.nose)}</p>
      </div>
      <div class="meta-box">
        <h4>口感（Palate）</h4>
        <p>${escapeHtml(b.palate)}</p>
      </div>
      <div class="meta-box">
        <h4>尾韻（Finish）</h4>
        <p>${escapeHtml(b.finish)}</p>
      </div>
      <div class="meta-box">
        <h4>建議飲法</h4>
        <p>${escapeHtml(b.serve)}</p>
      </div>
    </div>
    <div style="margin-top: 16px; display: flex; justify-content: flex-end">
      <button type="button" class="btn" id="quickLogBottleBtn">加入我的品飲筆記</button>
    </div>
  `;

  $("#quickLogBottleBtn")?.addEventListener("click", () => {
    closeBottleModal();
    $("#jName").value = b.name;
    $("#jMeta").value = `${b.regionLabel} · ${b.abv} · ${b.cask}`;
    $("#jWhere").value = `參考價 ${b.hkPrice}`;
    document.querySelector('[data-tab="journal"]')?.click();
    $("#jNotes")?.focus();
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeBottleModal() {
  const modal = $("#bottleModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

/* ---------- Casks & Glossary ---------- */
function renderCasks() {
  const grid = $("#caskGrid");
  if (!grid) return;

  grid.innerHTML = CASKS.map(
    (c) => `
      <article class="card">
        <div class="cask-head">
          <div>
            <h4 style="margin: 0; font-size: 17px">${escapeHtml(c.name)}</h4>
            <p style="margin: 2px 0 0; font-size: 12px; color: var(--muted)">${escapeHtml(c.wood)}</p>
          </div>
          <span class="cask-swatch" style="background: ${c.color}" title="典型酒色參考"></span>
        </div>
        <div class="tag-row" style="margin-top: 6px">
          ${c.flavors.map((f) => `<span class="pill-tag">${escapeHtml(f)}</span>`).join("")}
        </div>
        <p class="bottle-desc">${escapeHtml(c.desc)}</p>
        <p style="margin: 0; font-size: 12px; color: var(--muted-2)">代表酒款：${escapeHtml(c.examples)}</p>
      </article>
    `
  ).join("");
}

function renderGlossary() {
  const grid = $("#glossaryGrid");
  if (!grid) return;

  const q = glossaryQuery.trim().toLowerCase();
  const list = GLOSSARY.filter(
    (g) => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q)
  );

  grid.innerHTML = list
    .map(
      (g) => `
      <article class="card">
        <h4 class="glossary-term">${escapeHtml(g.term)}</h4>
        <p class="glossary-def">${escapeHtml(g.def)}</p>
      </article>
    `
    )
    .join("");
}

/* ---------- Tools: HK Duty & Dilution ---------- */
function updateDutyCalc() {
  const price = Math.max(0, Number($("#dutyPrice")?.value) || 0);
  const qty = Math.max(1, Math.floor(Number($("#dutyQty")?.value) || 1));
  const box = $("#dutyResult");
  if (!box) return;

  const perBottleNew = price <= 200 ? price * 1.0 : 200 * 1.0 + (price - 200) * 0.1;
  const perBottleOld = price * 1.0;
  const totalDuty = perBottleNew * qty;
  const saved = (perBottleOld - perBottleNew) * qty;
  const effectiveRate = price > 0 ? (perBottleNew / price) * 100 : 0;

  box.innerHTML = `
    <div style="font-size: 12px; color: var(--muted)">新制應繳烈酒稅總額（${qty} 支）</div>
    <div class="result-big">HK$ ${totalDuty.toFixed(1)}</div>
    <p class="result-note">
      每支稅額 HK$${perBottleNew.toFixed(1)}（有效稅率 ${effectiveRate.toFixed(1)}%），
      相比 2024 舊制（100%）節省 <strong style="color: var(--amber-bright)">HK$${saved.toFixed(1)}</strong>。
      含稅成本約 HK$${((price + perBottleNew) * qty).toFixed(1)}（未計運費）。
    </p>
  `;
}

function updateDilutionCalc() {
  const current = Number($("#abvCurrent")?.value) || 0;
  const target = Number($("#abvTarget")?.value) || 0;
  const vol = Number($("#pourVolume")?.value) || 0;
  const box = $("#dilutionResult");
  if (!box) return;

  if (current <= 0 || target <= 0 || vol <= 0) {
    box.innerHTML = `<p class="result-note">請輸入有效數值。</p>`;
    return;
  }

  if (target >= current) {
    box.innerHTML = `
      <div class="result-big">0 ml</div>
      <p class="result-note">目標酒精度已高於或等於原酒度數，無需加水稀釋。</p>
    `;
    return;
  }

  const waterMl = vol * (current / target - 1);
  const drops = Math.round(waterMl * 20); // ~20 drops per ml
  const finalVol = vol + waterMl;

  box.innerHTML = `
    <div style="font-size: 12px; color: var(--muted)">建議加入純淨室溫水</div>
    <div class="result-big">${waterMl.toFixed(1)} ml（約 ${drops} 滴）</div>
    <p class="result-note">
      稀釋後杯中總容量約 ${finalVol.toFixed(1)} ml，酒精度降至 ${target}%。建議每次先加 2-3 滴試味，不要一次倒太快。
    </p>
  `;
}

function renderHkGuide() {
  const grid = $("#hkGuideGrid");
  if (!grid) return;

  grid.innerHTML = HK_GUIDE.map(
    (g) => `
      <article class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px">
          <h4 style="margin: 0; font-size: 17px">${escapeHtml(g.title)}</h4>
          <span class="pill-tag">${escapeHtml(g.badge)}</span>
        </div>
        <ul style="margin: 0; padding-left: 18px; color: var(--muted); font-size: 13.5px; display: grid; gap: 6px">
          ${g.points.map((p) => `<li>${escapeHtml(p)}</li>`).join("")}
        </ul>
      </article>
    `
  ).join("");
}

/* ---------- Personal Tasting Journal ---------- */
function loadJournal() {
  try {
    const raw = localStorage.getItem(JOURNAL_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveJournal(entries) {
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
  updateStats();
}

function renderJournal() {
  const list = $("#journalList");
  if (!list) return;
  const entries = loadJournal();

  if (!entries.length) {
    list.innerHTML = `<p style="margin: 0; color: var(--muted); font-size: 13.5px">還沒有品飲紀錄。你可以從左邊表單新增，或在「經典酒款庫」點選一款酒直接帶入！</p>`;
    return;
  }

  list.innerHTML = entries
    .map((e) => {
      const stars = "★".repeat(e.rating) + "☆".repeat(5 - e.rating);
      return `
        <article class="journal-item">
          <div class="journal-head">
            <div>
              <strong>${escapeHtml(e.name)}</strong>
              <span class="stars" style="margin-left: 8px">${stars}</span>
            </div>
            <button type="button" class="btn btn-danger" data-del-id="${escapeHtml(e.id)}">刪除</button>
          </div>
          ${e.meta ? `<div style="font-size: 12px; color: var(--amber-bright)">${escapeHtml(e.meta)}</div>` : ""}
          ${e.where ? `<div style="font-size: 12px; color: var(--muted)">地點／價格：${escapeHtml(e.where)}</div>` : ""}
          ${e.notes ? `<p style="margin: 4px 0 0; font-size: 13px; color: var(--text)">${escapeHtml(e.notes)}</p>` : ""}
          <div style="font-size: 11px; color: var(--muted-2)">${escapeHtml(e.date)}</div>
        </article>
      `;
    })
    .join("");

  list.querySelectorAll("[data-del-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = loadJournal().filter((item) => item.id !== btn.dataset.delId);
      saveJournal(next);
      renderJournal();
    });
  });
}

function initJournalForm() {
  const form = $("#journalForm");
  if (!form) return;

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const name = $("#jName").value.trim();
    if (!name) return;

    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      meta: $("#jMeta").value.trim(),
      where: $("#jWhere").value.trim(),
      rating: Number($("#jRating").value) || 4,
      notes: $("#jNotes").value.trim(),
      date: new Date().toLocaleString("zh-HK", { hour12: false })
    };

    const entries = [entry, ...loadJournal()];
    saveJournal(entries);
    renderJournal();
    form.reset();
    $("#jRating").value = "4";
  });

  $("#exportJournalBtn")?.addEventListener("click", () => {
    const data = JSON.stringify(loadJournal(), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wutong-whisky-journal-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
}

function updateStats() {
  if ($("#statRegions")) $("#statRegions").textContent = String(REGIONS.length);
  if ($("#statBottles")) $("#statBottles").textContent = String(BOTTLES.length);
  if ($("#statCasks")) $("#statCasks").textContent = String(CASKS.length);
  if ($("#statNotes")) $("#statNotes").textContent = String(loadJournal().length);
}

/* ---------- Init ---------- */
function main() {
  initTabs();
  renderRegions();
  renderStyleChips();
  renderBottles();
  renderCasks();
  renderGlossary();
  renderHkGuide();
  updateDutyCalc();
  updateDilutionCalc();
  renderJournal();
  initJournalForm();
  updateStats();
  paintIcons();

  $("#bottleSearch")?.addEventListener("input", (e) => {
    bottleQuery = e.target.value;
    renderBottles();
  });

  $("#glossarySearch")?.addEventListener("input", (e) => {
    glossaryQuery = e.target.value;
    renderGlossary();
  });

  $("#dutyPrice")?.addEventListener("input", updateDutyCalc);
  $("#dutyQty")?.addEventListener("input", updateDutyCalc);
  $("#abvCurrent")?.addEventListener("input", updateDilutionCalc);
  $("#abvTarget")?.addEventListener("input", updateDilutionCalc);
  $("#pourVolume")?.addEventListener("input", updateDilutionCalc);

  $("#closeModalBtn")?.addEventListener("click", closeBottleModal);
  $("#bottleModal")?.addEventListener("click", (e) => {
    if (e.target.id === "bottleModal") closeBottleModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeBottleModal();
  });
}

main();
