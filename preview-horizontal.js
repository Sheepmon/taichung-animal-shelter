/* =========================================================
   臺中市動物之家 — 橫向滾動測試版控制器（整合圖一～圖三完整功能與網站導覽）
   ========================================================= */

(() => {
  const D = window.V2_DATA;
  const P = window.HZ_PREVIEW_DATA;
  const PAGE_SIZE = 15; // 3 × 5 cards per page
  const FAV_KEY = "hz_fav_pets_v1";

  const hzTrack = document.getElementById("hzTrack");
  const panel1 = document.getElementById("hzPanel1");
  const panel2 = document.getElementById("hzPanel2");
  const desktopNav = document.getElementById("desktopNav");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileAccordion = document.getElementById("mobileAccordion");
  const mobileAccordionList = document.getElementById("mobileAccordionList");

  // Accessibility bar & Sitemap overlay
  const openSitemapBtn = document.getElementById("openSitemapBtn");
  const sitemapPageOverlay = document.getElementById("sitemapPageOverlay");
  const sitemapBackBtn = document.getElementById("sitemapBackBtn");
  const sitemapPageBody = document.getElementById("sitemapPageBody");
  const fontBtns = document.querySelectorAll("[data-font]");
  const contrastToggleBtn = document.getElementById("contrastToggleBtn");
  const autoPlayToggleBtn = document.getElementById("autoPlayToggleBtn");
  const openSearchBtn = document.getElementById("openSearchBtn");

  // Hero & News
  const heroSection = document.getElementById("heroSection");
  const heroTitle = document.getElementById("heroTitle");
  const heroCtaBtn = document.getElementById("heroCtaBtn");
  const heroDots = document.getElementById("heroDots");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");
  const newsGrid = document.getElementById("hzNewsGrid");
  const newsPrevBtn = document.getElementById("hzNewsPrev");
  const newsNextBtn = document.getElementById("hzNewsNext");
  const newsDots = document.getElementById("hzNewsDots");

  // Page 2 views & controls
  const catalogHeading = document.getElementById("hzCatalogHeading");
  const adoptView = document.getElementById("hzAdoptView");
  const lostView = document.getElementById("hzLostView");

  // Adopt controls
  const speciesTabBtns = [...document.querySelectorAll("[data-pet-tab]")];
  const sourceSelect = document.getElementById("hzSourceSelect");
  const favOnlyCheck = document.getElementById("hzFavOnly");
  const favCountEl = document.getElementById("hzFavCount");
  const searchInput = document.getElementById("hzSearchInput");
  const searchClear = document.getElementById("hzSearchClear");
  const browseSitesBtn = document.getElementById("hzBrowseSitesBtn");
  const adoptFilterBtn = document.getElementById("hzAdoptFilterBtn");
  const adoptFilterLabel = document.getElementById("hzAdoptFilterLabel");
  const adoptAdvPanel = document.getElementById("hzAdoptAdvPanel");
  const adoptChipSel = document.getElementById("hzAdoptChip");
  const adoptReasonSel = document.getElementById("hzAdoptReason");
  const adoptSexSel = document.getElementById("hzAdoptSex");
  const adoptLimbSel = document.getElementById("hzAdoptLimb");
  const adoptClearAdv = document.getElementById("hzAdoptClearAdv");
  const resultCount = document.getElementById("hzResultCount");
  const catalogGrid = document.getElementById("hzCatalogGrid");
  const paginationEl = document.getElementById("hzPagination");

  // Lost & Found controls (協尋登記 / 拾獲登記 moved to right floating capsule -> full-page overlays)
  const lostFloatDock = document.getElementById("hzLostFloatDock");
  const openLostRegBtn = document.getElementById("hzOpenLostRegBtn");
  const openFoundRegBtn = document.getElementById("hzOpenFoundRegBtn");
  const lostFormOverlay = document.getElementById("hzLostFormOverlay");
  const lostFormBackBtn = document.getElementById("hzLostFormBackBtn");
  const foundOverlay = document.getElementById("hzFoundOverlay");
  const foundBackBtn = document.getElementById("hzFoundBackBtn");
  const catalogContainer = document.querySelector(".hz-catalog-container");
  const lostStatusSel = document.getElementById("hzLostStatus");
  const lostSpeciesSel = document.getElementById("hzLostSpecies");
  const govOverlay = document.getElementById("hzGovOverlay");
  const govBackBtn = document.getElementById("hzGovBackBtn");
  const govBreadcrumb = document.getElementById("hzGovBreadcrumb");
  const govOverlayBody = document.getElementById("hzGovOverlayBody");
  const G = window.HZ_GOV_DATA || {};
  const lostDistrictSel = document.getElementById("hzLostDistrict");
  const lostKeywordInput = document.getElementById("hzLostKeyword");
  const lostFilterBtn = document.getElementById("hzLostFilterBtn");
  const lostFilterLabel = document.getElementById("hzLostFilterLabel");
  const lostAdvPanel = document.getElementById("hzLostAdvPanel");
  const lostChipSel = document.getElementById("hzLostChip");
  const lostReasonSel = document.getElementById("hzLostReason");
  const lostSexSel = document.getElementById("hzLostSex");
  const lostLimbSel = document.getElementById("hzLostLimb");
  const lostClearAdv = document.getElementById("hzLostClearAdv");
  const lostResultCount = document.getElementById("hzLostResultCount");
  const lostGrid = document.getElementById("hzLostGrid");
  const lostPaginationEl = document.getElementById("hzLostPagination");

  // Forms
  const lostReportForm = document.getElementById("hzLostReportForm");
  const lfDistrict = document.getElementById("lfDistrict");
  const lfPhoto = document.getElementById("lfPhoto");
  const lfPhotoWrap = document.getElementById("lfPhotoWrap");
  const lfPhotoPreview = document.getElementById("lfPhotoPreview");
  const lfFeedback = document.getElementById("lfFeedback");
  const foundForm = document.getElementById("hzFoundForm");
  const ffDistrict = document.getElementById("ffDistrict");
  const ffFeedback = document.getElementById("ffFeedback");
  const printSlip = document.getElementById("hzPrintSlip");

  // Partner sites full-page overlay (圖二)
  const sitesOverlay = document.getElementById("hzSitesOverlay");
  const sitesBackBtn = document.getElementById("hzSitesBackBtn");
  const siteDistrictSel = document.getElementById("hzSiteDistrict");
  const siteKeywordInput = document.getElementById("hzSiteKeyword");
  const sitesGrid = document.getElementById("hzSitesGrid");
  const sitesCount = document.getElementById("hzSitesCount");

  // Modal & device switcher
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const deviceBtns = document.querySelectorAll("[data-device]");

  // State
  let heroIdx = 0;
  let heroTimer = null;
  let heroHovered = false;
  let autoPlayEnabled = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let newsOffset = 0;
  let currentPanel = 1;
  let currentMode = "adopt"; // adopt | lost
  let currentSpecies = "dog";
  let currentSource = "all";
  let favOnly = false;
  let searchQuery = "";
  let adoptPage = 1;
  let lostPage = 1;
  let uploadedPhotoDataUrl = "";
  let wheelLocked = false;
  let wheelUnlockTimer = null;
  let touchStartX = 0;
  let touchStartY = 0;
  let lastFocusedEl = null;

  const esc = (s) =>
    String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  // Favorites storage
  function loadFavs() {
    try {
      const raw = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
      return new Set(Array.isArray(raw) ? raw : []);
    } catch {
      return new Set();
    }
  }
  const favSet = loadFavs();
  function saveFavs() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify([...favSet]));
    } catch {
      // ignore storage errors
    }
    favCountEl.textContent = String(favSet.size);
  }

  // Populate Taichung districts in all 3 selects
  function populateDistricts() {
    (P.districts || []).forEach((d) => {
      [lostDistrictSel, lfDistrict, ffDistrict].forEach((sel) => {
        if (!sel) return;
        const opt = document.createElement("option");
        opt.value = d;
        opt.textContent = d;
        sel.appendChild(opt);
      });
    });
  }

  function lockWheel(ms = 650) {
    wheelLocked = true;
    clearTimeout(wheelUnlockTimer);
    wheelUnlockTimer = setTimeout(() => {
      wheelLocked = false;
    }, ms);
  }

  function syncLostFloatDock() {
    const show = currentPanel === 2 && currentMode === "lost";
    lostFloatDock.hidden = !show;
    if (catalogContainer) catalogContainer.classList.toggle("has-float-dock", show);
  }

  function updateNavHighlight() {
    let activeId = "home";
    if (currentPanel === 2) activeId = currentMode === "lost" ? "lost-found" : "adoption";
    desktopNav.querySelectorAll(".nav-link").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.navId === activeId);
    });
    syncLostFloatDock();
  }

  function syncUrlHash() {
    const hash = currentPanel === 1 ? "#top" : currentMode === "lost" ? "#lost" : "#adoption";
    if (window.location.hash !== hash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", hash);
    }
  }

  function goToPanel(num, opts = {}) {
    if (opts.mode) {
      setCatalogMode(opts.mode, { resetPage: Boolean(opts.resetPage), scrollTop: true, skipHash: true, subtab: opts.subtab });
    }
    const target = num === 2 ? panel2 : panel1;
    currentPanel = num === 2 ? 2 : 1;
    lockWheel(650);
    if (opts.instant) {
      const prev = hzTrack.style.scrollBehavior;
      hzTrack.style.scrollBehavior = "auto";
      hzTrack.scrollLeft = target.offsetLeft;
      hzTrack.style.scrollBehavior = prev;
    } else {
      hzTrack.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    }
    updateNavHighlight();
    if (!opts.skipHash) syncUrlHash();
    if (opts.focusSearch) {
      setTimeout(() => {
        const el = currentMode === "lost" ? lostKeywordInput : searchInput;
        if (el) el.focus();
      }, 360);
    }
  }

  hzTrack.addEventListener("scroll", () => {
    const mid = hzTrack.clientWidth * 0.5;
    const nextPanel = hzTrack.scrollLeft >= mid ? 2 : 1;
    if (nextPanel !== currentPanel) {
      currentPanel = nextPanel;
      updateNavHighlight();
      syncUrlHash();
    }
  });

  document.querySelectorAll("[data-hz-jump]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      goToPanel(Number(el.dataset.hzJump));
    });
  });

  function openLostFormOverlay() {
    lastFocusedEl = document.activeElement;
    closeModal();
    closeMobileMenu();
    lostFormOverlay.classList.add("is-open");
    lostFormOverlay.setAttribute("aria-hidden", "false");
    lostFormBackBtn.focus();
  }
  function closeLostFormOverlay() {
    lostFormOverlay.classList.remove("is-open");
    lostFormOverlay.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }
  function openFoundOverlay() {
    lastFocusedEl = document.activeElement;
    closeModal();
    closeMobileMenu();
    foundOverlay.classList.add("is-open");
    foundOverlay.setAttribute("aria-hidden", "false");
    foundBackBtn.focus();
  }
  function closeFoundOverlay() {
    foundOverlay.classList.remove("is-open");
    foundOverlay.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  openLostRegBtn.addEventListener("click", openLostFormOverlay);
  lostFormBackBtn.addEventListener("click", closeLostFormOverlay);
  openFoundRegBtn.addEventListener("click", openFoundOverlay);
  foundBackBtn.addEventListener("click", closeFoundOverlay);

  // Page 1 never scrolls vertically
  hzTrack.addEventListener(
    "wheel",
    (e) => {
      if (
        modalBackdrop.classList.contains("is-open") ||
        sitemapPageOverlay.classList.contains("is-open") ||
        sitesOverlay.classList.contains("is-open") ||
        lostFormOverlay.classList.contains("is-open") ||
        foundOverlay.classList.contains("is-open") ||
        govOverlay.classList.contains("is-open")
      ) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (currentPanel === 1) {
        e.preventDefault();
        if (!wheelLocked && e.deltaY > 8) goToPanel(2);
        return;
      }
      if (currentPanel === 2 && panel2.scrollTop <= 4 && e.deltaY < -8) {
        e.preventDefault();
        if (!wheelLocked) goToPanel(1);
      }
    },
    { passive: false }
  );

  panel1.addEventListener(
    "touchstart",
    (e) => {
      if (!e.touches.length) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  panel1.addEventListener(
    "touchmove",
    (e) => {
      if (!e.touches.length) return;
      const dx = touchStartX - e.touches[0].clientX;
      const dy = touchStartY - e.touches[0].clientY;
      if (Math.abs(dy) > Math.abs(dx)) {
        e.preventDefault();
        if (!wheelLocked && dy > 36) goToPanel(2);
      }
    },
    { passive: false }
  );

  // Accessibility Controls
  fontBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const size = btn.dataset.font;
      document.documentElement.classList.remove("font-sm", "font-md", "font-lg");
      document.documentElement.classList.add(`font-${size}`);
      fontBtns.forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-pressed", String(act));
      });
    });
  });

  contrastToggleBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("is-high-contrast");
    contrastToggleBtn.setAttribute("aria-pressed", String(on));
  });

  openSearchBtn.addEventListener("click", () => {
    goToPanel(2, { mode: currentMode, focusSearch: true });
  });

  // Sitemap Page Overlay (restored!)
  function openSitemapModal() {
    lastFocusedEl = document.activeElement;
    closeModal();
    closeMobileMenu();
    sitemapPageBody.innerHTML = `
      <h2 class="sm-section-title" id="sitemapPageTitle">無障礙導覽說明</h2>
      <p class="sm-desc">
        本網站依無障礙網頁設計原則建置，提供便捷鍵（Access Key）設定，方便鍵盤與輔助科技使用者快速瀏覽各項功能。
      </p>
      <h3 class="sm-subtitle">便捷鍵（AccessKey）設定說明</h3>
      <p class="sm-desc">
        Chrome／Edge（Windows）：<code>Alt + 快速鍵</code>；Firefox（Windows）：<code>Alt + Shift + 快速鍵</code>；Mac：<code>Ctrl + Option + 快速鍵</code>
      </p>
      <ul class="sm-keys">
        <li>快速鍵 <strong>U</strong>：跳至上方功能區塊（網站導覽、字級、高對比與搜尋）</li>
        <li>快速鍵 <strong>C</strong>：跳至主要內容區</li>
        <li>快速鍵 <strong>S</strong>：快速前往動物與協尋關鍵字搜尋</li>
        <li>快速鍵 <strong>B</strong>：跳至頁尾雙園區資訊區</li>
      </ul>
      <div class="sm-divider" aria-hidden="true"></div>
      <div class="sm-columns">
        <div>
          <div class="sm-col-header">佈告欄</div>
          <div class="sm-col-list">
            <button type="button" class="sm-link-btn" data-sm-action="scroll" data-sm-target="#top">首頁重點公告橫幅</button>
            <button type="button" class="sm-link-btn" data-sm-action="scroll" data-sm-target="#news-section">最新消息專區</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="volunteer">志工招募資訊</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="dog-report">流浪犬精準捕捉須知</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="welfare">管理策略及動物福利指標</button>
          </div>
        </div>
        <div>
          <div class="sm-col-header">認養與協尋</div>
          <div class="sm-col-list">
            <button type="button" class="sm-link-btn" data-sm-action="scroll" data-sm-target="#adoption-section">待認養動物專區</button>
            <button type="button" class="sm-link-btn" data-sm-action="sites">瀏覽認養據點</button>
            <button type="button" class="sm-link-btn" data-sm-action="link" data-sm-target="./adopt-guide.html">認養流程與規則</button>
            <button type="button" class="sm-link-btn" data-sm-action="scroll" data-sm-target="#lost-section">走失協尋公告</button>
            <button type="button" class="sm-link-btn" data-sm-action="lost-sub" data-sm-target="report-lost">我的毛孩走失了（刊登）</button>
            <button type="button" class="sm-link-btn" data-sm-action="lost-sub" data-sm-target="report-found">我拾獲了動物（預填單）</button>
          </div>
        </div>
        <div>
          <div class="sm-col-header">為民服務</div>
          <div class="sm-col-list">
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="emergency">動物急難救助通報</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="dog-report">遊蕩犬（捕犬）通報</button>
            <button type="button" class="sm-link-btn" data-sm-action="link" data-sm-target="./adopt.html">領養與送養服務專頁</button>
            <button type="button" class="sm-link-btn" data-sm-action="link" data-sm-target="./rehome.html">無法續養協助專頁</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-visit">園區參觀與預約導覽</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-remains">寵物遺體火化與植存</button>
          </div>
        </div>
        <div>
          <div class="sm-col-header">園區與相關連結</div>
          <div class="sm-col-list">
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-visit">南屯園區（中台路 601 號）</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-visit">后里園區（堤防路 370 號）</button>
            <a class="sm-link-btn" href="https://www.taichung.gov.tw/" target="_blank" rel="noopener noreferrer">臺中市政府全球資訊網 ↗</a>
            <a class="sm-link-btn" href="https://www.animal.taichung.gov.tw/" target="_blank" rel="noopener noreferrer">臺中市動物保護防疫處 ↗</a>
            <a class="sm-link-btn" href="https://www.animal.taichung.gov.tw/1521448/1521481" target="_blank" rel="noopener noreferrer">原官方網站首頁 ↗</a>
          </div>
        </div>
      </div>
    `;
    sitemapPageBody.querySelectorAll("[data-sm-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.smAction;
        const tgt = btn.dataset.smTarget;
        closeSitemapModal();
        if (act === "sites") openSitesModal();
        else if (act === "lost-sub") {
          goToPanel(2, { mode: "lost" });
          if (tgt === "report-lost") openLostFormOverlay();
          else if (tgt === "report-found") openFoundOverlay();
        }
        else runAction(act, tgt);
      });
    });
    sitemapPageOverlay.classList.add("is-open");
    sitemapPageOverlay.setAttribute("aria-hidden", "false");
    sitemapBackBtn.focus();
  }

  function closeSitemapModal() {
    sitemapPageOverlay.classList.remove("is-open");
    sitemapPageOverlay.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  openSitemapBtn.addEventListener("click", openSitemapModal);
  sitemapBackBtn.addEventListener("click", closeSitemapModal);

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (govOverlay.classList.contains("is-open")) closeGovOverlay();
      else if (lostFormOverlay.classList.contains("is-open")) closeLostFormOverlay();
      else if (foundOverlay.classList.contains("is-open")) closeFoundOverlay();
      else if (sitesOverlay.classList.contains("is-open")) closeSitesModal();
      else if (sitemapPageOverlay.classList.contains("is-open")) closeSitemapModal();
      else closeModal();
      closeMobileMenu();
      return;
    }
    if (
      modalBackdrop.classList.contains("is-open") ||
      sitemapPageOverlay.classList.contains("is-open") ||
      sitesOverlay.classList.contains("is-open") ||
      lostFormOverlay.classList.contains("is-open") ||
      foundOverlay.classList.contains("is-open") ||
      govOverlay.classList.contains("is-open")
    ) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (e.key === "ArrowRight") goToPanel(2);
    if (e.key === "ArrowLeft") goToPanel(1);
  });

  function openGovOverlay(type) {
    lastFocusedEl = document.activeElement;
    closeModal();
    closeMobileMenu();
    const fileLinks = (files) =>
      `<div class="hz-gov-files">${(files || [])
        .map((f) => `<a class="hz-file-link" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(f.label)}</span><span aria-hidden="true">↗</span></a>`)
        .join("")}</div>`;

    if (type === "emergency") {
      govBreadcrumb.innerHTML = `首頁 › <strong>動物急難救助與合約醫院</strong>`;
      const districts = [...new Set((G.emergencyHospitals || []).map((h) => h.district))];
      govOverlayBody.innerHTML = `
        <h2 class="hz-sites-title" id="hzGovOverlayTitle">動物急難救助與 13 家合約動物醫院</h2>
        <div class="hz-alert-banner" role="note">
          發現受傷或受困犬貓及經濟家畜禽類，請即刻撥打急難救助專線 <strong><a href="tel:04-23850949">04-23850949</a></strong>（清楚回報地點、地標與狀況）；野生動物請另洽農業局林務自然保育科。
        </div>
        <div class="hz-sites-filter-grid">
          <label class="hz-stack-field" for="hzHospDistrict">
            <span>行政區</span>
            <select id="hzHospDistrict" class="hz-select"><option value="all">全部行政區</option>${districts.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join("")}</select>
          </label>
          <label class="hz-stack-field" for="hzHospKeyword">
            <span>醫院名稱／地址／急診</span>
            <input type="search" id="hzHospKeyword" class="hz-input" placeholder="例如：24小時、夜間、西區" />
          </label>
        </div>
        <div class="hz-sites-grid" id="hzHospGrid"></div>
        <div class="hz-gov-section">
          <h3>官方救援作業程序與指引</h3>
          ${fileLinks(G.emergencyFiles)}
        </div>
      `;
      const renderHosps = () => {
        const d = document.getElementById("hzHospDistrict").value;
        const q = document.getElementById("hzHospKeyword").value.trim().toLowerCase();
        let list = G.emergencyHospitals || [];
        if (d !== "all") list = list.filter((h) => h.district === d);
        if (q) list = list.filter((h) => [h.name, h.district, h.addr, h.er, h.phone].join(" ").toLowerCase().includes(q));
        const grid = document.getElementById("hzHospGrid");
        if (!list.length) {
          grid.innerHTML = `<div class="pet-empty-card" style="grid-column:1/-1;"><h3>找不到符合條件的合約動物醫院</h3></div>`;
          return;
        }
        grid.innerHTML = list
          .map((h) => {
            const cls = h.highlight === "24h" ? "is-24h" : h.highlight === "night" ? "is-night" : "";
            return `
              <article class="hz-site-card">
                <span class="hz-er-badge ${cls}">${esc(h.er)}</span>
                <h3>${esc(h.name)}（${esc(h.district)}）</h3>
                <span>${esc(h.addr)}</span>
                <a href="tel:${esc(h.phone)}">${esc(h.phone)}</a>
                <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.addr)}" target="_blank" rel="noopener noreferrer">地圖導航</a>
              </article>`;
          })
          .join("");
      };
      document.getElementById("hzHospDistrict").addEventListener("change", renderHosps);
      document.getElementById("hzHospKeyword").addEventListener("input", renderHosps);
      renderHosps();
    } else if (type === "dog-report") {
      govBreadcrumb.innerHTML = `首頁 › <strong>遊蕩犬（捕犬）通報與防詐辨識</strong>`;
      govOverlayBody.innerHTML = `
        <h2 class="hz-sites-title" id="hzGovOverlayTitle">遊蕩犬（捕犬）通報與防詐辨識</h2>
        <div class="hz-alert-banner" role="note">
          上班時段（週一至週六 08:00–17:00）專線：<strong><a href="tel:04-23814978">04-23814978</a></strong>｜非上班時段請撥 <strong><a href="tel:1999">1999</a></strong>（具名舉報制，不受理匿名）。
        </div>
        <div class="hz-gov-section">
          <h3>精準捕捉標準作業程序（SOP）</h3>
          <ol class="hz-gov-list">${(G.dogReport.sopSteps || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        </div>
        <div class="hz-gov-section">
          <h3>防詐辨識：管制人員制服與 8 輛公務車車號</h3>
          <p style="margin:0 0 12px;font-size:14px;color:#2f3b2e;"><strong>制服特徵：</strong>藍色上衣，兩袖繡有管制人員臂章，執行勤務須佩帶識別證；公務車為白底小型貨車，側面印有黑色「台中市動物保護防疫處」字樣。</p>
          <div class="hz-plate-grid">
            ${(G.dogReport.vehicles || []).map((v) => `<div class="hz-plate-card"><span class="hz-plate-num">${esc(v.plate)}</span><div>${esc(v.desc)}</div></div>`).join("")}
          </div>
        </div>
        <div class="hz-gov-section">
          <h3>臺中市誘捕籠免費借用管理辦法重點</h3>
          <ul class="hz-gov-list">${(G.dogReport.trapRules || []).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </div>
        <div class="hz-gov-section">
          <h3>相關流程圖與官方文件下載</h3>
          ${fileLinks(G.dogReport.files)}
        </div>
      `;
    } else if (type === "parks") {
      govBreadcrumb.innerHTML = `首頁 › 園區與服務 › <strong>雙園區參觀與預約導覽</strong>`;
      govOverlayBody.innerHTML = `
        <h2 class="hz-sites-title" id="hzGovOverlayTitle">雙園區介紹、交通與預約導覽</h2>
        <div class="hz-alert-banner" role="note">
          兩園區開放參觀時間相同：<strong>每週一、二、四、六 13:30–16:00（最後入園 15:30）</strong>，週三、五、日休園消毒。犬貓認養：週一至週六 13:30–16:00；領回與拾獲：每日 10:00–12:00、13:30–16:00。
        </div>
        <div class="hz-park-grid">
          ${(G.parks || []).map((p) => `
            <article class="hz-park-card ${p.accent === "yellow" ? "is-yellow" : ""}">
              <h3>${esc(p.name)}</h3>
              <div><strong>啟用與面積：</strong>${esc(p.built)}</div>
              <div><strong>地址：</strong>${esc(p.addr)}（<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.addr)}" target="_blank" rel="noopener noreferrer" style="color:#0e635a;text-decoration:underline;font-weight:800;">地圖導航 ↗</a>）</div>
              <div><strong>電話：</strong><a href="tel:${esc(p.phone)}" style="color:#0e635a;text-decoration:underline;font-weight:800;">${esc(p.phone)}</a>｜傳真：${esc(p.fax)}</div>
              <div><strong>分區設施：</strong>${esc(p.zones)}</div>
              <div><strong>自行開車：</strong><ul class="hz-gov-list" style="margin-top:4px;">${p.drive.map((d) => `<li>${esc(d)}</li>`).join("")}</ul></div>
              <div><strong>大眾運輸：</strong>${esc(p.bus)}</div>
            </article>`).join("")}
        </div>
        <div class="hz-gov-section">
          <h3>團體導覽解說預約流程</h3>
          <ul class="hz-gov-list">
            <li>導覽對象分齡解說：12 歲（含）以下、13–18 歲、19 歲（含）以上。</li>
            <li>申請時段：每週三、五上／下午各 1 場（約 30–45 分鐘），每場 5–20 人為原則。</li>
            <li>請於 <strong>兩週前</strong> 先電洽園區確認時間，再填妥下方申請表傳真或掛號郵寄，經本處回電確認即完成預約。</li>
          </ul>
          <div style="margin-top:12px;">${fileLinks(G.tourFiles)}</div>
        </div>
      `;
    } else if (type === "remains") {
      govBreadcrumb.innerHTML = `首頁 › 園區與服務 › <strong>寵物遺體火化與植存</strong>`;
      govOverlayBody.innerHTML = `
        <h2 class="hz-sites-title" id="hzGovOverlayTitle">寵物遺體處理業務（火化與植存）</h2>
        <div class="hz-park-grid">
          <div class="hz-park-card">
            <h3>家中犬貓火化預約專線</h3>
            <p style="margin:0;">週一至週五上班時間（例假日除外）：<br />南屯園區：<a href="tel:04-23814978"><strong>04-23814978</strong></a><br />后里園區：<a href="tel:04-25588024"><strong>04-25588024</strong></a></p>
          </div>
          <div class="hz-park-card is-yellow">
            <h3>遺體領回／神岡寵物植存紀念園區</h3>
            <p style="margin:0;">查詢專線（后里園區）：<a href="tel:04-25588024"><strong>04-25588024</strong></a><br />街道犬貓遺體請撥 <strong><a href="tel:1999">1999</a></strong> 或洽環保局清潔隊各區隊協助。</p>
          </div>
        </div>
        <div class="hz-gov-section">
          <h3>官方 SOP、申請書與委託書下載（共 11 份）</h3>
          ${fileLinks(G.remains.files)}
        </div>
      `;
    } else if (type === "welfare") {
      govBreadcrumb.innerHTML = `首頁 › 園區與服務 › <strong>管理策略及動物福利指標</strong>`;
      govOverlayBody.innerHTML = `
        <h2 class="hz-sites-title" id="hzGovOverlayTitle">臺中市動物之家管理策略及動物福利指標</h2>
        <div class="hz-alert-banner" role="note">
          法源依據：《動物保護法》第 14 條第 3 項及《公立動物收容處所管理規則》第 18 條規定公開。
        </div>
        <div class="hz-gov-section">
          <h3>公開資訊下載（4 份官方 PDF）</h3>
          ${fileLinks(G.welfare.files)}
        </div>
      `;
    }

    govOverlay.classList.add("is-open");
    govOverlay.setAttribute("aria-hidden", "false");
    govBackBtn.focus();
  }

  function closeGovOverlay() {
    govOverlay.classList.remove("is-open");
    govOverlay.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  govBackBtn.addEventListener("click", closeGovOverlay);
  document.querySelectorAll("[data-hz-overlay]").forEach((btn) => {
    btn.addEventListener("click", () => openGovOverlay(btn.dataset.hzOverlay));
  });

  // Navigation action dispatcher
  function runAction(action, keyOrTarget) {
    closeMobileMenu();
    if (action === "scroll") {
      if (keyOrTarget === "#top" || keyOrTarget === "#news-section") goToPanel(1);
      else if (keyOrTarget === "#lost-section") {
        if (lostStatusSel) lostStatusSel.value = "all";
        goToPanel(2, { mode: "lost", resetPage: true });
      } else {
        goToPanel(2, { mode: "adopt" });
      }
    } else if (action === "sites") {
      openSitesModal();
    } else if (action === "lost-filter") {
      if (lostStatusSel) lostStatusSel.value = keyOrTarget || "all";
      goToPanel(2, { mode: "lost", resetPage: true });
    } else if (action === "lost-reg") {
      goToPanel(2, { mode: "lost" });
      openLostFormOverlay();
    } else if (action === "found-reg") {
      goToPanel(2, { mode: "lost" });
      openFoundOverlay();
    } else if (action === "parks") {
      openGovOverlay("parks");
    } else if (action === "remains") {
      openGovOverlay("remains");
    } else if (action === "welfare") {
      openGovOverlay("welfare");
    } else if (action === "link" && keyOrTarget) {
      window.location.href = keyOrTarget.includes("?") ? `${keyOrTarget}&from=hz` : `${keyOrTarget}?from=hz`;
    } else if (action === "modal" && D.modals[keyOrTarget]) {
      openInfoModal(D.modals[keyOrTarget], keyOrTarget);
    }
  }

  function renderNav() {
    desktopNav.innerHTML = "";
    mobileAccordionList.innerHTML = "";
    D.navItems.forEach((item, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "nav-item";
      const hasChildren = Array.isArray(item.children) && item.children.length > 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.navId = item.id;
      btn.className = `nav-link ${idx === 0 ? "is-active" : ""}`;
      btn.innerHTML = hasChildren
        ? `<span>${esc(item.label)}</span><span style="font-size:11px;opacity:.75" aria-hidden="true">▾</span>`
        : `<span>${esc(item.label)}</span>`;

      if (!hasChildren) {
        btn.addEventListener("click", () => runAction(item.action, item.target || item.key));
      } else {
        const firstChild = item.children[0];
        btn.addEventListener("click", () => {
          wrap.classList.add("is-dismissed");
          btn.blur();
          runAction(firstChild.action, firstChild.target || firstChild.key);
        });
      }
      wrap.addEventListener("mouseleave", () => wrap.classList.remove("is-dismissed"));
      wrap.appendChild(btn);

      if (hasChildren) {
        const drop = document.createElement("div");
        drop.className = "nav-dropdown";
        drop.setAttribute("role", "menu");
        item.children.forEach((sub) => {
          const sBtn = document.createElement("button");
          sBtn.type = "button";
          sBtn.className = "nav-drop-btn";
          sBtn.innerHTML = `<span>${esc(sub.label)}</span><span aria-hidden="true">›</span>`;
          sBtn.addEventListener("click", () => {
            wrap.classList.add("is-dismissed");
            sBtn.blur();
            runAction(sub.action, sub.target || sub.key);
          });
          drop.appendChild(sBtn);
        });
        wrap.appendChild(drop);
      }
      desktopNav.appendChild(wrap);

      const acc = document.createElement("div");
      acc.className = "acc-item";
      const trig = document.createElement("button");
      trig.type = "button";
      trig.className = "acc-trigger";
      trig.innerHTML = hasChildren
        ? `<span>${esc(item.label)}</span><span class="acc-chevron">⌄</span>`
        : `<span>${esc(item.label)}</span>`;
      if (hasChildren) {
        const panel = document.createElement("div");
        panel.className = "acc-panel";
        item.children.forEach((sub) => {
          const sb = document.createElement("button");
          sb.type = "button";
          sb.className = "acc-sub-btn";
          sb.textContent = sub.label;
          sb.addEventListener("click", () => runAction(sub.action, sub.target || sub.key));
          panel.appendChild(sb);
        });
        trig.addEventListener("click", () => acc.classList.toggle("is-expanded"));
        acc.appendChild(trig);
        acc.appendChild(panel);
      } else {
        trig.addEventListener("click", () => runAction(item.action, item.target || item.key));
        acc.appendChild(trig);
      }
      mobileAccordionList.appendChild(acc);
    });
  }

  function closeMobileMenu() {
    hamburgerBtn.classList.remove("is-open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    mobileAccordion.classList.remove("is-open");
    mobileAccordion.setAttribute("aria-hidden", "true");
  }

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = mobileAccordion.classList.toggle("is-open");
    hamburgerBtn.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    mobileAccordion.setAttribute("aria-hidden", String(!isOpen));
  });

  // Hero carousel (fixed height + auto-advance every 5s + pause on hover/focus/toggle)
  function renderHero(idx, animate = false) {
    const slides = D.heroSlides || [];
    if (!slides.length) return;
    heroIdx = (idx + slides.length) % slides.length;
    const s = slides[heroIdx];
    const apply = () => {
      heroTitle.textContent = s.title;
      heroCtaBtn.textContent = heroIdx === 0 ? "查看待領養犬貓 →" : s.ctaDesktop;
      heroTitle.classList.remove("is-switching");
      heroCtaBtn.classList.remove("is-switching");
    };
    if (animate) {
      heroTitle.classList.add("is-switching");
      heroCtaBtn.classList.add("is-switching");
      setTimeout(apply, 180);
    } else {
      apply();
    }
    heroDots.innerHTML = "";
    slides.forEach((sl, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `hero-dot ${i === heroIdx ? "is-active" : ""}`;
      dot.setAttribute("aria-label", sl.title);
      dot.addEventListener("click", () => {
        renderHero(i, true);
        restartHeroAuto();
      });
      heroDots.appendChild(dot);
    });
  }

  function stopHeroAuto() {
    clearInterval(heroTimer);
    heroTimer = null;
  }

  function restartHeroAuto() {
    stopHeroAuto();
    if (!autoPlayEnabled) return;
    heroTimer = setInterval(() => {
      if (heroHovered || currentPanel !== 1 || document.hidden) return;
      if (
        modalBackdrop.classList.contains("is-open") ||
        sitemapPageOverlay.classList.contains("is-open") ||
        sitesOverlay.classList.contains("is-open") ||
        lostFormOverlay.classList.contains("is-open") ||
        foundOverlay.classList.contains("is-open") ||
        govOverlay.classList.contains("is-open")
      ) return;
      renderHero(heroIdx + 1, true);
    }, 5000);
  }

  function syncAutoBtn() {
    if (!autoPlayToggleBtn) return;
    autoPlayToggleBtn.setAttribute("aria-pressed", String(!autoPlayEnabled));
    autoPlayToggleBtn.textContent = autoPlayEnabled ? "⏸ 輪播" : "▶ 輪播";
    if (heroSection) heroSection.classList.toggle("is-anim-paused", !autoPlayEnabled);
  }

  if (autoPlayToggleBtn) {
    autoPlayToggleBtn.addEventListener("click", () => {
      autoPlayEnabled = !autoPlayEnabled;
      syncAutoBtn();
      restartHeroAuto();
    });
  }

  if (heroSection) {
    heroSection.addEventListener("mouseenter", () => { heroHovered = true; });
    heroSection.addEventListener("mouseleave", () => {
      heroHovered = false;
      targetPx = 0;
      targetPy = 0;
      kickParallax();
    });
    heroSection.addEventListener("focusin", () => { heroHovered = true; });
    heroSection.addEventListener("focusout", () => { heroHovered = false; });

    // Version C: Silky GPU-composited cursor parallax with rAF lerp easing
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let curPx = 0, curPy = 0, targetPx = 0, targetPy = 0, rafId = 0;

    function tickParallax() {
      if (!autoPlayEnabled || reduceMotion) {
        curPx = 0; curPy = 0;
        heroSection.style.setProperty("--px", "0");
        heroSection.style.setProperty("--py", "0");
        rafId = 0;
        return;
      }
      curPx += (targetPx - curPx) * 0.085;
      curPy += (targetPy - curPy) * 0.085;
      heroSection.style.setProperty("--px", curPx.toFixed(4));
      heroSection.style.setProperty("--py", curPy.toFixed(4));
      if (Math.abs(targetPx - curPx) > 0.002 || Math.abs(targetPy - curPy) > 0.002) {
        rafId = requestAnimationFrame(tickParallax);
      } else {
        rafId = 0;
      }
    }

    function kickParallax() {
      if (!rafId && canHover && !reduceMotion && autoPlayEnabled) {
        rafId = requestAnimationFrame(tickParallax);
      }
    }

    if (canHover && !reduceMotion) {
      heroSection.addEventListener("mousemove", (e) => {
        if (!autoPlayEnabled || document.body.classList.contains("mode-mobile")) return;
        const rect = heroSection.getBoundingClientRect();
        targetPx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
        targetPy = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
        kickParallax();
      });
    }

    // Playful CTA hover response (heart ribbons brighten & pull inward, paws hop!)
    const setCtaHover = (on) => heroSection.classList.toggle("is-cta-hover", Boolean(on && autoPlayEnabled));
    heroCtaBtn.addEventListener("mouseenter", () => setCtaHover(true));
    heroCtaBtn.addEventListener("mouseleave", () => setCtaHover(false));
    heroCtaBtn.addEventListener("focus", () => setCtaHover(true));
    heroCtaBtn.addEventListener("blur", () => setCtaHover(false));
  }

  heroPrevBtn.addEventListener("click", () => { renderHero(heroIdx - 1, true); restartHeroAuto(); });
  heroNextBtn.addEventListener("click", () => { renderHero(heroIdx + 1, true); restartHeroAuto(); });
  heroCtaBtn.addEventListener("click", () => {
    const s = D.heroSlides[heroIdx];
    if (s.action === "scroll") goToPanel(2, { mode: "adopt" });
    else runAction(s.action, s.target);
  });

  // News carousel (3 circular cards with arrows across all 5 news)
  function renderNews() {
    const items = D.news || [];
    if (!items.length) return;
    newsOffset = ((newsOffset % items.length) + items.length) % items.length;
    const visible = [0, 1, 2].map((step) => items[(newsOffset + step) % items.length]);
    newsGrid.innerHTML = "";
    visible.forEach((n) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "news-card";
      card.innerHTML = `
        <span class="news-thumb"><img src="${esc(n.img)}" alt="${esc(n.title)}" /></span>
        <div class="news-body">
          <div class="news-meta">
            <span class="news-tag is-${esc(n.tagStyle)}">${esc(n.tag)}</span>
            <span class="news-date">${esc(n.date)}</span>
          </div>
          <h3 class="news-title">${esc(n.title)}</h3>
          <p class="news-summary">${esc(n.summary)}</p>
        </div>
        <span class="news-chevron" aria-hidden="true">›</span>
      `;
      card.addEventListener("click", () =>
        showModal(`
          <img class="modal-hero-img" src="${esc(n.img)}" alt="${esc(n.title)}" />
          <span class="modal-badge is-${esc(n.tagStyle)}">${esc(n.tag)} · ${esc(n.date)}</span>
          <h3 class="modal-title" id="modalTitle">${esc(n.title)}</h3>
          <div style="margin-bottom:18px;font-size:14px;line-height:1.7">${n.body.map((p) => `<p style="margin:0 0 8px">${esc(p)}</p>`).join("")}</div>
          <a class="modal-cta" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">前往官網 ↗</a>
        `)
      );
      newsGrid.appendChild(card);
    });
    newsDots.innerHTML = "";
    items.forEach((item, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `hz-news-dot ${i === newsOffset ? "is-active" : ""}`;
      dot.setAttribute("aria-label", `切換至第 ${i + 1} 則消息：${item.title}`);
      dot.addEventListener("click", () => {
        newsOffset = i;
        renderNews();
      });
      newsDots.appendChild(dot);
    });
  }
  newsPrevBtn.addEventListener("click", () => { newsOffset -= 1; renderNews(); });
  newsNextBtn.addEventListener("click", () => { newsOffset += 1; renderNews(); });

  // ==================== Mode Switching (認養專區 / 走失與拾獲) ====================
  function setCatalogMode(mode, opts = {}) {
    currentMode = mode === "lost" ? "lost" : "adopt";
    catalogHeading.textContent = currentMode === "lost" ? "走失與拾獲" : "認養專區";
    adoptView.hidden = currentMode !== "adopt";
    lostView.hidden = currentMode !== "lost";
    if (opts.resetPage) {
      adoptPage = 1;
      lostPage = 1;
    }
    if (currentMode === "lost") {
      renderLost();
    } else {
      renderAdopt();
    }
    if (opts.scrollTop) panel2.scrollTo({ top: 0, behavior: "smooth" });
    updateNavHighlight();
    if (!opts.skipHash && currentPanel === 2) syncUrlHash();
  }

  // ==================== Adopt View ====================
  speciesTabBtns.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentSpecies = tab.dataset.petTab;
      speciesTabBtns.forEach((t) => {
        const act = t === tab;
        t.classList.toggle("is-active", act);
        t.setAttribute("aria-selected", String(act));
      });
      adoptPage = 1;
      renderAdopt();
    });
  });

  sourceSelect.addEventListener("change", () => {
    currentSource = sourceSelect.value;
    adoptPage = 1;
    renderAdopt();
  });

  favOnlyCheck.addEventListener("change", () => {
    favOnly = favOnlyCheck.checked;
    adoptPage = 1;
    renderAdopt();
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim();
    searchClear.hidden = !searchQuery;
    adoptPage = 1;
    renderAdopt();
  });

  searchClear.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    adoptPage = 1;
    searchInput.focus();
    renderAdopt();
  });

  // Populate partner store districts for the sites overlay
  function populateSiteDistricts() {
    const uniq = [...new Set((P.partnerStores || []).map((s) => s.district))];
    uniq.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d;
      opt.textContent = d;
      siteDistrictSel.appendChild(opt);
    });
  }

  function renderPartnerSites() {
    const dist = siteDistrictSel.value;
    const q = siteKeywordInput.value.trim().toLowerCase();
    let list = P.partnerStores || [];
    if (dist !== "all") list = list.filter((s) => s.district === dist);
    if (q) list = list.filter((s) => [s.name, s.addr, s.district, s.phone].join(" ").toLowerCase().includes(q));
    sitesCount.textContent = `共 ${list.length} 家合作據點`;
    if (!list.length) {
      sitesGrid.innerHTML = `<div class="pet-empty-card" style="grid-column:1/-1;"><h3>找不到符合條件的合作據點</h3></div>`;
      return;
    }
    sitesGrid.innerHTML = list
      .map(
        (s) => `
        <article class="hz-site-card">
          <h3>${esc(s.name)}</h3>
          <span>${esc(s.addr)}</span>
          <a href="tel:${esc(s.phone)}">${esc(s.phone)}</a>
          <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.addr)}" target="_blank" rel="noopener noreferrer">地圖導航</a>
        </article>`
      )
      .join("");
  }

  function openSitesModal() {
    lastFocusedEl = document.activeElement;
    closeModal();
    closeMobileMenu();
    renderPartnerSites();
    sitesOverlay.classList.add("is-open");
    sitesOverlay.setAttribute("aria-hidden", "false");
    sitesBackBtn.focus();
  }

  function closeSitesModal() {
    sitesOverlay.classList.remove("is-open");
    sitesOverlay.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  sitesBackBtn.addEventListener("click", closeSitesModal);
  siteDistrictSel.addEventListener("change", renderPartnerSites);
  siteKeywordInput.addEventListener("input", renderPartnerSites);
  browseSitesBtn.addEventListener("click", openSitesModal);

  function renderCheckPill(label, checked) {
    return `
      <span class="hz-check-pill ${checked ? "is-checked" : ""}" role="img" aria-label="${esc(label)}${checked ? "已完成" : "待安排"}">
        <span class="hz-check-box" aria-hidden="true">${checked ? "✓" : ""}</span>
        <span>${esc(label)}：${checked ? "已完成" : "待安排"}</span>
      </span>
    `;
  }

  function updateAdvBtn(btn, labelEl, vals) {
    const activeCount = vals.filter((v) => v && v !== "all").length;
    labelEl.textContent = activeCount > 0 ? `篩選條件 (${activeCount})` : "篩選條件";
    btn.classList.toggle("has-active", activeCount > 0);
  }

  function matchAdvFilters(pet, chipVal, reasonVal, sexVal, limbVal) {
    const hasChip = Boolean(pet.chipNumber && pet.chipNumber !== "無");
    if (chipVal === "yes" && !hasChip) return false;
    if (chipVal === "no" && hasChip) return false;
    if (reasonVal !== "all" && pet.intakeReason !== reasonVal) return false;
    if (sexVal !== "all" && pet.sex !== sexVal) return false;
    if (limbVal === "yes" && !pet.limbImpaired) return false;
    if (limbVal === "no" && pet.limbImpaired) return false;
    return true;
  }

  adoptFilterBtn.addEventListener("click", () => {
    const nextOpen = adoptAdvPanel.hidden;
    adoptAdvPanel.hidden = !nextOpen;
    adoptFilterBtn.setAttribute("aria-expanded", String(nextOpen));
  });
  [adoptChipSel, adoptReasonSel, adoptSexSel, adoptLimbSel].forEach((sel) => {
    sel.addEventListener("change", () => {
      adoptPage = 1;
      renderAdopt();
    });
  });
  adoptClearAdv.addEventListener("click", () => {
    adoptChipSel.value = "all";
    adoptReasonSel.value = "all";
    adoptSexSel.value = "all";
    adoptLimbSel.value = "all";
    adoptPage = 1;
    renderAdopt();
  });

  lostFilterBtn.addEventListener("click", () => {
    const nextOpen = lostAdvPanel.hidden;
    lostAdvPanel.hidden = !nextOpen;
    lostFilterBtn.setAttribute("aria-expanded", String(nextOpen));
  });
  [lostChipSel, lostReasonSel, lostSexSel, lostLimbSel].forEach((sel) => {
    sel.addEventListener("change", () => {
      lostPage = 1;
      renderLost();
    });
  });
  lostClearAdv.addEventListener("click", () => {
    lostChipSel.value = "all";
    lostReasonSel.value = "all";
    lostSexSel.value = "all";
    lostLimbSel.value = "all";
    lostPage = 1;
    renderLost();
  });

  const fmtChip = (val) => (P.maskChip ? P.maskChip(val) : val || "無");

  function openAdoptModal(pet) {
    const isCare = pet.status !== "開放認養";
    const hasSpecial = pet.specialCondition && pet.specialCondition !== "無";
    const chipDisplay = fmtChip(pet.chipNumber);
    showModal(`
      <div class="hz-modal-head">
        <img class="hz-modal-photo" src="${esc(pet.img)}" alt="${esc(pet.name)}" />
        <div class="hz-modal-head-info">
          <span class="modal-badge ${isCare ? "is-orange" : "is-green"}">${esc(pet.source)} · ${esc(pet.status)}</span>
          <h3 class="modal-title" id="modalTitle">${esc(pet.name)}</h3>
          <p class="hz-modal-sub">${esc(pet.code)}｜${esc(pet.breed)}｜${esc(pet.age)}・${esc(pet.sex)}</p>
          <div class="hz-check-group">
            ${renderCheckPill("驅蟲", Boolean(pet.dewormed))}
            ${renderCheckPill("絕育", Boolean(pet.neutered))}
          </div>
        </div>
      </div>
      <div class="hz-detail-grid">
        <div class="hz-detail-row"><span class="hz-detail-label">編號</span><span class="hz-detail-val">${esc(pet.code)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">所在園區／據點</span><span class="hz-detail-val">${esc(pet.park)}（${esc(pet.source)}）</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">收容原因</span><span class="hz-detail-val">${esc(pet.intakeReason || "民眾拾獲")}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">晶片號碼</span><span class="hz-detail-val">${esc(chipDisplay)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">年齡</span><span class="hz-detail-val">${esc(pet.age)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">性別</span><span class="hz-detail-val">${esc(pet.sex)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">品種</span><span class="hz-detail-val">${esc(pet.breed)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">體型</span><span class="hz-detail-val">${esc(pet.size)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">毛色</span><span class="hz-detail-val">${esc(pet.color)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">性情</span><span class="hz-detail-val">${esc(pet.temperament)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">預防注射</span><span class="hz-detail-val">${esc(pet.vaccinated)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">救援地點</span><span class="hz-detail-val">${esc(pet.rescueLocation)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">肢體狀況</span><span class="hz-detail-val ${pet.limbImpaired ? "is-alert" : ""}">${pet.limbImpaired ? "肢體有殘缺／需特別照護" : "無殘缺"}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">特殊狀況（如貓愛滋等）</span><span class="hz-detail-val ${hasSpecial ? "is-alert" : ""}">${esc(pet.specialCondition)}</span></div>
        <div class="hz-detail-row is-full">
          <span class="hz-detail-label">備註</span>
          <span class="hz-detail-val">${esc(pet.note)}</span>
        </div>
      </div>
      <a class="modal-cta" href="https://www.animal.taichung.gov.tw/1521490/Lpsimplelist" target="_blank" rel="noopener noreferrer">前往官網查詢認養 ↗</a>
    `);
  }

  function renderPager(el, page, totalItems, onPage) {
    el.innerHTML = "";
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    if (totalItems === 0 || totalPages <= 1) {
      if (totalItems > 0) el.innerHTML = `<span class="hz-page-info">第 1 / 1 頁（共 ${totalItems} 筆）</span>`;
      return;
    }
    const mk = (label, target, disabled, active) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `hz-page-btn ${active ? "is-active" : ""}`;
      b.textContent = label;
      b.disabled = disabled;
      b.addEventListener("click", () => {
        onPage(target);
        panel2.scrollTo({ top: 0, behavior: "smooth" });
      });
      return b;
    };
    el.appendChild(mk("‹ 上一頁", page - 1, page <= 1, false));
    for (let p = 1; p <= totalPages; p += 1) {
      el.appendChild(mk(String(p), p, false, p === page));
    }
    el.appendChild(mk("下一頁 ›", page + 1, page >= totalPages, false));
    const info = document.createElement("span");
    info.className = "hz-page-info";
    info.textContent = `第 ${page} / ${totalPages} 頁（共 ${totalItems} 筆）`;
    el.appendChild(info);
  }

  function renderAdopt() {
    const chipVal = adoptChipSel.value;
    const reasonVal = adoptReasonSel.value;
    const sexVal = adoptSexSel.value;
    const limbVal = adoptLimbSel.value;
    updateAdvBtn(adoptFilterBtn, adoptFilterLabel, [chipVal, reasonVal, sexVal, limbVal]);

    let items = P.adopt[currentSpecies] || [];
    if (currentSource !== "all") items = items.filter((p) => p.source === currentSource);
    if (favOnly) items = items.filter((p) => favSet.has(p.id));
    items = items.filter((p) => matchAdvFilters(p, chipVal, reasonVal, sexVal, limbVal));
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter((p) =>
        [
          p.name, p.code, p.park, p.source, p.age, p.sex, p.breed, p.size, p.color,
          p.temperament, p.vaccinated, p.rescueLocation, p.specialCondition, p.note,
          p.intakeReason, fmtChip(p.chipNumber), p.limbImpaired ? "肢體殘缺" : ""
        ]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }

    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    if (adoptPage > totalPages) adoptPage = totalPages;
    resultCount.textContent = `共 ${items.length} 筆`;
    const slice = items.slice((adoptPage - 1) * PAGE_SIZE, adoptPage * PAGE_SIZE);

    catalogGrid.innerHTML = "";
    if (!slice.length) {
      catalogGrid.className = "hz-catalog-grid is-empty-state";
      const emptyMsg = favOnly
        ? "目前還沒有收藏的動物，點擊卡片右上角愛心即可加入收藏！"
        : currentSpecies === "other"
        ? "目前暫無開放認養之其他動物。"
        : "找不到符合目前篩選條件的動物資料，請調整來源或關鍵字再試試。";
      catalogGrid.innerHTML = `<div class="pet-empty-card"><h3>${esc(emptyMsg)}</h3></div>`;
      renderPager(paginationEl, 1, 0, () => {});
      return;
    }

    catalogGrid.className = "hz-catalog-grid";
    slice.forEach((pet) => {
      const isFav = favSet.has(pet.id);
      const isCare = pet.status !== "開放認養";
      const hasFiv = pet.specialCondition && pet.specialCondition.includes("貓愛滋");
      const srcClass = pet.source === "民眾送養" ? "is-citizen" : pet.source === "認養站" ? "is-station" : "";

      const card = document.createElement("article");
      card.className = `hz-item-card border-${esc(pet.border)}`;
      card.innerHTML = `
        <div class="hz-item-thumb">
          <img src="${esc(pet.img)}" alt="${esc(pet.name)}（${esc(pet.breed)}）" />
          <span class="hz-card-source ${srcClass}">${esc(pet.source)}</span>
          <button type="button" class="hz-fav-btn ${isFav ? "is-fav" : ""}" aria-pressed="${String(isFav)}" aria-label="${isFav ? "取消收藏" : "收藏"}${esc(pet.name)}">${isFav ? "♥" : "♡"}</button>
        </div>
        <div class="hz-item-body">
          <div class="hz-item-top">
            <strong class="hz-item-name">${esc(pet.name)}</strong>
            <span class="hz-item-status-tag ${isCare ? "is-care" : ""}">${esc(pet.status)}</span>
          </div>
          <span class="hz-item-sub">${esc(pet.sex)} · ${esc(pet.age)} · ${esc(pet.size)} · ${esc(pet.intakeReason || "民眾拾獲")}</span>
          <span class="hz-item-sub">${esc(pet.temperament)}</span>
          ${hasFiv ? `<span class="hz-special-flag">特殊狀況：貓愛滋（FIV+）</span>` : ""}
          ${pet.limbImpaired ? `<span class="hz-limb-flag">肢體有殘缺／需照護</span>` : ""}
          <button type="button" class="hz-card-action-btn">認識我</button>
        </div>
      `;

      const favBtn = card.querySelector(".hz-fav-btn");
      favBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (favSet.has(pet.id)) favSet.delete(pet.id);
        else favSet.add(pet.id);
        saveFavs();
        renderAdopt();
      });

      card.querySelector(".hz-card-action-btn").addEventListener("click", () => openAdoptModal(pet));
      card.querySelector(".hz-item-thumb img").addEventListener("click", () => openAdoptModal(pet));
      catalogGrid.appendChild(card);
    });

    renderPager(paginationEl, adoptPage, items.length, (p) => {
      adoptPage = p;
      renderAdopt();
    });
  }

  // ==================== Lost & Found View ====================
  if (lostStatusSel) lostStatusSel.addEventListener("change", () => { lostPage = 1; renderLost(); });
  lostSpeciesSel.addEventListener("change", () => { lostPage = 1; renderLost(); });
  lostDistrictSel.addEventListener("change", () => { lostPage = 1; renderLost(); });
  lostKeywordInput.addEventListener("input", () => { lostPage = 1; renderLost(); });

  function openLostModal(pet) {
    const isFound = pet.status.includes("拾獲");
    const chipDisplay = fmtChip(pet.chipNumber);
    showModal(`
      <div class="hz-modal-head">
        <img class="hz-modal-photo" src="${esc(pet.img)}" alt="${esc(pet.name)}" />
        <div class="hz-modal-head-info">
          <span class="modal-badge ${isFound ? "is-green" : "is-orange"}">${esc(pet.species)} · ${esc(pet.status)}</span>
          <h3 class="modal-title" id="modalTitle">${esc(pet.name)}</h3>
          <p class="hz-modal-sub">${esc(pet.code)}｜${esc(pet.district || pet.area)}｜${esc(pet.date)}</p>
        </div>
      </div>
      <div class="hz-detail-grid">
        <div class="hz-detail-row"><span class="hz-detail-label">收容／通報原因</span><span class="hz-detail-val">${esc(pet.intakeReason || "民眾拾獲")}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">晶片號碼</span><span class="hz-detail-val">${esc(chipDisplay)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">性別</span><span class="hz-detail-val">${esc(pet.sex || "未標示")}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">肢體狀況</span><span class="hz-detail-val ${pet.limbImpaired ? "is-alert" : ""}">${pet.limbImpaired ? "肢體有殘缺／需特別照護" : "無殘缺"}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">地點／區域</span><span class="hz-detail-val">${esc(pet.area)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">登記日期</span><span class="hz-detail-val">${esc(pet.date)}</span></div>
        <div class="hz-detail-row is-full"><span class="hz-detail-label">外觀特徵</span><span class="hz-detail-val">${esc(pet.feature)}</span></div>
        <div class="hz-detail-row is-full"><span class="hz-detail-label">說明</span><span class="hz-detail-val">${esc(pet.desc)}</span></div>
      </div>
      <div class="hz-sighting-box">
        <h4>回報目擊線索（原型示意）</h4>
        <form id="hzSightingForm" style="display:flex;flex-direction:column;gap:8px;">
          <input type="text" class="hz-input" id="sgPlace" placeholder="發現地點／時間（例如：文心森林公園南側 14:30）" required />
          <input type="tel" class="hz-input" id="sgPhone" placeholder="您的聯絡電話（選填）" />
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <button type="submit" class="hz-primary-btn">送出線索回報</button>
            <a class="hz-secondary-btn" href="tel:${esc(pet.phone || "04-23850949")}">致電 ${esc(pet.phone || "04-23850949")}</a>
          </div>
          <p id="sgFeedback" class="hz-form-feedback" aria-live="polite" style="margin:0;min-height:0;"></p>
        </form>
      </div>
    `);
    const sgForm = document.getElementById("hzSightingForm");
    if (sgForm) {
      sgForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const place = document.getElementById("sgPlace").value.trim();
        const fb = document.getElementById("sgFeedback");
        if (!place) {
          fb.textContent = "請先填寫發現地點或時間。";
          fb.classList.add("is-error");
          return;
        }
        fb.classList.remove("is-error");
        fb.textContent = `已記錄您於「${place}」的目擊線索（原型示意，未實際對外發送）。`;
        sgForm.reset();
      });
    }
  }

  function renderLost() {
    const st = lostStatusSel ? lostStatusSel.value : "all";
    const sp = lostSpeciesSel.value;
    const dist = lostDistrictSel.value;
    const q = lostKeywordInput.value.trim().toLowerCase();
    const chipVal = lostChipSel.value;
    const reasonVal = lostReasonSel.value;
    const sexVal = lostSexSel.value;
    const limbVal = lostLimbSel.value;
    updateAdvBtn(lostFilterBtn, lostFilterLabel, [chipVal, reasonVal, sexVal, limbVal]);

    let items = P.lost || [];
    if (st !== "all") items = items.filter((p) => p.status === st);
    if (sp !== "all") items = items.filter((p) => p.species === sp);
    if (dist !== "all") items = items.filter((p) => (p.district || p.area || "").includes(dist));
    items = items.filter((p) => matchAdvFilters(p, chipVal, reasonVal, sexVal, limbVal));
    if (q) {
      items = items.filter((p) =>
        [
          p.name, p.code, p.species, p.area, p.district, p.feature, p.status, p.desc,
          p.intakeReason, fmtChip(p.chipNumber), p.limbImpaired ? "肢體殘缺" : ""
        ].join(" ").toLowerCase().includes(q)
      );
    }

    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    if (lostPage > totalPages) lostPage = totalPages;
    lostResultCount.textContent = `共 ${items.length} 筆`;
    const slice = items.slice((lostPage - 1) * PAGE_SIZE, lostPage * PAGE_SIZE);

    lostGrid.innerHTML = "";
    if (!slice.length) {
      lostGrid.className = "hz-catalog-grid is-empty-state";
      lostGrid.innerHTML = `<div class="pet-empty-card"><h3>找不到符合條件的協尋或拾獲資料</h3><p>請放寬種類、行政區或特徵關鍵字再試一次。</p></div>`;
      renderPager(lostPaginationEl, 1, 0, () => {});
      return;
    }

    lostGrid.className = "hz-catalog-grid";
    slice.forEach((pet) => {
      const isFound = pet.status.includes("拾獲");
      const card = document.createElement("article");
      card.className = `hz-item-card border-${esc(pet.border)}`;
      card.innerHTML = `
        <div class="hz-item-thumb">
          <img src="${esc(pet.img)}" alt="${esc(pet.name)}（${esc(pet.species)}）" />
          <span class="hz-item-status ${isFound ? "" : "is-lost"}">${esc(pet.status)}</span>
        </div>
        <div class="hz-item-body">
          <strong class="hz-item-name">${esc(pet.name)}</strong>
          <span class="hz-item-sub">${esc(pet.species)} · ${esc(pet.sex || "未標示")} · ${esc(pet.district || (pet.area || "").split("・")[0])}</span>
          <span class="hz-item-sub">${esc(pet.date)} · ${esc(pet.intakeReason || "民眾拾獲")}</span>
          <span class="hz-item-sub">${esc(pet.feature)}</span>
          ${pet.limbImpaired ? `<span class="hz-limb-flag">肢體有殘缺／需照護</span>` : ""}
          <button type="button" class="hz-card-action-btn">查看與回報</button>
        </div>
      `;
      card.querySelector(".hz-card-action-btn").addEventListener("click", () => openLostModal(pet));
      card.querySelector(".hz-item-thumb img").addEventListener("click", () => openLostModal(pet));
      lostGrid.appendChild(card);
    });

    renderPager(lostPaginationEl, lostPage, items.length, (p) => {
      lostPage = p;
      renderLost();
    });
  }

  // ==================== Report Lost Form (我的毛孩走失了) ====================
  lfPhoto.addEventListener("change", () => {
    const file = lfPhoto.files && lfPhoto.files[0];
    if (!file) {
      uploadedPhotoDataUrl = "";
      lfPhotoWrap.hidden = true;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      uploadedPhotoDataUrl = String(reader.result || "");
      lfPhotoPreview.src = uploadedPhotoDataUrl;
      lfPhotoWrap.hidden = false;
    };
    reader.readAsDataURL(file);
  });

  lostReportForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const requiredIds = [
      ["lfName", "毛孩名字"],
      ["lfSpecies", "種類"],
      ["lfSex", "性別"],
      ["lfDate", "走失日期"],
      ["lfDistrict", "走失行政區"],
      ["lfFeature", "特徵"],
      ["lfPhone", "聯絡電話"]
    ];
    for (const [id, label] of requiredIds) {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        lfFeedback.textContent = `請填寫「${label}」（必填欄位）。`;
        lfFeedback.classList.add("is-error");
        el.focus();
        return;
      }
    }
    if (!uploadedPhotoDataUrl) {
      lfFeedback.textContent = "請上傳一張走失毛孩的「照片」（必填欄位）。";
      lfFeedback.classList.add("is-error");
      lfPhoto.focus();
      return;
    }

    const sp = document.getElementById("lfSpecies").value;
    const dist = document.getElementById("lfDistrict").value;
    const rawChip = document.getElementById("lfChip").value.trim();
    const newEntry = {
      id: `user-lost-${Date.now()}`,
      species: sp,
      sex: document.getElementById("lfSex").value,
      name: document.getElementById("lfName").value.trim(),
      area: `${dist}・民眾刊登`,
      district: dist,
      date: document.getElementById("lfDate").value,
      feature: document.getElementById("lfFeature").value.trim(),
      status: "協尋中",
      border: "orange",
      img: uploadedPhotoDataUrl,
      code: `USER-${String(Date.now()).slice(-4)}`,
      phone: document.getElementById("lfPhone").value.trim(),
      intakeReason: "民眾拾獲",
      chipNumber: rawChip || "無",
      hasChip: Boolean(rawChip && rawChip !== "無"),
      limbImpaired: Boolean(document.getElementById("lfLimbImpaired")?.checked),
      desc: "由民眾透過「我的毛孩走失了」表單新增之協尋案件（原型示意，重新整理後還原）。"
    };

    P.lost.unshift(newEntry);
    lfFeedback.classList.remove("is-error");
    lfFeedback.innerHTML = `已刊登「${esc(newEntry.name)}」協尋資料（原型示意）！<button type="button" class="hz-text-link" id="goToNewLostBtn">前往協尋公告查看 →</button>`;
    const jump = document.getElementById("goToNewLostBtn");
    if (jump) {
      jump.addEventListener("click", () => {
        closeLostFormOverlay();
        lostPage = 1;
        goToPanel(2, { mode: "lost" });
      });
    }
    lostReportForm.reset();
    uploadedPhotoDataUrl = "";
    lfPhotoWrap.hidden = true;
  });

  // ==================== Report Found Form (我拾獲了動物) ====================
  foundForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const requiredIds = [
      ["ffName", "拾獲人姓名"],
      ["ffPhone", "聯絡電話"],
      ["ffDate", "拾獲日期"],
      ["ffDistrict", "拾獲行政區"],
      ["ffPlace", "拾獲地點"],
      ["ffFeature", "動物種類與特徵"]
    ];
    for (const [id, label] of requiredIds) {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        ffFeedback.textContent = `請填寫「${label}」（必填欄位）。`;
        ffFeedback.classList.add("is-error");
        el.focus();
        return;
      }
    }
    ffFeedback.classList.remove("is-error");
    ffFeedback.textContent = "已產生預填單，請確認下方內容後列印帶至園區。";

    const name = document.getElementById("ffName").value.trim();
    const phone = document.getElementById("ffPhone").value.trim();
    const date = document.getElementById("ffDate").value;
    const dist = document.getElementById("ffDistrict").value;
    const place = document.getElementById("ffPlace").value.trim();
    const feature = document.getElementById("ffFeature").value.trim();

    printSlip.innerHTML = `
      <h4>拾獲動物送交預填單（現場正式表單以園區提供者為準）</h4>
      <div class="hz-detail-grid">
        <div class="hz-detail-row"><span class="hz-detail-label">拾獲人姓名</span><span class="hz-detail-val">${esc(name)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">聯絡電話</span><span class="hz-detail-val">${esc(phone)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">拾獲日期</span><span class="hz-detail-val">${esc(date)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">拾獲行政區</span><span class="hz-detail-val">${esc(dist)}</span></div>
        <div class="hz-detail-row is-full"><span class="hz-detail-label">拾獲地點</span><span class="hz-detail-val">${esc(place)}</span></div>
        <div class="hz-detail-row is-full"><span class="hz-detail-label">動物種類與特徵</span><span class="hz-detail-val">${esc(feature)}</span></div>
      </div>
      <p style="font-size:12.5px;color:#555e50;margin:0 0 12px;">※ 親送請攜帶本人身分證正本及影本；南屯園區 04-23850949｜后里園區 04-25588024。</p>
      <div class="hz-form-actions">
        <button type="button" class="hz-primary-btn" id="hzPrintSlipBtn">列印預填單</button>
        <button type="button" class="hz-secondary-btn" id="hzHideSlipBtn">返回修改</button>
      </div>
    `;
    printSlip.hidden = false;
    document.getElementById("hzPrintSlipBtn").addEventListener("click", () => window.print());
    document.getElementById("hzHideSlipBtn").addEventListener("click", () => {
      printSlip.hidden = true;
      foundForm.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    printSlip.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Modal helpers
  function showModal(html) {
    lastFocusedEl = document.activeElement;
    modalContent.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }
  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }
  function openInfoModal(m, key) {
    const cardsHtml = (m.cards || [])
      .map((c) => `<div class="modal-info-box is-${esc(c.accent || "green")}"><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p>${c.phone ? `<a class="modal-phone" href="tel:${esc(c.phone)}">📞 ${esc(c.phone)}</a>` : ""}</div>`)
      .join("");
    const bulletsHtml = (m.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("");
    const quickJumpHtml =
      key === "service-lost"
        ? `<button type="button" class="modal-cta" id="modalJumpLost" style="background:linear-gradient(180deg,#f7944a,#ed7626);color:#3b1e06;border:1.5px solid #c75a0e;">前往走失專區 →</button>`
        : key === "service-adopt" || key === "go-happy" || key === "adopt-together"
        ? `<button type="button" class="modal-cta" id="modalJumpAdopt">前往認養專區 →</button>`
        : "";
    showModal(`<span class="modal-badge is-${esc(m.badgeStyle)}">${esc(m.badge)}</span><h3 class="modal-title" id="modalTitle">${esc(m.title)}</h3><p class="modal-lead">${esc(m.lead)}</p>${cardsHtml ? `<div class="modal-cards">${cardsHtml}</div>` : ""}${bulletsHtml ? `<ul class="modal-bullets">${bulletsHtml}</ul>` : ""}<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">${quickJumpHtml}<a class="modal-cta" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">前往官網 ↗</a></div>`);
    const jl = document.getElementById("modalJumpLost");
    if (jl) jl.addEventListener("click", () => { closeModal(); goToPanel(2, { mode: "lost", subtab: "list" }); });
    const ja = document.getElementById("modalJumpAdopt");
    if (ja) ja.addEventListener("click", () => { closeModal(); goToPanel(2, { mode: "adopt" }); });
  }

  document.querySelectorAll("[data-modal]").forEach((btn) =>
    btn.addEventListener("click", () => runAction("modal", btn.dataset.modal))
  );
  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });

  // Desktop / Mobile switcher
  function updateMobileFrameScale() {
    if (!document.body.classList.contains("mode-mobile")) {
      document.documentElement.style.removeProperty("--mobile-scale");
      return;
    }
    const scale = Math.min(1, Math.max(360, window.innerHeight - 84) / 844, Math.max(260, window.innerWidth - 32) / 390);
    document.documentElement.style.setProperty("--mobile-scale", scale.toFixed(4));
  }
  deviceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.device;
      deviceBtns.forEach((b) => {
        const act = b === btn;
        b.classList.toggle("is-active", act);
        b.setAttribute("aria-selected", String(act));
      });
      document.body.classList.toggle("mode-mobile", mode === "mobile");
      document.body.classList.toggle("mode-desktop", mode !== "mobile");
      closeMobileMenu();
      updateMobileFrameScale();
      hzTrack.scrollLeft = 0;
      currentPanel = 1;
      updateNavHighlight();
    });
  });
  window.addEventListener("resize", updateMobileFrameScale);

  // Boot
  populateDistricts();
  populateSiteDistricts();
  saveFavs();
  renderNav();
  renderHero(0, false);
  syncAutoBtn();
  restartHeroAuto();
  renderNews();
  setCatalogMode("adopt", { resetPage: true, skipHash: true });
  const initHash = window.location.hash;
  if (initHash === "#lost" || initHash === "#lost-section") {
    goToPanel(2, { mode: "lost", subtab: "list", instant: true, skipHash: true });
  } else if (initHash === "#adoption" || initHash === "#adopt" || initHash === "#adoption-section") {
    goToPanel(2, { mode: "adopt", instant: true, skipHash: true });
  } else {
    updateNavHighlight();
  }
  updateMobileFrameScale();
})();
