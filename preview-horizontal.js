/* =========================================================
   臺中市動物之家 — 橫向滾動測試版控制器（Option C 獨立實驗頁）
   - 第 1 頁禁止直向滾動，向下滾輪／上滑直接跳至第 2 頁
   - 最新消息支援左右箭頭輪播全部 5 則消息
   - 導航列「領養與送養／走失與拾獲」與其他按鈕直達第 2 頁對應專區，支援 #adoption / #lost 網址定位
   - 第 2 頁預設「認養專區」（可切換「走失專區」），支援分類篩選、
     關鍵字搜尋、3×5（15 張）卡片與翻頁瀏覽、14 欄位完整詳情彈窗
   ========================================================= */

(() => {
  const D = window.V2_DATA;
  const P = window.HZ_PREVIEW_DATA;
  const PAGE_SIZE = 15; // 3 × 5 cards per page

  const hzTrack = document.getElementById("hzTrack");
  const panel1 = document.getElementById("hzPanel1");
  const panel2 = document.getElementById("hzPanel2");
  const desktopNav = document.getElementById("desktopNav");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileAccordion = document.getElementById("mobileAccordion");
  const mobileAccordionList = document.getElementById("mobileAccordionList");

  // Hero elements
  const heroTitle = document.getElementById("heroTitle");
  const heroCtaBtn = document.getElementById("heroCtaBtn");
  const heroDots = document.getElementById("heroDots");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");

  // News carousel elements
  const newsGrid = document.getElementById("hzNewsGrid");
  const newsPrevBtn = document.getElementById("hzNewsPrev");
  const newsNextBtn = document.getElementById("hzNewsNext");
  const newsDots = document.getElementById("hzNewsDots");

  // Page 2 catalog elements
  const catalogHeading = document.getElementById("hzCatalogHeading");
  const modeBtns = [...document.querySelectorAll("[data-hz-mode]")];
  const speciesTabsWrap = document.getElementById("hzSpeciesTabs");
  const speciesTabBtns = [...document.querySelectorAll("[data-pet-tab]")];
  const searchInput = document.getElementById("hzSearchInput");
  const searchClear = document.getElementById("hzSearchClear");
  const resultCount = document.getElementById("hzResultCount");
  const catalogGrid = document.getElementById("hzCatalogGrid");
  const paginationEl = document.getElementById("hzPagination");

  // Modal & device toggle
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const deviceBtns = document.querySelectorAll("[data-device]");

  // State
  let heroIdx = 0;
  let newsOffset = 0;
  let currentPanel = 1;
  let currentMode = "adopt"; // default: 認養專區
  let currentSpecies = "all"; // all | dog | cat | other
  let searchQuery = "";
  let currentPage = 1;
  let wheelLocked = false;
  let wheelUnlockTimer = null;
  let touchStartX = 0;
  let touchStartY = 0;

  const esc = (s) =>
    String(s ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  function lockWheel(ms = 650) {
    wheelLocked = true;
    clearTimeout(wheelUnlockTimer);
    wheelUnlockTimer = setTimeout(() => {
      wheelLocked = false;
    }, ms);
  }

  function updateNavHighlight() {
    let activeId = "home";
    if (currentPanel === 2) {
      activeId = currentMode === "lost" ? "lost-found" : "adoption";
    }
    desktopNav.querySelectorAll(".nav-link").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.navId === activeId);
    });
  }

  function syncUrlHash() {
    const hash = currentPanel === 1 ? "#top" : currentMode === "lost" ? "#lost" : "#adoption";
    if (window.location.hash !== hash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", hash);
    }
  }

  function goToPanel(num, opts = {}) {
    if (opts.mode) {
      setCatalogMode(opts.mode, { resetPage: true, scrollTop: true, skipHash: true });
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

  // Page 1 never scrolls vertically: any downward wheel jumps directly to Page 2.
  // On Page 2, scrolling up at the very top jumps back to Page 1.
  hzTrack.addEventListener(
    "wheel",
    (e) => {
      if (modalBackdrop.classList.contains("is-open")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      if (currentPanel === 1) {
        e.preventDefault();
        if (!wheelLocked && e.deltaY > 8) {
          goToPanel(2);
        }
        return;
      }

      if (currentPanel === 2 && panel2.scrollTop <= 4 && e.deltaY < -8) {
        e.preventDefault();
        if (!wheelLocked) {
          goToPanel(1);
        }
      }
    },
    { passive: false }
  );

  // Touch swipe up on Page 1 jumps directly to Page 2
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
        if (!wheelLocked && dy > 36) {
          goToPanel(2);
        }
      }
    },
    { passive: false }
  );

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMobileMenu();
      return;
    }
    if (modalBackdrop.classList.contains("is-open")) return;
    if (document.activeElement === searchInput) return;
    if (e.key === "ArrowRight") goToPanel(2);
    if (e.key === "ArrowLeft") goToPanel(1);
  });

  // Navigation action dispatcher
  function runAction(action, keyOrTarget) {
    closeMobileMenu();
    if (action === "scroll") {
      if (keyOrTarget === "#top" || keyOrTarget === "#news-section") goToPanel(1);
      else if (keyOrTarget === "#lost-section") goToPanel(2, { mode: "lost" });
      else goToPanel(2, { mode: "adopt" });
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
      } else if (item.id === "adoption") {
        btn.addEventListener("click", () => {
          wrap.classList.add("is-dismissed");
          goToPanel(2, { mode: "adopt" });
        });
      } else if (item.id === "lost-found") {
        btn.addEventListener("click", () => {
          wrap.classList.add("is-dismissed");
          goToPanel(2, { mode: "lost" });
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

  // Hero carousel
  function renderHero(idx) {
    const slides = D.heroSlides || [];
    heroIdx = (idx + slides.length) % slides.length;
    const s = slides[heroIdx];
    heroTitle.textContent = s.title;
    heroCtaBtn.textContent = heroIdx === 0 ? "查看待領養犬貓 →" : s.ctaDesktop;
    heroDots.innerHTML = "";
    slides.forEach((sl, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `hero-dot ${i === heroIdx ? "is-active" : ""}`;
      dot.setAttribute("aria-label", sl.title);
      dot.addEventListener("click", () => renderHero(i));
      heroDots.appendChild(dot);
    });
  }
  heroPrevBtn.addEventListener("click", () => renderHero(heroIdx - 1));
  heroNextBtn.addEventListener("click", () => renderHero(heroIdx + 1));
  heroCtaBtn.addEventListener("click", () => {
    const s = D.heroSlides[heroIdx];
    if (s.action === "scroll") goToPanel(2, { mode: "adopt" });
    else runAction(s.action, s.target);
  });

  // News carousel (3 circular cards with left/right arrows across all 5 news items)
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

  newsPrevBtn.addEventListener("click", () => {
    newsOffset -= 1;
    renderNews();
  });
  newsNextBtn.addEventListener("click", () => {
    newsOffset += 1;
    renderNews();
  });

  // ==================== Page 2 Catalog: 認養專區 / 走失專區 ====================
  function setCatalogMode(mode, opts = {}) {
    currentMode = mode === "lost" ? "lost" : "adopt";
    catalogHeading.textContent = currentMode === "lost" ? "走失專區" : "認養專區";
    modeBtns.forEach((b) => {
      const act = b.dataset.hzMode === currentMode;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    speciesTabsWrap.classList.toggle("is-hidden", currentMode === "lost");
    if (opts.resetPage) currentPage = 1;
    if (opts.scrollTop) panel2.scrollTo({ top: 0, behavior: "smooth" });
    updateNavHighlight();
    if (!opts.skipHash && currentPanel === 2) syncUrlHash();
    renderCatalog();
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setCatalogMode(btn.dataset.hzMode, { resetPage: true }));
  });

  speciesTabBtns.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentSpecies = tab.dataset.petTab;
      speciesTabBtns.forEach((t) => {
        const act = t === tab;
        t.classList.toggle("is-active", act);
        t.setAttribute("aria-selected", String(act));
      });
      currentPage = 1;
      renderCatalog();
    });
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value.trim();
    searchClear.hidden = !searchQuery;
    currentPage = 1;
    renderCatalog();
  });

  searchClear.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    currentPage = 1;
    searchInput.focus();
    renderCatalog();
  });

  function getFilteredItems() {
    const q = searchQuery.toLowerCase();
    if (currentMode === "adopt") {
      const base = P.adopt[currentSpecies] || [];
      if (!q) return base;
      return base.filter((pet) => {
        const haystack = [
          pet.name, pet.code, pet.park, pet.age, pet.sex, pet.speciesLabel,
          pet.breed, pet.size, pet.color, pet.temperament, pet.vaccinated,
          pet.rescueLocation, pet.specialCondition, pet.note, pet.status
        ].join(" ").toLowerCase();
        return haystack.includes(q);
      });
    }
    const baseLost = P.lost || [];
    if (!q) return baseLost;
    return baseLost.filter((pet) => {
      const haystack = [
        pet.name, pet.code, pet.species, pet.area, pet.date, pet.feature,
        pet.status, pet.phone, pet.desc
      ].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderCheckPill(label, checked) {
    return `
      <span class="hz-check-pill ${checked ? "is-checked" : ""}" role="img" aria-label="${esc(label)}${checked ? "已完成" : "待安排"}">
        <span class="hz-check-box" aria-hidden="true">${checked ? "✓" : ""}</span>
        <span>${esc(label)}：${checked ? "已完成" : "待安排"}</span>
      </span>
    `;
  }

  function openAdoptModal(pet) {
    const isCare = pet.status !== "開放認養";
    const hasSpecial = pet.specialCondition && pet.specialCondition !== "無";
    showModal(`
      <div class="hz-modal-head">
        <img class="hz-modal-photo" src="${esc(pet.img)}" alt="${esc(pet.name)}" />
        <div class="hz-modal-head-info">
          <span class="modal-badge ${isCare ? "is-orange" : "is-green"}">${esc(pet.status)} · ${esc(pet.park)}</span>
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
        <div class="hz-detail-row"><span class="hz-detail-label">所在園區</span><span class="hz-detail-val">${esc(pet.park)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">年齡</span><span class="hz-detail-val">${esc(pet.age)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">性別</span><span class="hz-detail-val">${esc(pet.sex)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">品種</span><span class="hz-detail-val">${esc(pet.breed)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">體型</span><span class="hz-detail-val">${esc(pet.size)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">毛色</span><span class="hz-detail-val">${esc(pet.color)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">性情</span><span class="hz-detail-val">${esc(pet.temperament)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">預防注射</span><span class="hz-detail-val">${esc(pet.vaccinated)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">救援地點</span><span class="hz-detail-val">${esc(pet.rescueLocation)}</span></div>
        <div class="hz-detail-row is-full">
          <span class="hz-detail-label">特殊狀況（如貓愛滋等）</span>
          <span class="hz-detail-val ${hasSpecial ? "is-alert" : ""}">${esc(pet.specialCondition)}</span>
        </div>
        <div class="hz-detail-row is-full">
          <span class="hz-detail-label">備註</span>
          <span class="hz-detail-val">${esc(pet.note)}</span>
        </div>
      </div>
      <a class="modal-cta" href="https://www.animal.taichung.gov.tw/1521489/Lpsimplelist" target="_blank" rel="noopener noreferrer">前往官網查詢認養 ↗</a>
    `);
  }

  function openLostModal(pet) {
    const isFound = pet.status.includes("拾獲");
    showModal(`
      <img class="modal-hero-img" src="${esc(pet.img)}" alt="${esc(pet.name)}" />
      <span class="modal-badge ${isFound ? "is-green" : "is-orange"}">${esc(pet.species)} · ${esc(pet.status)}</span>
      <h3 class="modal-title" id="modalTitle">${esc(pet.name)}</h3>
      <div class="hz-detail-grid">
        <div class="hz-detail-row"><span class="hz-detail-label">編號</span><span class="hz-detail-val">${esc(pet.code)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">狀態</span><span class="hz-detail-val">${esc(pet.status)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">地點／區域</span><span class="hz-detail-val">${esc(pet.area)}</span></div>
        <div class="hz-detail-row"><span class="hz-detail-label">登記日期</span><span class="hz-detail-val">${esc(pet.date)}</span></div>
        <div class="hz-detail-row is-full"><span class="hz-detail-label">外觀特徵</span><span class="hz-detail-val">${esc(pet.feature)}</span></div>
        <div class="hz-detail-row is-full"><span class="hz-detail-label">說明</span><span class="hz-detail-val">${esc(pet.desc)}</span></div>
      </div>
      <a class="modal-cta" href="tel:${esc(pet.phone || "04-23850949")}">聯繫專線 ${esc(pet.phone || "04-23850949")}</a>
    `);
  }

  function renderPagination(totalItems, totalPages) {
    paginationEl.innerHTML = "";
    if (totalItems === 0 || totalPages <= 1) {
      if (totalItems > 0) {
        paginationEl.innerHTML = `<span class="hz-page-info">第 1 / 1 頁（共 ${totalItems} 筆）</span>`;
      }
      return;
    }

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "hz-page-btn";
    prevBtn.textContent = "‹ 上一頁";
    prevBtn.disabled = currentPage <= 1;
    prevBtn.addEventListener("click", () => {
      currentPage -= 1;
      renderCatalog();
      panel2.scrollTo({ top: 0, behavior: "smooth" });
    });
    paginationEl.appendChild(prevBtn);

    for (let p = 1; p <= totalPages; p += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `hz-page-btn ${p === currentPage ? "is-active" : ""}`;
      btn.textContent = String(p);
      btn.setAttribute("aria-label", `第 ${p} 頁`);
      btn.setAttribute("aria-current", p === currentPage ? "page" : "false");
      btn.addEventListener("click", () => {
        currentPage = p;
        renderCatalog();
        panel2.scrollTo({ top: 0, behavior: "smooth" });
      });
      paginationEl.appendChild(btn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "hz-page-btn";
    nextBtn.textContent = "下一頁 ›";
    nextBtn.disabled = currentPage >= totalPages;
    nextBtn.addEventListener("click", () => {
      currentPage += 1;
      renderCatalog();
      panel2.scrollTo({ top: 0, behavior: "smooth" });
    });
    paginationEl.appendChild(nextBtn);

    const info = document.createElement("span");
    info.className = "hz-page-info";
    info.textContent = `第 ${currentPage} / ${totalPages} 頁（共 ${totalItems} 筆）`;
    paginationEl.appendChild(info);
  }

  function renderCatalog() {
    const items = getFilteredItems();
    const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
    if (currentPage > totalPages) currentPage = totalPages;

    resultCount.textContent = `共 ${items.length} 筆`;

    const start = (currentPage - 1) * PAGE_SIZE;
    const pageItems = items.slice(start, start + PAGE_SIZE);

    catalogGrid.innerHTML = "";
    if (!pageItems.length) {
      catalogGrid.className = "hz-catalog-grid is-empty-state";
      if (currentMode === "adopt" && currentSpecies === "other" && !searchQuery) {
        catalogGrid.innerHTML = `<div class="pet-empty-card"><h3>目前暫無開放認養之其他動物</h3><p>若有兔類或其他小動物開放認養，將公告於臺中市動物保護防疫處官網。</p></div>`;
      } else {
        catalogGrid.innerHTML = `<div class="pet-empty-card"><h3>找不到符合「${esc(searchQuery)}」的動物資料</h3><p>請試試其他關鍵字，例如：南屯、后里、橘、虎斑、貓愛滋。</p></div>`;
      }
      renderPagination(0, 0);
      return;
    }

    catalogGrid.className = "hz-catalog-grid";
    pageItems.forEach((pet) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `hz-item-card border-${esc(pet.border)}`;

      if (currentMode === "adopt") {
        const isCare = pet.status !== "開放認養";
        const hasFiv = pet.specialCondition && pet.specialCondition.includes("貓愛滋");
        card.innerHTML = `
          <span class="hz-item-thumb">
            <img src="${esc(pet.img)}" alt="${esc(pet.name)}（${esc(pet.breed)}）" />
            <span class="hz-item-status ${isCare ? "is-care" : ""}">${esc(pet.status)}</span>
          </span>
          <div class="hz-item-body">
            <div class="hz-item-top">
              <strong class="hz-item-name">${esc(pet.name)}</strong>
              <span class="hz-item-park">${esc(pet.park)}</span>
            </div>
            <span class="hz-item-sub">${esc(pet.age)} · ${esc(pet.sex)}${pet.neutered ? "（已絕育）" : ""} · ${esc(pet.size)}</span>
            ${hasFiv ? `<span class="hz-special-flag">特殊狀況：貓愛滋（FIV+）</span>` : ""}
          </div>
        `;
        card.addEventListener("click", () => openAdoptModal(pet));
      } else {
        const isFound = pet.status.includes("拾獲");
        card.innerHTML = `
          <span class="hz-item-thumb">
            <img src="${esc(pet.img)}" alt="${esc(pet.name)}（${esc(pet.species)}）" />
            <span class="hz-item-status ${isFound ? "" : "is-lost"}">${esc(pet.status)}</span>
          </span>
          <div class="hz-item-body">
            <div class="hz-item-top">
              <strong class="hz-item-name">${esc(pet.name)}</strong>
              <span class="hz-item-park">${esc(pet.species)} · ${esc(pet.code)}</span>
            </div>
            <span class="hz-item-sub">${esc(pet.area.split("・")[0])} · ${esc(pet.date)}</span>
          </div>
        `;
        card.addEventListener("click", () => openLostModal(pet));
      }
      catalogGrid.appendChild(card);
    });

    renderPagination(items.length, totalPages);
  }

  // Modal helpers
  function showModal(html) {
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
        ? `<button type="button" class="modal-cta is-secondary-jump" id="modalJumpLost" style="margin-right:10px;background:linear-gradient(180deg,#f7944a,#ed7626);color:#3b1e06;border:1.5px solid #c75a0e;">前往走失專區 →</button>`
        : key === "service-adopt" || key === "go-happy" || key === "adopt-together"
        ? `<button type="button" class="modal-cta is-secondary-jump" id="modalJumpAdopt" style="margin-right:10px;">前往認養專區 →</button>`
        : "";
    showModal(`<span class="modal-badge is-${esc(m.badgeStyle)}">${esc(m.badge)}</span><h3 class="modal-title" id="modalTitle">${esc(m.title)}</h3><p class="modal-lead">${esc(m.lead)}</p>${cardsHtml ? `<div class="modal-cards">${cardsHtml}</div>` : ""}${bulletsHtml ? `<ul class="modal-bullets">${bulletsHtml}</ul>` : ""}<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">${quickJumpHtml}<a class="modal-cta" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">前往官網 ↗</a></div>`);
    const jumpLost = document.getElementById("modalJumpLost");
    if (jumpLost) {
      jumpLost.addEventListener("click", () => {
        closeModal();
        goToPanel(2, { mode: "lost" });
      });
    }
    const jumpAdopt = document.getElementById("modalJumpAdopt");
    if (jumpAdopt) {
      jumpAdopt.addEventListener("click", () => {
        closeModal();
        goToPanel(2, { mode: "adopt" });
      });
    }
  }

  document.querySelectorAll("[data-modal]").forEach((btn) =>
    btn.addEventListener("click", () => runAction("modal", btn.dataset.modal))
  );
  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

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

  // Boot (supports #adoption and #lost direct hash links)
  renderNav();
  renderHero(0);
  renderNews();
  setCatalogMode("adopt", { resetPage: true, skipHash: true });
  const initHash = window.location.hash;
  if (initHash === "#lost" || initHash === "#lost-section") {
    goToPanel(2, { mode: "lost", instant: true, skipHash: true });
  } else if (initHash === "#adoption" || initHash === "#adopt" || initHash === "#adoption-section") {
    goToPanel(2, { mode: "adopt", instant: true, skipHash: true });
  } else {
    updateNavHighlight();
  }
  updateMobileFrameScale();
})();
