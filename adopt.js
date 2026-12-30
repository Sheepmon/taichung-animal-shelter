/* =========================================================
   臺中市動物之家 — 領養與送養專頁控制器
   重用首頁 data.js 導覽列、無障礙工具列、搜尋、網站導覽與頁尾互動
   ========================================================= */

(() => {
  const D = window.V2_DATA;
  const desktopNav = document.getElementById("desktopNav");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileAccordion = document.getElementById("mobileAccordion");
  const mobileAccordionList = document.getElementById("mobileAccordionList");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const openSitemapBtn = document.getElementById("openSitemapBtn");
  const footerSitemapBtn = document.getElementById("footerSitemapBtn");
  const sitemapPageOverlay = document.getElementById("sitemapPageOverlay");
  const sitemapPageBody = document.getElementById("sitemapPageBody");
  const sitemapBackBtn = document.getElementById("sitemapBackBtn");
  const openSearchBtn = document.getElementById("openSearchBtn");
  const contrastToggleBtn = document.getElementById("contrastToggleBtn");
  const deviceBtns = document.querySelectorAll("[data-device]");
  const homeLinks = document.querySelectorAll("[data-home-link]");
  const rehomeLinks = document.querySelectorAll("[data-rehome-link]");
  const guideLinks = document.querySelectorAll("[data-guide-link]");

  let lastFocusedEl = null;

  const esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const fromHz = new URLSearchParams(window.location.search).get("from") === "hz";

  function isMobileMode() {
    return document.body.classList.contains("mode-mobile");
  }

  function buildSubPageUrl(path) {
    const params = [];
    if (isMobileMode()) params.push("mode=mobile");
    if (fromHz) params.push("from=hz");
    return params.length ? `${path}?${params.join("&")}` : path;
  }

  function homeUrl(hash = "") {
    if (fromHz) {
      let mapped = hash;
      if (hash === "#adoption-section") mapped = "#adoption";
      else if (hash === "#lost-section") mapped = "#lost";
      else if (hash === "#news-section") mapped = "#top";
      return `./preview-horizontal.html${mapped}`;
    }
    return `${isMobileMode() ? "./index.html?mode=mobile" : "./index.html"}${hash}`;
  }

  function syncHomeLinks() {
    homeLinks.forEach((a) => {
      const hash = a.dataset.homeHash || "";
      a.setAttribute("href", homeUrl(hash));
    });
    rehomeLinks.forEach((a) => {
      a.setAttribute("href", buildSubPageUrl("./rehome.html"));
    });
    guideLinks.forEach((a) => {
      a.setAttribute("href", buildSubPageUrl("./adopt-guide.html"));
    });
  }

  function closeMobileMenu() {
    hamburgerBtn.classList.remove("is-open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    mobileAccordion.classList.remove("is-open");
    mobileAccordion.setAttribute("aria-hidden", "true");
  }

  function runAction(action, keyOrTarget) {
    closeMobileMenu();
    if (action === "scroll") {
      const hash = keyOrTarget === "#top" ? "" : keyOrTarget;
      window.location.href = homeUrl(hash);
    } else if (action === "link" && keyOrTarget) {
      if (keyOrTarget === "./adopt.html") return;
      window.location.href = buildSubPageUrl(keyOrTarget);
    } else if (action === "modal" && D.modals[keyOrTarget]) {
      openInfoModal(D.modals[keyOrTarget]);
    } else if (["sites","lost-filter","lost-reg","found-reg"].includes(action)) {
      window.location.href = action === "sites" ? homeUrl("#adoption-section") : homeUrl("#lost-section");
    } else if (["parks","remains","welfare"].includes(action)) {
      const map = { parks: "service-visit", remains: "service-remains", welfare: "welfare" };
      if (D.modals[map[action]]) openInfoModal(D.modals[map[action]]);
    }
  }

  function closeAllDesktopDropdowns() {
    desktopNav.querySelectorAll(".nav-item").forEach((it) => {
      it.classList.remove("is-open");
      it.classList.add("is-dismissed");
      const trig = it.querySelector(".nav-link[aria-expanded]");
      if (trig) trig.setAttribute("aria-expanded", "false");
    });
  }

  function trapFocus(container, e) {
    if (e.key !== "Tab") return;
    const focusables = [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex="0"]')]
      .filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------------------------------------------------------
     1. Header Navigation (Identical to Homepage!)
     --------------------------------------------------------- */
  function renderNav() {
    desktopNav.innerHTML = "";
    mobileAccordionList.innerHTML = "";

    D.navItems.forEach((item) => {
      const wrap = document.createElement("div");
      wrap.className = "nav-item";
      const hasChildren = Array.isArray(item.children) && item.children.length > 0;
      const isAdoptGroup = item.label === "領養與送養";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `nav-link ${isAdoptGroup ? "is-active" : ""}`;
      btn.innerHTML = hasChildren
        ? `<span>${esc(item.label)}</span><span style="font-size:11px;opacity:.75" aria-hidden="true">▾</span>`
        : `<span>${esc(item.label)}</span>`;

      if (hasChildren) {
        btn.setAttribute("aria-haspopup", "menu");
        btn.setAttribute("aria-expanded", "false");
        btn.addEventListener("click", () => {
          const willOpen = !wrap.classList.contains("is-open");
          closeAllDesktopDropdowns();
          wrap.classList.remove("is-dismissed");
          if (willOpen) {
            wrap.classList.add("is-open");
            btn.setAttribute("aria-expanded", "true");
          }
        });
        wrap.addEventListener("mouseenter", () => {
          wrap.classList.remove("is-dismissed");
          btn.setAttribute("aria-expanded", "true");
        });
        wrap.addEventListener("mouseleave", () => {
          wrap.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
        });
      } else {
        btn.addEventListener("click", () => runAction(item.action, item.target || item.key));
      }
      wrap.appendChild(btn);

      if (hasChildren) {
        const drop = document.createElement("div");
        drop.className = "nav-dropdown";
        drop.setAttribute("role", "menu");
        item.children.forEach((sub) => {
          const sBtn = document.createElement("button");
          sBtn.type = "button";
          sBtn.className = "nav-drop-btn";
          sBtn.setAttribute("role", "menuitem");
          sBtn.innerHTML = `<span>${esc(sub.label)}</span><span style="opacity:.55" aria-hidden="true">›</span>`;
          sBtn.addEventListener("click", () => {
            closeAllDesktopDropdowns();
            runAction(sub.action, sub.target || sub.key);
          });
          drop.appendChild(sBtn);
        });
        wrap.appendChild(drop);
      }
      desktopNav.appendChild(wrap);

      // Mobile Accordion Menu
      const acc = document.createElement("div");
      acc.className = "acc-item";
      const trig = document.createElement("button");
      trig.type = "button";
      trig.className = "acc-trigger";
      trig.innerHTML = hasChildren
        ? `<span>${esc(item.label)}</span><span class="acc-chevron" aria-hidden="true">⌄</span>`
        : `<span>${esc(item.label)}</span>`;

      if (hasChildren) {
        const panel = document.createElement("div");
        panel.className = "acc-panel";
        item.children.forEach((sub) => {
          const subBtn = document.createElement("button");
          subBtn.type = "button";
          subBtn.className = "acc-sub-btn";
          subBtn.textContent = sub.label;
          subBtn.addEventListener("click", () => runAction(sub.action, sub.target || sub.key));
          panel.appendChild(subBtn);
        });
        trig.addEventListener("click", () => {
          const willOpen = !acc.classList.contains("is-expanded");
          mobileAccordionList.querySelectorAll(".acc-item").forEach((a) => a.classList.remove("is-expanded"));
          if (willOpen) acc.classList.add("is-expanded");
        });
        acc.appendChild(trig);
        acc.appendChild(panel);
      } else {
        trig.addEventListener("click", () => runAction(item.action, item.target || item.key));
        acc.appendChild(trig);
      }
      mobileAccordionList.appendChild(acc);
    });
  }

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = mobileAccordion.classList.toggle("is-open");
    hamburgerBtn.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    mobileAccordion.setAttribute("aria-hidden", String(!isOpen));
  });

  /* ---------------------------------------------------------
     2. Unified Modal & Search / Sitemap
     --------------------------------------------------------- */
  function showModal(html) {
    if (!modalBackdrop.classList.contains("is-open")) {
      lastFocusedEl = document.activeElement;
    }
    modalContent.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    setTimeout(() => modalCloseBtn.focus(), 40);
  }

  function closeModal(restoreFocus = true) {
    if (!modalBackdrop.classList.contains("is-open")) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function openInfoModal(m) {
    const cardsHtml = (m.cards || [])
      .map(
        (c) => `
        <div class="modal-info-box is-${esc(c.accent || "green")}">
          <h4>${esc(c.title)}</h4>
          <p>${esc(c.text)}</p>
          ${c.phone ? `<a class="modal-phone" href="tel:${esc(c.phone)}">📞 ${esc(c.phone)}</a>` : ""}
        </div>`
      )
      .join("");
    const bulletsHtml = (m.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("");

    showModal(`
      <span class="modal-badge is-${esc(m.badgeStyle)}">${esc(m.badge)}</span>
      <h3 class="modal-title" id="modalTitle">${esc(m.title)}</h3>
      <p class="modal-lead">${esc(m.lead)}</p>
      ${cardsHtml ? `<div class="modal-cards">${cardsHtml}</div>` : ""}
      ${bulletsHtml ? `<ul class="modal-bullets">${bulletsHtml}</ul>` : ""}
      <a class="modal-cta" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">前往臺中市動保處官方頁面 ↗</a>
    `);
  }

  function openSitemapModal() {
    lastFocusedEl = document.activeElement;
    closeModal(false);
    closeMobileMenu();
    sitemapPageBody.innerHTML = `
      <h2 class="sm-section-title" id="sitemapPageTitle">無障礙導覽說明</h2>
      <p class="sm-desc">
        本網站設計符合無障礙的標準，並提供便捷鍵（Access Key）的設定，以幫助障礙人士使用。<br />
        本網站依無障礙網頁設計原則而建置，分別依網頁佈局方向來設置便捷鍵，方便鍵盤與輔具使用者快速瀏覽本網站的主要功能。
      </p>
      <h3 class="sm-subtitle">便捷鍵（AccessKey）設定說明</h3>
      <p class="sm-desc">
        不同瀏覽器啟用便捷鍵方式略有不同：Chrome／Edge（Windows）：<code>Alt + 快速鍵</code>；Firefox（Windows）：<code>Alt + Shift + 快速鍵</code>；Chrome／Safari（Mac）：<code>Ctrl + Option + 快速鍵</code>
      </p>
      <ul class="sm-keys">
        <li>快速鍵 <strong>U</strong>：跳至上方功能區塊（含網站導覽、字級與高對比工具列）</li>
        <li>快速鍵 <strong>C</strong>：跳至中央主要內容區</li>
        <li>快速鍵 <strong>S</strong>：開啟全站搜尋視窗</li>
        <li>快速鍵 <strong>B</strong>：跳至頁尾資訊區塊（雙園區地址與電話）</li>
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
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="surrender">不擬續養 60 日媒合提醒</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="welfare">管理策略及動物福利指標</button>
          </div>
        </div>
        <div>
          <div class="sm-col-header">認養與協尋</div>
          <div class="sm-col-list">
            <button type="button" class="sm-link-btn" data-sm-action="scroll" data-sm-target="#lost-section">走失協尋專區（犬貓混排）</button>
            <button type="button" class="sm-link-btn" data-sm-action="link" data-sm-target="./adopt-guide.html">認養流程與規則</button>
            <button type="button" class="sm-link-btn" data-sm-action="scroll" data-sm-target="#adoption-section">動物認養專區（狗／貓／其他）</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-adopt">認領養前注意事項</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="go-happy">GO幸福送養專車服務</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="adopt-together">「益起認養吧」計畫</button>
          </div>
        </div>
        <div>
          <div class="sm-col-header">為民服務</div>
          <div class="sm-col-list">
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="emergency">動物急難救助通報</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="dog-report">遊蕩犬（捕犬）通報</button>
            <button type="button" class="sm-link-btn" data-sm-action="link" data-sm-target="./adopt.html">領養與送養服務專頁</button>
            <button type="button" class="sm-link-btn" data-sm-action="link" data-sm-target="./rehome.html">無法續養協助專頁</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-lost">寵物走失與拾獲</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-visit">園區參觀與預約導覽</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-remains">寵物遺體火化與植存</button>
          </div>
        </div>
        <div>
          <div class="sm-col-header">園區與相關連結</div>
          <div class="sm-col-list">
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-visit">南屯園區（中台路 601 號）</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="service-visit">后里園區（堤防路 370 號）</button>
            <button type="button" class="sm-link-btn" data-sm-action="modal" data-sm-target="volunteer">志工專區</button>
            <a class="sm-link-btn" href="https://www.taichung.gov.tw/" target="_blank" rel="noopener noreferrer">臺中市政府全球資訊網 ↗</a>
            <a class="sm-link-btn" href="https://www.animal.taichung.gov.tw/" target="_blank" rel="noopener noreferrer">臺中市動物保護防疫處 ↗</a>
            <a class="sm-link-btn" href="https://www.animal.taichung.gov.tw/1521448/1521481" target="_blank" rel="noopener noreferrer">常見問答與原官網 ↗</a>
          </div>
        </div>
      </div>
      <p class="sm-footer-note">※ 本頁面依循 WCAG 2.1 AA 無障礙對比度與鍵盤導覽規範設計，為專題原型參考畫面，非正式核發之政府無障礙標章。</p>
    `;

    sitemapPageBody.querySelectorAll("[data-sm-action]").forEach((b) => {
      b.addEventListener("click", () => {
        closeSitemapPage();
        runAction(b.dataset.smAction, b.dataset.smTarget);
      });
    });

    sitemapPageOverlay.classList.add("is-open");
    sitemapPageOverlay.setAttribute("aria-hidden", "false");
    sitemapPageOverlay.scrollTop = 0;
    setTimeout(() => sitemapBackBtn.focus(), 50);
  }

  function closeSitemapPage() {
    if (!sitemapPageOverlay.classList.contains("is-open")) return;
    sitemapPageOverlay.classList.remove("is-open");
    sitemapPageOverlay.setAttribute("aria-hidden", "true");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function buildSearchIndex() {
    const idx = [];
    Object.values(D.modals || {}).forEach((m) => {
      idx.push({ type: "頁面服務", style: "green", title: m.title, snippet: m.lead, open: () => openInfoModal(m) });
    });
    (D.marqueeItems || []).forEach((a) => {
      idx.push({
        type: "公告",
        style: "orange",
        title: a.text,
        snippet: a.body.join(" "),
        open: () => showModal(`<span class="modal-badge is-orange">${esc(a.tag)} · ${esc(a.date)}</span><h3 class="modal-title" id="modalTitle">園區重點公告</h3><div class="modal-bullets" style="list-style:none;padding-left:0">${a.body.map((p) => `<p style="margin:0 0 8px;line-height:1.65">${esc(p)}</p>`).join("")}</div><a class="modal-cta" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">查看官網公告全文 ↗</a>`)
      });
    });
    (D.news || []).forEach((n) => {
      idx.push({
        type: "最新消息",
        style: "yellow",
        title: n.title,
        snippet: `${n.date}｜${n.summary}`,
        open: () => showModal(`<img class="modal-hero-img" src="${esc(n.img)}" alt="${esc(n.title)}" /><span class="modal-badge is-${esc(n.tagStyle)}">${esc(n.tag)} · ${esc(n.date)}</span><h3 class="modal-title" id="modalTitle">${esc(n.title)}</h3><div style="margin-bottom:18px;font-size:14px;line-height:1.7;color:var(--ink)">${n.body.map((p) => `<p style="margin:0 0 8px">${esc(p)}</p>`).join("")}</div><a class="modal-cta" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">前往臺中市動保處官網 ↗</a>`)
      });
    });
    return idx;
  }

  function openSearchModal() {
    const index = buildSearchIndex();
    showModal(`
      <span class="modal-badge">全站搜尋</span>
      <h3 class="modal-title" id="modalTitle">搜尋網站與公告文章</h3>
      <label class="search-input-wrap" for="siteSearchInput">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#3d751b" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.35-4.35"/></svg>
        <input id="siteSearchInput" type="search" placeholder="輸入關鍵字（例如：認養、急難救助、南屯）" autocomplete="off" />
      </label>
      <div class="search-chips">
        ${(D.searchSuggestions || []).map((kw) => `<button type="button" class="search-chip" data-kw="${esc(kw)}">${esc(kw)}</button>`).join("")}
      </div>
      <div id="searchCount" aria-live="polite" style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px"></div>
      <div class="search-results" id="searchResults"></div>
    `);

    const input = document.getElementById("siteSearchInput");
    const resultsEl = document.getElementById("searchResults");
    const countEl = document.getElementById("searchCount");

    function update(q) {
      const term = q.trim().toLowerCase();
      const hits = term
        ? index.filter((item) => `${item.title} ${item.snippet} ${item.type}`.toLowerCase().includes(term))
        : index.slice(0, 8);
      countEl.textContent = term ? `找到 ${hits.length} 筆符合「${q.trim()}」的結果` : "熱門服務與最新公告推薦";
      resultsEl.innerHTML = "";
      if (!hits.length) {
        resultsEl.innerHTML = `<p style="padding:14px;text-align:center;color:var(--ink-soft);font-size:13.5px">找不到相符的內容，試試「認養」、「后里」或「急難救助」。</p>`;
        return;
      }
      hits.forEach((h) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-result-btn";
        btn.innerHTML = `<span class="sr-type is-${esc(h.style)}">${esc(h.type)}</span><span class="sr-info"><strong>${esc(h.title)}</strong><span>${esc(h.snippet)}</span></span><span aria-hidden="true">›</span>`;
        btn.addEventListener("click", () => h.open());
        resultsEl.appendChild(btn);
      });
    }

    input.addEventListener("input", () => update(input.value));
    modalContent.querySelectorAll("[data-kw]").forEach((c) => {
      c.addEventListener("click", () => {
        input.value = c.dataset.kw;
        update(input.value);
        input.focus();
      });
    });
    update("");
    setTimeout(() => input.focus(), 60);
  }

  /* ---------------------------------------------------------
     3. A11y Controls & Desktop/Mobile Preview Switcher
     --------------------------------------------------------- */
  openSitemapBtn.addEventListener("click", openSitemapModal);
  footerSitemapBtn.addEventListener("click", openSitemapModal);
  sitemapBackBtn.addEventListener("click", closeSitemapPage);
  openSearchBtn.addEventListener("click", openSearchModal);
  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeSitemapPage();
      closeMobileMenu();
      closeAllDesktopDropdowns();
      return;
    }
    if (modalBackdrop.classList.contains("is-open")) {
      trapFocus(modalBackdrop, e);
    } else if (sitemapPageOverlay.classList.contains("is-open")) {
      trapFocus(sitemapPageOverlay, e);
    }
  });

  document.querySelectorAll("[data-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-font]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      document.body.classList.remove("font-sm", "font-lg");
      if (btn.dataset.font === "sm") document.body.classList.add("font-sm");
      if (btn.dataset.font === "lg") document.body.classList.add("font-lg");
    });
  });

  contrastToggleBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("is-high-contrast");
    contrastToggleBtn.setAttribute("aria-pressed", String(on));
  });

  function updateMobileFrameScale() {
    if (!isMobileMode()) {
      document.documentElement.style.removeProperty("--mobile-scale");
      return;
    }
    const availH = Math.max(360, window.innerHeight - 84);
    const availW = Math.max(260, window.innerWidth - 32);
    const scale = Math.min(1, availH / 844, availW / 390);
    document.documentElement.style.setProperty("--mobile-scale", scale.toFixed(4));
  }

  function applyMode(mode) {
    const isMobile = mode === "mobile";
    deviceBtns.forEach((b) => {
      const active = b.dataset.device === mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.body.classList.toggle("mode-mobile", isMobile);
    document.body.classList.toggle("mode-desktop", !isMobile);
    closeMobileMenu();
    syncHomeLinks();
    updateMobileFrameScale();
  }

  deviceBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyMode(btn.dataset.device));
  });

  window.addEventListener("resize", updateMobileFrameScale);

  // Boot
  const params = new URLSearchParams(window.location.search);
  if (params.get("mode") === "mobile") applyMode("mobile");
  renderNav();
  syncHomeLinks();
})();
