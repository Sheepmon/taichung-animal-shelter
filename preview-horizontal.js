/* =========================================================
   臺中市動物之家 — 橫向滾動測試版控制器（Option C 獨立實驗頁）
   滑鼠滾輪於第 1 頁不直向捲動、直接跳第 2 頁；支援觸控滑動與鍵盤左右鍵
   ========================================================= */

(() => {
  const D = window.V2_DATA;
  const hzTrack = document.getElementById("hzTrack");
  const panel1 = document.getElementById("hzPanel1");
  const panel2 = document.getElementById("hzPanel2");
  const desktopNav = document.getElementById("desktopNav");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileAccordion = document.getElementById("mobileAccordion");
  const mobileAccordionList = document.getElementById("mobileAccordionList");
  const newsGrid = document.getElementById("hzNewsGrid");
  const petGrid = document.getElementById("hzPetGrid");
  const lostGrid = document.getElementById("hzLostGrid");
  const heroTitle = document.getElementById("heroTitle");
  const heroCtaBtn = document.getElementById("heroCtaBtn");
  const heroDots = document.getElementById("heroDots");
  const heroPrevBtn = document.getElementById("heroPrevBtn");
  const heroNextBtn = document.getElementById("heroNextBtn");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const deviceBtns = document.querySelectorAll("[data-device]");

  let heroIdx = 0;
  let currentPetTab = "dog";
  let currentPanel = 1;
  let wheelLocked = false;
  let wheelUnlockTimer = null;
  let touchStartX = 0;
  let touchStartY = 0;

  const esc = (s) =>
    String(s)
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

  function goToPanel(num) {
    const target = num === 2 ? panel2 : panel1;
    currentPanel = num === 2 ? 2 : 1;
    lockWheel(650);
    hzTrack.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
  }

  hzTrack.addEventListener("scroll", () => {
    const mid = hzTrack.clientWidth * 0.5;
    currentPanel = hzTrack.scrollLeft >= mid ? 2 : 1;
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
      // Allow native horizontal trackpad scroll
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

  // Touch swipe up on Page 1 jumps directly to Page 2 (mirrors wheel behavior)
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
      // Block vertical rubber-band scroll on Page 1 and jump to Page 2 on upward swipe
      if (Math.abs(dy) > Math.abs(dx)) {
        e.preventDefault();
        if (!wheelLocked && dy > 36) {
          goToPanel(2);
        }
      }
    },
    { passive: false }
  );

  // Keyboard ArrowLeft / ArrowRight page switch
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMobileMenu();
      return;
    }
    if (modalBackdrop.classList.contains("is-open")) return;
    if (e.key === "ArrowRight") goToPanel(2);
    if (e.key === "ArrowLeft") goToPanel(1);
  });

  // Navigation action dispatcher
  function runAction(action, keyOrTarget) {
    closeMobileMenu();
    if (action === "scroll") {
      if (keyOrTarget === "#top" || keyOrTarget === "#news-section") goToPanel(1);
      else goToPanel(2);
    } else if (action === "link" && keyOrTarget) {
      window.location.href = keyOrTarget;
    } else if (action === "modal" && D.modals[keyOrTarget]) {
      openInfoModal(D.modals[keyOrTarget]);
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
      btn.className = `nav-link ${idx === 0 ? "is-active" : ""}`;
      btn.innerHTML = hasChildren
        ? `<span>${esc(item.label)}</span><span style="font-size:11px;opacity:.75" aria-hidden="true">▾</span>`
        : `<span>${esc(item.label)}</span>`;
      if (!hasChildren) btn.addEventListener("click", () => runAction(item.action, item.target || item.key));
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
          sBtn.addEventListener("click", () => runAction(sub.action, sub.target || sub.key));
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
      trig.innerHTML = hasChildren ? `<span>${esc(item.label)}</span><span class="acc-chevron">⌄</span>` : `<span>${esc(item.label)}</span>`;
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
    if (s.action === "scroll") goToPanel(2);
    else runAction(s.action, s.target);
  });

  // News cards (first 3 cleanly fit on Panel 1!)
  function renderNews() {
    newsGrid.innerHTML = "";
    D.news.slice(0, 3).forEach((n) => {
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
      card.addEventListener("click", () => showModal(`<img class="modal-hero-img" src="${esc(n.img)}" alt="${esc(n.title)}" /><span class="modal-badge is-${esc(n.tagStyle)}">${esc(n.tag)} · ${esc(n.date)}</span><h3 class="modal-title" id="modalTitle">${esc(n.title)}</h3><div style="margin-bottom:18px;font-size:14px;line-height:1.7">${n.body.map((p) => `<p style="margin:0 0 8px">${esc(p)}</p>`).join("")}</div><a class="modal-cta" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">前往官網 ↗</a>`));
      newsGrid.appendChild(card);
    });
  }

  // Pet cards (Panel 2)
  function renderPets(type) {
    const list = D.pets[type] || [];
    petGrid.className = `pet-grid ${list.length === 0 ? "is-empty-state" : ""}`;
    petGrid.innerHTML = "";
    if (!list.length) {
      petGrid.innerHTML = `<div class="pet-empty-card"><h3>目前暫無開放認養之其他動物</h3><p>若有兔類或其他小動物開放認養，將公告於臺中市動物保護防疫處官網。</p></div>`;
      return;
    }
    list.forEach((pet) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `pet-card border-${esc(pet.border)}`;
      const isCare = pet.status !== "開放認養";
      card.innerHTML = `
        <span class="pet-thumb-wrap"><img src="${esc(pet.img)}" alt="${esc(pet.name)}" /><span class="pet-status-pill ${isCare ? "is-care" : ""}">${esc(pet.status)}</span></span>
        <div class="pet-info pet-info-desktop"><strong>名稱：${esc(pet.name)}</strong><span>年齡：${esc(pet.age)}</span><span>性別：${esc(pet.sex)}</span><span class="pet-status-text ${isCare ? "is-care" : ""}">認養狀態：${esc(pet.status)}</span></div>
        <div class="pet-meta-mobile"><strong>${esc(pet.name)} ${esc(pet.sexShort)}</strong><span>約 ${esc(pet.age)} ｜ ${esc(pet.size)}</span></div>
      `;
      card.addEventListener("click", () => showModal(`<img class="modal-hero-img" src="${esc(pet.img)}" alt="${esc(pet.name)}" /><span class="modal-badge ${isCare ? "is-orange" : ""}">${esc(pet.status)} · ${esc(pet.park)}</span><h3 class="modal-title" id="modalTitle">${esc(pet.name)}</h3><p class="modal-lead">${esc(pet.desc)}</p>`));
      petGrid.appendChild(card);
    });
  }

  document.querySelectorAll("[data-pet-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-pet-tab]").forEach((t) => {
        const act = t === tab;
        t.classList.toggle("is-active", act);
        t.setAttribute("aria-selected", String(act));
      });
      currentPetTab = tab.dataset.petTab;
      renderPets(currentPetTab);
    });
  });

  // Lost cards (Panel 2)
  function renderLost() {
    lostGrid.innerHTML = "";
    D.lostPets.slice(0, 4).forEach((pet) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `pet-card border-${esc(pet.border)}`;
      const isFound = pet.status.includes("拾獲");
      const isCat = pet.species === "貓";
      card.innerHTML = `
        <span class="pet-thumb-wrap"><img src="${esc(pet.img)}" alt="${esc(pet.name)}" /><span class="pet-status-pill ${isFound ? "" : "is-care"}">${esc(pet.status)}</span></span>
        <div class="pet-info pet-info-desktop"><strong>名稱：${esc(pet.name)}<span class="species-tag ${isCat ? "is-cat" : ""}">${esc(pet.species)}</span></strong><span>地區：${esc(pet.area.split("・")[0])}</span><span>日期：${esc(pet.date)}</span><span class="pet-status-text ${isFound ? "" : "is-care"}">狀態：${esc(pet.status)}</span></div>
        <div class="pet-meta-mobile"><strong>${esc(pet.name)}<span class="species-tag ${isCat ? "is-cat" : ""}">${esc(pet.species)}</span></strong><span>${esc(pet.area.split("・")[0])} ｜ ${esc(pet.date)}</span></div>
      `;
      card.addEventListener("click", () => showModal(`<img class="modal-hero-img" src="${esc(pet.img)}" alt="${esc(pet.name)}" /><span class="modal-badge ${isFound ? "" : "is-orange"}">${esc(pet.species)} · ${esc(pet.status)} · ${esc(pet.date)}</span><h3 class="modal-title" id="modalTitle">${esc(pet.name)}</h3><p class="modal-lead">${esc(pet.desc)}</p>`));
      lostGrid.appendChild(card);
    });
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
  function openInfoModal(m) {
    const cardsHtml = (m.cards || []).map((c) => `<div class="modal-info-box is-${esc(c.accent || "green")}"><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p>${c.phone ? `<a class="modal-phone" href="tel:${esc(c.phone)}">📞 ${esc(c.phone)}</a>` : ""}</div>`).join("");
    const bulletsHtml = (m.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("");
    showModal(`<span class="modal-badge is-${esc(m.badgeStyle)}">${esc(m.badge)}</span><h3 class="modal-title" id="modalTitle">${esc(m.title)}</h3><p class="modal-lead">${esc(m.lead)}</p>${cardsHtml ? `<div class="modal-cards">${cardsHtml}</div>` : ""}${bulletsHtml ? `<ul class="modal-bullets">${bulletsHtml}</ul>` : ""}<a class="modal-cta" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">前往官網 ↗</a>`);
  }

  document.querySelectorAll("[data-modal]").forEach((btn) => btn.addEventListener("click", () => runAction("modal", btn.dataset.modal)));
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
    });
  });
  window.addEventListener("resize", updateMobileFrameScale);

  // Boot
  renderNav();
  renderHero(0);
  renderNews();
  renderPets("dog");
  renderLost();
  updateMobileFrameScale();
})();
