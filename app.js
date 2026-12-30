/* =========================================================
   臺中市動物之家 — 活潑親切版互動控制器
   - 桌面 / 手機 390×844 雙模式切換
   - 桌面下拉選單 + 手機漢堡手風琴選單（⌄ 展開子分類）
   - 跑馬燈公告（滑鼠移入暫停、點擊看全文）
   - 狗狗｜貓咪｜其他（小爪子）認養頁籤切換
   - 民眾服務、緊急通報、毛孩詳情、最新消息彈窗
   ========================================================= */

(() => {
  const D = window.V2_DATA;
  const desktopNav = document.getElementById("desktopNav");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileAccordion = document.getElementById("mobileAccordion");
  const mobileAccordionList = document.getElementById("mobileAccordionList");
  const marqueeTrack = document.getElementById("marqueeTrack");
  const marqueeBar = document.getElementById("marqueeBar");
  const marqueeMoreBtn = document.getElementById("marqueeMoreBtn");
  const servicesGrid = document.getElementById("servicesGrid");
  const petGrid = document.getElementById("petGrid");
  const carouselDots = document.getElementById("carouselDots");
  const newsGrid = document.getElementById("newsGrid");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const siteScroll = document.getElementById("siteScroll");
  const deviceBtns = document.querySelectorAll("[data-device]");

  const heroSection = document.getElementById("heroSection");
  const heroCenter = document.getElementById("heroCenter");
  const heroTitle = document.getElementById("heroTitle");
  const heroRibbon = document.getElementById("heroRibbon");
  const heroCtaBtn = document.getElementById("heroCtaBtn");
  const heroCtaDesktop = document.getElementById("heroCtaDesktop");
  const heroCtaMobile = document.getElementById("heroCtaMobile");
  const heroDots = document.getElementById("heroDots");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");
  const petPrevBtn = document.getElementById("petPrevBtn");
  const petNextBtn = document.getElementById("petNextBtn");
  const petCarouselWrap = document.getElementById("petCarouselWrap");
  const lostGrid = document.getElementById("lostGrid");
  const lostDots = document.getElementById("lostDots");
  const lostPrevBtn = document.getElementById("lostPrevBtn");
  const lostNextBtn = document.getElementById("lostNextBtn");
  const lostCarouselWrap = document.getElementById("lostCarouselWrap");
  const newsPrevBtn = document.getElementById("newsPrevBtn");
  const newsNextBtn = document.getElementById("newsNextBtn");
  const openSitemapBtn = document.getElementById("openSitemapBtn");
  const footerSitemapBtn = document.getElementById("footerSitemapBtn");
  const sitemapPageOverlay = document.getElementById("sitemapPageOverlay");
  const sitemapPageBody = document.getElementById("sitemapPageBody");
  const sitemapBackBtn = document.getElementById("sitemapBackBtn");
  const openSearchBtn = document.getElementById("openSearchBtn");
  const contrastToggleBtn = document.getElementById("contrastToggleBtn");
  const autoPlayToggleBtn = document.getElementById("autoPlayToggleBtn");

  let heroIdx = 0;
  let autoPlayEnabled = true;
  let heroHovered = false;
  let lostHovered = false;
  let petHovered = false;
  let heroTimer = null;
  let lostTimer = null;
  let petTimer = null;

  let lastFocusedEl = null;

  const esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  /* ---------------------------------------------------------
     SVG Icon Library (Services)
     --------------------------------------------------------- */
  const SERVICE_ICONS = {
    "house-paw": `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 9-8 9 8v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="14" r="2.2"/><circle cx="9.6" cy="11.4" r="0.8" fill="currentColor"/><circle cx="14.4" cy="11.4" r="0.8" fill="currentColor"/></svg>`,
    "search-paw": `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="7"/><path d="m20.5 20.5-4.8-4.8"/><circle cx="10.5" cy="11.5" r="1.9" fill="currentColor"/><circle cx="8.5" cy="8.8" r="0.8" fill="currentColor"/><circle cx="10.5" cy="8" r="0.8" fill="currentColor"/><circle cx="12.5" cy="8.8" r="0.8" fill="currentColor"/></svg>`,
    "map-park": `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="10.5" r="2.2"/><path d="M4 21h16"/></svg>`,
    "heart-hands": `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 13.5S7.5 10.6 7.5 7.4A2.6 2.6 0 0 1 12 5.9a2.6 2.6 0 0 1 4.5 1.5c0 3.2-4.5 6.1-4.5 6.1Z"/><path d="M4 15.5c2 0 3.5 1.5 5 3h6c1.5-1.5 3-3 5-3"/><path d="M4 15.5v3.5l5 2h6l5-2v-3.5"/></svg>`
  };

  /* ---------------------------------------------------------
     Action Dispatcher (scroll or open modal)
     --------------------------------------------------------- */
  function runAction(action, keyOrTarget) {
    closeMobileMenu();
    if (action === "scroll") {
      const target = document.querySelector(keyOrTarget);
      if (target) {
        if (document.body.classList.contains("mode-mobile")) {
          const offset = target.offsetTop - 80;
          siteScroll.scrollTo({ top: Math.max(0, offset), behavior: "smooth" });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    } else if (action === "link" && keyOrTarget) {
      const isMobile = document.body.classList.contains("mode-mobile");
      window.location.href = isMobile ? `${keyOrTarget}?mode=mobile` : keyOrTarget;
    } else if (action === "modal" && D.modals[keyOrTarget]) {
      openInfoModal(D.modals[keyOrTarget]);
    } else if (["sites","lost-filter","lost-reg","found-reg"].includes(action)) {
      window.location.href = action === "sites" ? "./preview-horizontal.html#adoption" : "./preview-horizontal.html#lost";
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
     1. Desktop Nav + Mobile Accordion Hamburger Menu
     --------------------------------------------------------- */
  function renderNav() {
    desktopNav.innerHTML = "";
    mobileAccordionList.innerHTML = "";

    D.navItems.forEach((item, idx) => {
      // Desktop
      const wrap = document.createElement("div");
      wrap.className = "nav-item";
      const hasChildren = Array.isArray(item.children) && item.children.length > 0;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `nav-link ${idx === 0 ? "is-active" : ""}`;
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
        btn.addEventListener("click", () => {
          desktopNav.querySelectorAll(".nav-link").forEach((n) => n.classList.remove("is-active"));
          btn.classList.add("is-active");
          runAction(item.action, item.target || item.key);
        });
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

      // Mobile Accordion Dropdown (per user sketch with ⌄ arrow!)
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

  /* ---------------------------------------------------------
     2. Hero Banner Carousel (‹ › arrows & indicator dots)
     --------------------------------------------------------- */
  function renderHeroSlide(idx) {
    const slides = D.heroSlides || [];
    if (!slides.length) return;
    heroIdx = (idx + slides.length) % slides.length;
    const s = slides[heroIdx];

    heroSection.classList.remove("theme-default", "theme-van", "theme-together");
    heroSection.classList.add(`theme-${s.theme}`);
    heroTitle.textContent = s.title;
    heroRibbon.textContent = s.ribbon;
    heroCtaDesktop.textContent = s.ctaDesktop;
    heroCtaMobile.textContent = s.ctaMobile;

    heroCenter.classList.remove("is-animating");
    void heroCenter.offsetWidth;
    heroCenter.classList.add("is-animating");

    heroDots.innerHTML = "";
    slides.forEach((sl, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `hero-dot ${i === heroIdx ? "is-active" : ""}`;
      dot.setAttribute("aria-current", i === heroIdx ? "true" : "false");
      dot.setAttribute("aria-label", `切換至橫幅 ${i + 1}：${sl.title}`);
      dot.addEventListener("click", () => renderHeroSlide(i));
      heroDots.appendChild(dot);
    });
  }

  heroPrevBtn.addEventListener("click", () => { renderHeroSlide(heroIdx - 1); restartAutoTimers(); });
  heroNextBtn.addEventListener("click", () => { renderHeroSlide(heroIdx + 1); restartAutoTimers(); });
  heroCtaBtn.addEventListener("click", () => {
    const s = D.heroSlides[heroIdx];
    if (s) runAction(s.action, s.target);
  });

  /* ---------------------------------------------------------
     2b. Marquee Announcement Banner (duplicated track for seamless loop)
     --------------------------------------------------------- */
  function renderMarquee() {
    if (!marqueeTrack || !marqueeMoreBtn) return;
    marqueeTrack.innerHTML = "";
    // First copy: accessible & focusable
    D.marqueeItems.forEach((ann) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "marquee-item";
      btn.innerHTML = `<span class="marquee-dot" aria-hidden="true"></span><span>${esc(ann.text)}</span>`;
      btn.addEventListener("click", () => openAnnouncementModal(ann));
      marqueeTrack.appendChild(btn);
    });
    // Visual loop clone: hidden from screen readers & tab order (WCAG 2.4.3 / 4.1.2)
    D.marqueeItems.forEach((ann) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "marquee-item";
      btn.setAttribute("aria-hidden", "true");
      btn.setAttribute("tabindex", "-1");
      btn.innerHTML = `<span class="marquee-dot" aria-hidden="true"></span><span>${esc(ann.text)}</span>`;
      btn.addEventListener("click", () => openAnnouncementModal(ann));
      marqueeTrack.appendChild(btn);
    });
    marqueeMoreBtn.addEventListener("click", () => openAnnouncementModal(D.marqueeItems[0]));
  }

  /* ---------------------------------------------------------
     3. 民眾服務 (4 Circular Pastel Buttons)
     --------------------------------------------------------- */
  function renderServices() {
    servicesGrid.innerHTML = "";
    D.services.forEach((svc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "service-item";
      btn.innerHTML = `
        <span class="service-circle is-${esc(svc.theme)}">${SERVICE_ICONS[svc.icon]}</span>
        <span class="service-label">${esc(svc.label)}</span>
      `;
      btn.addEventListener("click", () => {
        if (svc.href) runAction("link", svc.href);
        else runAction("modal", svc.id);
      });
      servicesGrid.appendChild(btn);
    });
  }

  /* ---------------------------------------------------------
     4. 動物認養專區 (狗狗 | 貓咪 | 其他[小爪子])
     --------------------------------------------------------- */
  function renderPets(type) {
    const list = D.pets[type] || [];
    petGrid.className = `pet-grid ${list.length === 0 ? "is-empty-state" : type === "other" ? "is-other-grid" : ""}`;
    petGrid.innerHTML = "";
    carouselDots.innerHTML = "";

    const hasMultiple = list.length > 1;
    petPrevBtn.style.visibility = hasMultiple ? "visible" : "hidden";
    petNextBtn.style.visibility = hasMultiple ? "visible" : "hidden";

    if (list.length === 0) {
      petGrid.innerHTML = `
        <div class="pet-empty-card">
          <div class="pet-empty-paws" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="24" height="24" fill="#f3bc34" style="transform:rotate(-16deg)"><circle cx="16" cy="24" r="6"/><circle cx="28" cy="14" r="6"/><circle cx="42" cy="15" r="6"/><circle cx="52" cy="26" r="5.5"/><path d="M33 27c-9 0-16 7-16 15 0 5.5 4.2 9.5 9.2 9.5 3.2 0 4.6-1.3 6.8-1.3s3.6 1.3 6.8 1.3c5 0 9.2-4 9.2-9.5 0-8-7-15-16-15z"/></svg>
            <svg viewBox="0 0 64 64" width="38" height="38" fill="#ec6d1f"><circle cx="16" cy="24" r="6"/><circle cx="28" cy="14" r="6"/><circle cx="42" cy="15" r="6"/><circle cx="52" cy="26" r="5.5"/><path d="M33 27c-9 0-16 7-16 15 0 5.5 4.2 9.5 9.2 9.5 3.2 0 4.6-1.3 6.8-1.3s3.6 1.3 6.8 1.3c5 0 9.2-4 9.2-9.5 0-8-7-15-16-15z"/></svg>
            <svg viewBox="0 0 64 64" width="24" height="24" fill="#76ac38" style="transform:rotate(18deg)"><circle cx="16" cy="24" r="6"/><circle cx="28" cy="14" r="6"/><circle cx="42" cy="15" r="6"/><circle cx="52" cy="26" r="5.5"/><path d="M33 27c-9 0-16 7-16 15 0 5.5 4.2 9.5 9.2 9.5 3.2 0 4.6-1.3 6.8-1.3s3.6 1.3 6.8 1.3c5 0 9.2-4 9.2-9.5 0-8-7-15-16-15z"/></svg>
          </div>
          <h3>目前暫無開放認養之其他動物</h3>
          <p>若未來有兔類或其他小動物開放認養，將即時更新於臺中市動物保護防疫處官方公告。</p>
          <a class="modal-cta" href="https://www.animal.taichung.gov.tw/1521490/Lpsimplelist" target="_blank" rel="noopener noreferrer">前往官網查詢最新收容 ↗</a>
        </div>
      `;
      return;
    }

    list.forEach((pet, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `pet-card border-${esc(pet.border)}`;
      const isCare = pet.status !== "開放認養";
      card.innerHTML = `
        <span class="pet-thumb-wrap">
          <img src="${esc(pet.img)}" alt="${esc(pet.name)}" />
          <span class="pet-status-pill ${isCare ? "is-care" : ""}">${esc(pet.status)}</span>
        </span>
        <svg class="pet-card-paw" viewBox="0 0 64 64" aria-hidden="true"><circle cx="16" cy="24" r="6"/><circle cx="28" cy="14" r="6"/><circle cx="42" cy="15" r="6"/><circle cx="52" cy="26" r="5.5"/><path d="M33 27c-9 0-16 7-16 15 0 5.5 4.2 9.5 9.2 9.5 3.2 0 4.6-1.3 6.8-1.3s3.6 1.3 6.8 1.3c5 0 9.2-4 9.2-9.5 0-8-7-15-16-15z"/></svg>
        <div class="pet-info pet-info-desktop">
          <strong>名稱：${esc(pet.name)}</strong>
          <span>年齡：${esc(pet.age)}</span>
          <span>性別：${esc(pet.sex)}</span>
          <span class="pet-status-text ${isCare ? "is-care" : ""}">認養狀態：${esc(pet.status)}</span>
        </div>
        <div class="pet-meta-mobile">
          <strong>${esc(pet.name)} ${esc(pet.sexShort)}</strong>
          <span>約 ${esc(pet.age)} ｜ ${esc(pet.size)}</span>
        </div>
      `;
      card.addEventListener("click", () => openPetModal(pet));
      petGrid.appendChild(card);

      const dot = document.createElement("span");
      dot.className = `carousel-dot ${i === 0 ? "is-active" : ""}`;
      carouselDots.appendChild(dot);
    });
    petGrid.scrollLeft = 0;
  }

  petGrid.addEventListener("scroll", () => {
    const dots = carouselDots.querySelectorAll(".carousel-dot");
    if (!dots.length) return;
    const idx = Math.min(dots.length - 1, Math.round(petGrid.scrollLeft / 150));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
  });

  // Pet Carousel ‹ › Buttons (circularly shifts card order when at edge so arrows ALWAYS feel responsive!)
  let currentPetTab = "dog";
  petPrevBtn.addEventListener("click", () => {
    const list = D.pets[currentPetTab] || [];
    if (list.length <= 1) return;
    if (petGrid.scrollLeft > 10) {
      petGrid.scrollBy({ left: -290, behavior: "smooth" });
    } else {
      advancePets(-1);
    }
    restartAutoTimers();
  });
  petNextBtn.addEventListener("click", () => {
    const list = D.pets[currentPetTab] || [];
    if (list.length <= 1) return;
    const maxScroll = petGrid.scrollWidth - petGrid.clientWidth - 8;
    if (maxScroll > 10 && petGrid.scrollLeft < maxScroll) {
      petGrid.scrollBy({ left: 290, behavior: "smooth" });
    } else {
      advancePets(1);
    }
    restartAutoTimers();
  });

  // News Carousel ‹ › Buttons (smooth horizontal scroll through 5 real-content cards!)
  newsPrevBtn.addEventListener("click", () => {
    if (newsGrid.scrollLeft > 10) {
      newsGrid.scrollBy({ left: -390, behavior: "smooth" });
    } else {
      newsGrid.scrollTo({ left: newsGrid.scrollWidth, behavior: "smooth" });
    }
  });
  newsNextBtn.addEventListener("click", () => {
    const maxScroll = newsGrid.scrollWidth - newsGrid.clientWidth - 10;
    if (newsGrid.scrollLeft < maxScroll) {
      newsGrid.scrollBy({ left: 390, behavior: "smooth" });
    } else {
      newsGrid.scrollTo({ left: 0, behavior: "smooth" });
    }
  });

  const petTabButtons = [...document.querySelectorAll("[data-pet-tab]")];
  petTabButtons.forEach((tab, idx) => {
    tab.setAttribute("aria-controls", "petCarouselWrap");
    tab.setAttribute("tabindex", tab.classList.contains("is-active") ? "0" : "-1");
    tab.addEventListener("click", () => {
      petTabButtons.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
        t.setAttribute("tabindex", active ? "0" : "-1");
      });
      currentPetTab = tab.dataset.petTab;
      renderPets(currentPetTab);
    });
    tab.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const nextIdx = (idx + (e.key === "ArrowRight" ? 1 : -1) + petTabButtons.length) % petTabButtons.length;
      petTabButtons[nextIdx].click();
      petTabButtons[nextIdx].focus();
    });
  });

  /* ---------------------------------------------------------
     4b. 走失協尋專區 (置於認養上方、犬貓混排、不分頁籤、自動輪替刷新)
     --------------------------------------------------------- */
  function renderLostPets(animate = false) {
    const list = Array.isArray(D.lostPets) ? D.lostPets : [];
    lostGrid.className = "pet-grid";
    lostGrid.innerHTML = "";
    lostDots.innerHTML = "";

    const hasMultiple = list.length > 1;
    lostPrevBtn.style.visibility = hasMultiple ? "visible" : "hidden";
    lostNextBtn.style.visibility = hasMultiple ? "visible" : "hidden";

    list.forEach((pet, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `pet-card border-${esc(pet.border)}`;
      const isFound = pet.status.includes("拾獲");
      const isCat = pet.species === "貓";
      card.innerHTML = `
        <span class="pet-thumb-wrap">
          <img src="${esc(pet.img)}" alt="${esc(pet.name)}" />
          <span class="pet-status-pill ${isFound ? "" : "is-care"}">${esc(pet.status)}</span>
        </span>
        <svg class="pet-card-paw" viewBox="0 0 64 64" aria-hidden="true"><circle cx="16" cy="24" r="6"/><circle cx="28" cy="14" r="6"/><circle cx="42" cy="15" r="6"/><circle cx="52" cy="26" r="5.5"/><path d="M33 27c-9 0-16 7-16 15 0 5.5 4.2 9.5 9.2 9.5 3.2 0 4.6-1.3 6.8-1.3s3.6 1.3 6.8 1.3c5 0 9.2-4 9.2-9.5 0-8-7-15-16-15z"/></svg>
        <div class="pet-info pet-info-desktop">
          <strong>名稱：${esc(pet.name)}<span class="species-tag ${isCat ? "is-cat" : ""}">${esc(pet.species)}</span></strong>
          <span>地區：${esc(pet.area.split("・")[0])}</span>
          <span>日期：${esc(pet.date)}</span>
          <span class="pet-status-text ${isFound ? "" : "is-care"}">狀態：${esc(pet.status)}</span>
        </div>
        <div class="pet-meta-mobile">
          <strong>${esc(pet.name)}<span class="species-tag ${isCat ? "is-cat" : ""}">${esc(pet.species)}</span></strong>
          <span>${esc(pet.area.split("・")[0])} ｜ ${esc(pet.date)}</span>
        </div>
      `;
      card.addEventListener("click", () => openLostModal(pet));
      lostGrid.appendChild(card);

      const dot = document.createElement("span");
      dot.className = `carousel-dot ${i === 0 ? "is-active" : ""}`;
      lostDots.appendChild(dot);
    });
    lostGrid.scrollLeft = 0;

    if (animate) {
      void lostGrid.offsetWidth;
      lostGrid.classList.add("is-refreshing");
    }
  }

  function advanceLost(dir = 1) {
    const list = Array.isArray(D.lostPets) ? D.lostPets : [];
    if (list.length <= 1) return;
    if (dir > 0) list.push(list.shift());
    else list.unshift(list.pop());
    renderLostPets(true);
  }

  function advancePets(dir = 1) {
    const list = D.pets[currentPetTab] || [];
    if (list.length <= 1) return;
    if (dir > 0) list.push(list.shift());
    else list.unshift(list.pop());
    renderPets(currentPetTab);
    petGrid.classList.remove("is-refreshing");
    void petGrid.offsetWidth;
    petGrid.classList.add("is-refreshing");
  }

  lostGrid.addEventListener("scroll", () => {
    const dots = lostDots.querySelectorAll(".carousel-dot");
    if (!dots.length) return;
    const idx = Math.min(dots.length - 1, Math.round(lostGrid.scrollLeft / 150));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
  });

  lostPrevBtn.addEventListener("click", () => { advanceLost(-1); restartAutoTimers(); });
  lostNextBtn.addEventListener("click", () => { advanceLost(1); restartAutoTimers(); });

  function openLostModal(pet) {
    const isFound = pet.status.includes("拾獲");
    showModal(`
      <img class="modal-hero-img" src="${esc(pet.img)}" alt="${esc(pet.name)}" />
      <span class="modal-badge ${isFound ? "" : "is-orange"}">${esc(pet.species)} · ${esc(pet.status)} · ${esc(pet.date)}</span>
      <h3 class="modal-title" id="modalTitle">${esc(pet.name)}</h3>
      <p class="modal-lead">${esc(pet.desc)}</p>
      <div class="modal-cards">
        <div class="modal-info-box is-yellow"><h4>特徵與地點</h4><p>走失／拾獲地：${esc(pet.area)}<br>特徵：${esc(pet.feature)}<br>${esc(pet.code)}（示意）</p></div>
        <div class="modal-info-box is-green"><h4>聯繫窗口</h4><p>臺中市動物之家</p><a class="modal-phone" href="tel:${esc(pet.phone)}">📞 ${esc(pet.phone)}</a></div>
      </div>
      <a class="modal-cta" href="https://www.animal.taichung.gov.tw/1521494/Lpsimplelist" target="_blank" rel="noopener noreferrer">前往官網收容動物公告查詢 ↗</a>
    `);
  }

  /* ---------------------------------------------------------
     4c. Auto-Rotation Controller (Hero + Lost + Adoption)
     --------------------------------------------------------- */
  function stopAutoTimers() {
    clearInterval(heroTimer);
    clearInterval(lostTimer);
    clearInterval(petTimer);
  }

  function restartAutoTimers() {
    stopAutoTimers();
    if (!autoPlayEnabled) return;
    heroTimer = setInterval(() => {
      if (!heroHovered && !modalBackdrop.classList.contains("is-open")) {
        renderHeroSlide(heroIdx + 1);
      }
    }, 5500);
    lostTimer = setInterval(() => {
      if (!lostHovered && !modalBackdrop.classList.contains("is-open")) {
        advanceLost(1);
      }
    }, 4800);
    petTimer = setInterval(() => {
      if (!petHovered && !modalBackdrop.classList.contains("is-open")) {
        advancePets(1);
      }
    }, 5400);
  }

  heroSection.addEventListener("mouseenter", () => { heroHovered = true; });
  heroSection.addEventListener("mouseleave", () => { heroHovered = false; });
  heroSection.addEventListener("focusin", () => { heroHovered = true; });
  heroSection.addEventListener("focusout", () => { heroHovered = false; });

  lostCarouselWrap.addEventListener("mouseenter", () => { lostHovered = true; });
  lostCarouselWrap.addEventListener("mouseleave", () => { lostHovered = false; });
  lostCarouselWrap.addEventListener("focusin", () => { lostHovered = true; });
  lostCarouselWrap.addEventListener("focusout", () => { lostHovered = false; });

  petCarouselWrap.addEventListener("mouseenter", () => { petHovered = true; });
  petCarouselWrap.addEventListener("mouseleave", () => { petHovered = false; });
  petCarouselWrap.addEventListener("focusin", () => { petHovered = true; });
  petCarouselWrap.addEventListener("focusout", () => { petHovered = false; });

  autoPlayToggleBtn.addEventListener("click", () => {
    autoPlayEnabled = !autoPlayEnabled;
    autoPlayToggleBtn.setAttribute("aria-pressed", String(!autoPlayEnabled));
    autoPlayToggleBtn.textContent = autoPlayEnabled ? "⏸ 輪播" : "▶ 輪播";
    if (marqueeBar) marqueeBar.classList.toggle("is-paused", !autoPlayEnabled);
    if (autoPlayEnabled) restartAutoTimers();
    else stopAutoTimers();
  });

  /* ---------------------------------------------------------
     4d. 網站導覽獨立頁面（參考政府網站 圖三格式）& 全站關鍵字搜尋
     --------------------------------------------------------- */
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

  sitemapBackBtn.addEventListener("click", closeSitemapPage);

  function buildSearchIndex() {
    const idx = [];
    Object.entries(D.modals || {}).forEach(([k, m]) => {
      idx.push({ type: "頁面服務", style: "green", title: m.title, snippet: m.lead, open: () => openInfoModal(m) });
    });
    (D.marqueeItems || []).forEach((a) => {
      idx.push({ type: "公告", style: "orange", title: a.text, snippet: a.body.join(" "), open: () => openAnnouncementModal(a) });
    });
    (D.news || []).forEach((n) => {
      idx.push({ type: "最新消息", style: "yellow", title: n.title, snippet: `${n.date}｜${n.summary}`, open: () => openNewsModal(n) });
    });
    ["dog", "cat"].forEach((t) => {
      (D.pets[t] || []).forEach((p) => {
        idx.push({ type: "待認養", style: "orange", title: `${p.name}（${p.park}）`, snippet: `${p.age}・${p.sex}・${p.status}｜${p.desc}`, open: () => openPetModal(p) });
      });
    });
    (Array.isArray(D.lostPets) ? D.lostPets : []).forEach((p) => {
      idx.push({ type: "走失協尋", style: "yellow", title: `${p.name}（${p.species}・${p.area}）`, snippet: `${p.status}・${p.date}｜${p.feature}`, open: () => openLostModal(p) });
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
        <input id="siteSearchInput" type="search" placeholder="輸入關鍵字（例如：認養、急難救助、南屯、小橘）" autocomplete="off" />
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
        resultsEl.innerHTML = `<p style="padding:14px;text-align:center;color:var(--ink-soft);font-size:13.5px">找不到相符的內容，試試「認養」、「后里」、「急難救助」或「走失」。</p>`;
        return;
      }
      hits.forEach((h) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-result-btn";
        btn.innerHTML = `
          <span class="sr-type is-${esc(h.style)}">${esc(h.type)}</span>
          <span class="sr-info"><strong>${esc(h.title)}</strong><span>${esc(h.snippet)}</span></span>
          <span aria-hidden="true">›</span>
        `;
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

  openSitemapBtn.addEventListener("click", openSitemapModal);
  footerSitemapBtn.addEventListener("click", openSitemapModal);
  openSearchBtn.addEventListener("click", openSearchModal);

  // Font Size Zoom (A- / A / A+)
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

  // High Contrast Toggle
  contrastToggleBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("is-high-contrast");
    contrastToggleBtn.setAttribute("aria-pressed", String(on));
  });

  /* ---------------------------------------------------------
     5. 最新消息 Cards
     --------------------------------------------------------- */
  function renderNews() {
    newsGrid.innerHTML = "";
    D.news.forEach((n) => {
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
      card.addEventListener("click", () => openNewsModal(n));
      newsGrid.appendChild(card);
    });
  }

  /* ---------------------------------------------------------
     6. Unified Modals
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

  function openAnnouncementModal(ann) {
    showModal(`
      <span class="modal-badge is-orange">${esc(ann.tag)} · ${esc(ann.date)}</span>
      <h3 class="modal-title" id="modalTitle">園區重點公告</h3>
      <div class="modal-bullets" style="list-style:none;padding-left:0">
        ${ann.body.map((p) => `<p style="margin:0 0 8px;line-height:1.65">${esc(p)}</p>`).join("")}
      </div>
      <a class="modal-cta" href="${esc(ann.url)}" target="_blank" rel="noopener noreferrer">查看官網公告全文 ↗</a>
    `);
  }

  function openPetModal(pet) {
    const isCare = pet.status !== "開放認養";
    showModal(`
      <img class="modal-hero-img" src="${esc(pet.img)}" alt="${esc(pet.name)}" />
      <span class="modal-badge ${isCare ? "is-orange" : ""}">${esc(pet.status)} · ${esc(pet.park)}</span>
      <h3 class="modal-title" id="modalTitle">${esc(pet.name)}</h3>
      <p class="modal-lead">${esc(pet.desc)}</p>
      <div class="modal-cards">
        <div class="modal-info-box is-orange"><h4>基本資料</h4><p>年齡：${esc(pet.age)}<br>性別：${esc(pet.sex)}<br>體型：${esc(pet.size)}</p></div>
        <div class="modal-info-box is-green"><h4>所在園區</h4><p>${esc(pet.park)}<br>${esc(pet.code)}<br>（原型示意資料）</p></div>
      </div>
      <a class="modal-cta" href="https://www.animal.taichung.gov.tw/1521490/Lpsimplelist" target="_blank" rel="noopener noreferrer">前往官網待認養檢索 ↗</a>
    `);
  }

  function openNewsModal(n) {
    showModal(`
      <img class="modal-hero-img" src="${esc(n.img)}" alt="${esc(n.title)}" />
      <span class="modal-badge is-${esc(n.tagStyle)}">${esc(n.tag)} · ${esc(n.date)}</span>
      <h3 class="modal-title" id="modalTitle">${esc(n.title)}</h3>
      <div style="margin-bottom:18px;font-size:14px;line-height:1.7;color:var(--ink)">
        ${n.body.map((p) => `<p style="margin:0 0 8px">${esc(p)}</p>`).join("")}
      </div>
      <a class="modal-cta" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">前往臺中市動保處官網 ↗</a>
    `);
  }

  // Wire static emergency/service modal buttons
  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => runAction("modal", btn.dataset.modal));
  });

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

  /* ---------------------------------------------------------
     7. Desktop / Mobile 390×844 Switcher (True 390×844 Ratio via Scale)
     --------------------------------------------------------- */
  function updateMobileFrameScale() {
    if (!document.body.classList.contains("mode-mobile")) {
      document.documentElement.style.removeProperty("--mobile-scale");
      return;
    }
    const availH = Math.max(360, window.innerHeight - 84);
    const availW = Math.max(260, window.innerWidth - 32);
    const scale = Math.min(1, availH / 844, availW / 390);
    document.documentElement.style.setProperty("--mobile-scale", scale.toFixed(4));
  }

  deviceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.device;
      deviceBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.body.classList.toggle("mode-mobile", mode === "mobile");
      document.body.classList.toggle("mode-desktop", mode !== "mobile");
      closeMobileMenu();
      updateMobileFrameScale();
      siteScroll.scrollTop = 0;
    });
  });

  window.addEventListener("resize", updateMobileFrameScale);

  // Boot
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("mode") === "mobile") {
    deviceBtns.forEach((b) => {
      const active = b.dataset.device === "mobile";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.body.classList.add("mode-mobile");
    document.body.classList.remove("mode-desktop");
  }
  renderNav();
  renderHeroSlide(0);
  renderMarquee();
  renderServices();
  renderLostPets(false);
  renderPets("dog");
  renderNews();
  updateMobileFrameScale();
  restartAutoTimers();
})();
