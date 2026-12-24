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
  const newsPrevBtn = document.getElementById("newsPrevBtn");
  const newsNextBtn = document.getElementById("newsNextBtn");

  let heroIdx = 0;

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
    } else if (action === "modal" && D.modals[keyOrTarget]) {
      openInfoModal(D.modals[keyOrTarget]);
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
        ? `<span>${esc(item.label)}</span><span style="font-size:11px;opacity:.7">▾</span>`
        : `<span>${esc(item.label)}</span>`;

      if (!hasChildren) {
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
          sBtn.innerHTML = `<span>${esc(sub.label)}</span><span style="opacity:.45">›</span>`;
          sBtn.addEventListener("click", () => runAction(sub.action, sub.target || sub.key));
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
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", String(i === heroIdx));
      dot.setAttribute("aria-label", sl.title);
      dot.addEventListener("click", () => renderHeroSlide(i));
      heroDots.appendChild(dot);
    });
  }

  heroPrevBtn.addEventListener("click", () => renderHeroSlide(heroIdx - 1));
  heroNextBtn.addEventListener("click", () => renderHeroSlide(heroIdx + 1));
  heroCtaBtn.addEventListener("click", () => {
    const s = D.heroSlides[heroIdx];
    if (s) runAction(s.action, s.target);
  });

  /* ---------------------------------------------------------
     2b. Marquee Announcement Banner (duplicated track for seamless loop)
     --------------------------------------------------------- */
  function renderMarquee() {
    const items = [...D.marqueeItems, ...D.marqueeItems];
    marqueeTrack.innerHTML = "";
    items.forEach((ann) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "marquee-item";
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
      btn.addEventListener("click", () => runAction("modal", svc.id));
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
      list.unshift(list.pop());
      renderPets(currentPetTab);
    }
  });
  petNextBtn.addEventListener("click", () => {
    const list = D.pets[currentPetTab] || [];
    if (list.length <= 1) return;
    const maxScroll = petGrid.scrollWidth - petGrid.clientWidth - 8;
    if (maxScroll > 10 && petGrid.scrollLeft < maxScroll) {
      petGrid.scrollBy({ left: 290, behavior: "smooth" });
    } else {
      list.push(list.shift());
      renderPets(currentPetTab);
    }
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

  document.querySelectorAll("[data-pet-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-pet-tab]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      currentPetTab = tab.dataset.petTab;
      renderPets(currentPetTab);
    });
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
    modalContent.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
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
      closeMobileMenu();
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
  renderNav();
  renderHeroSlide(0);
  renderMarquee();
  renderServices();
  renderPets("dog");
  renderNews();
  updateMobileFrameScale();
})();
