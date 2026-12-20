/**
 * Main Interactive Controller
 * Handles bilingual EN/TE rendering, filters, accessible modals, WhatsApp form, and scroll effects.
 */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  const DATA = window.SITE_DATA;
  const STORAGE_KEY = "gpkg_site_lang";

  let currentLang = localStorage.getItem(STORAGE_KEY) || CFG.defaultLang || "en";
  if (currentLang !== "en" && currentLang !== "te") currentLang = "en";
  let currentFilter = "all";
  let lastFocusedEl = null;

  // Inline SVG icons
  const ICONS = {
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    chart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    users: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    chat: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    alert: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Apply configured social links & portrait photo
  function applyConfig() {
    const waUrl = `https://wa.me/${CFG.links.whatsappNumber}?text=${encodeURIComponent("Namaste Gurram Pavan Kumar Goud garu, I visited your website and would like to connect.")}`;
    document.querySelectorAll("[data-link='whatsapp']").forEach(a => a.href = waUrl);
    document.querySelectorAll("[data-link='instagram']").forEach(a => a.href = CFG.links.instagram);
    document.querySelectorAll("[data-link='facebook']").forEach(a => a.href = CFG.links.facebook);

    const waSub = el("wa-display-sub");
    if (waSub) waSub.textContent = CFG.links.whatsappDisplay;
    const igSub = el("ig-display-sub");
    if (igSub) igSub.textContent = CFG.links.instagramHandle;
    const fbSub = el("fb-display-sub");
    if (fbSub) fbSub.textContent = CFG.links.facebookLabel;

    const yearEl = el("footer-year");
    if (yearEl) yearEl.textContent = CFG.year;

    // Optional portrait photo
    const portraitInner = el("portrait-inner");
    const crest = el("portrait-crest");
    if (CFG.photoUrl && portraitInner) {
      const img = document.createElement("img");
      img.src = CFG.photoUrl;
      img.alt = CFG.nameEn;
      img.onerror = function () {
        img.remove();
        if (crest) crest.style.display = "flex";
      };
      img.onload = function () {
        if (crest) crest.style.display = "none";
      };
      portraitInner.appendChild(img);
    }
  }

  function renderUI() {
    const t = DATA.ui[currentLang];
    document.documentElement.lang = currentLang;
    document.title = currentLang === "te"
      ? `${CFG.nameTe} | ప్రజా నాయకత్వం & దార్శనికత`
      : `${CFG.nameEn} | Public Leadership & Vision`;

    // Brand names & monogram
    const fullName = currentLang === "te" ? CFG.nameTe : CFG.nameEn;
    const loc = currentLang === "te" ? CFG.locationTe : CFG.locationEn;
    const mono = currentLang === "te" ? CFG.shortMonogramTe : CFG.shortMonogramEn;

    document.querySelectorAll("[data-cfg='fullName']").forEach(n => n.textContent = fullName);
    document.querySelectorAll("[data-cfg='location']").forEach(n => n.textContent = loc);
    document.querySelectorAll("[data-cfg='monogram']").forEach(n => n.textContent = mono);

    // Language toggle label
    const langBtn = el("lang-toggle");
    if (langBtn) {
      langBtn.textContent = currentLang === "en" ? "తెలుగు" : "English";
      langBtn.setAttribute("aria-label", t.langSwitchAria);
    }

    // Simple text bindings
    document.querySelectorAll("[data-i18n]").forEach(node => {
      const path = node.getAttribute("data-i18n").split(".");
      let val = t;
      for (const k of path) {
        if (val && Object.prototype.hasOwnProperty.call(val, k)) val = val[k];
        else { val = null; break; }
      }
      if (typeof val === "string") node.textContent = val;
    });

    // Placeholder bindings
    document.querySelectorAll("[data-i18n-placeholder]").forEach(node => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (typeof t[key] === "string") node.setAttribute("placeholder", t[key]);
    });

    // Marquee (duplicated for seamless loop)
    const marqueeTrack = el("marquee-track");
    if (marqueeTrack) {
      const doubled = [...t.marqueeItems, ...t.marqueeItems];
      marqueeTrack.innerHTML = doubled
        .map(item => `<span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span>${escapeHtml(item)}</span>`)
        .join("");
    }

    // Stats strip
    const statsGrid = el("stats-grid");
    if (statsGrid) {
      statsGrid.innerHTML = t.stats.map(s => `
        <article class="stat-card reveal visible">
          <div class="stat-value"><span class="count-num" data-target="${escapeHtml(s.value)}">${escapeHtml(s.value)}</span>${escapeHtml(s.suffix)}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
          <div class="stat-sub">${escapeHtml(s.sub)}</div>
        </article>
      `).join("");
    }

    // About Pillars
    const aboutPillars = el("about-pillars");
    if (aboutPillars) {
      aboutPillars.innerHTML = t.aboutPillars.map(p => `
        <article class="pillar-mini">
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.text)}</p>
        </article>
      `).join("");
    }

    // Timeline
    const timeline = el("timeline-list");
    if (timeline) {
      timeline.innerHTML = t.timeline.map(item => `
        <article class="timeline-item">
          <div class="timeline-meta">
            <span class="pill pill--gold">${escapeHtml(item.period)}</span>
            <span class="timeline-scope">${escapeHtml(item.scope)}</span>
          </div>
          <h3>${escapeHtml(item.role)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </article>
      `).join("");
    }

    // Core Competencies (Skills)
    const skillsGrid = el("skills-grid");
    if (skillsGrid) {
      skillsGrid.innerHTML = t.skills.map((s, idx) => `
        <article class="skill-card">
          <div class="skill-index">0${idx + 1}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
        </article>
      `).join("");
    }

    // Tech & Politics Pillars
    const pillarsGrid = el("pillars-grid");
    if (pillarsGrid) {
      pillarsGrid.innerHTML = DATA.pillars.map(p => {
        const c = p[currentLang];
        return `
          <article class="tech-pillar-card">
            <div class="icon-box" aria-hidden="true">${ICONS[p.icon] || ICONS.shield}</div>
            <h3>${escapeHtml(c.title)}</h3>
            <p>${escapeHtml(c.desc)}</p>
          </article>
        `;
      }).join("");
    }

    // Comparison Table
    const compareHead = el("compare-thead");
    const compareBody = el("compare-tbody");
    if (compareHead && compareBody) {
      compareHead.innerHTML = `<tr>${t.compareHeaders.map(h => `<th scope="col">${escapeHtml(h)}</th>`).join("")}</tr>`;
      compareBody.innerHTML = t.compareRows.map(row => `
        <tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>
      `).join("");
    }

    // Filter Labels & Leaders Grid
    renderLeaders();

    // Community Bento Grid
    const bentoGrid = el("bento-grid");
    if (bentoGrid) {
      bentoGrid.innerHTML = DATA.community.map(card => {
        const isWide = card.span === "wide";
        const tag = currentLang === "te" ? card.tagTe : card.tagEn;
        const title = currentLang === "te" ? card.titleTe : card.titleEn;
        const summary = currentLang === "te" ? card.summaryTe : card.summaryEn;
        return `
          <article class="bento-card ${isWide ? "bento-card--wide" : ""}">
            <span class="pill pill--gold" style="align-self:flex-start">${escapeHtml(tag)}</span>
            <h3>${escapeHtml(title)}</h3>
            <p>${escapeHtml(summary)}</p>
            <button type="button" class="bento-link" data-community-id="${escapeHtml(card.id)}">
              ${escapeHtml(t.communityMore)} ${ICONS.arrowRight}
            </button>
          </article>
        `;
      }).join("");

      bentoGrid.querySelectorAll("[data-community-id]").forEach(btn => {
        btn.addEventListener("click", () => openCommunityModal(btn.getAttribute("data-community-id"), btn));
      });
    }

    // WhatsApp Form Topic Options
    const topicSelect = el("wa-topic");
    if (topicSelect) {
      topicSelect.innerHTML = t.formTopics.map(topic => `<option value="${escapeHtml(topic)}">${escapeHtml(topic)}</option>`).join("");
    }
  }

  function renderLeaders() {
    const t = DATA.ui[currentLang];
    const grid = el("leaders-grid");
    if (!grid) return;

    const filtered = currentFilter === "all"
      ? DATA.leaders
      : DATA.leaders.filter(l => l.category === currentFilter);

    grid.innerHTML = filtered.map(leader => {
      const name = currentLang === "te" ? leader.nameTe : leader.nameEn;
      const region = currentLang === "te" ? leader.regionTe : leader.regionEn;
      const role = currentLang === "te" ? leader.roleTe : leader.roleEn;
      const tag = currentLang === "te" ? leader.tagTe : leader.tagEn;
      const impact = currentLang === "te" ? leader.impactTe : leader.impactEn;
      return `
        <article class="leader-card">
          <div class="leader-top">
            <div class="leader-avatar" aria-hidden="true">${escapeHtml(leader.initials)}</div>
            <div>
              <div class="leader-region">${escapeHtml(region)}</div>
              <h3 class="leader-name">${escapeHtml(name)}</h3>
            </div>
          </div>
          <div><span class="pill">${escapeHtml(tag)}</span></div>
          <p class="leader-role">${escapeHtml(role)}</p>
          <p class="leader-snippet">${escapeHtml(impact)}</p>
          <button type="button" class="leader-action" data-leader-id="${escapeHtml(leader.id)}">
            ${escapeHtml(t.viewProfile)} ${ICONS.arrowRight}
          </button>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-leader-id]").forEach(btn => {
      btn.addEventListener("click", () => openLeaderModal(btn.getAttribute("data-leader-id"), btn));
    });
  }

  // Modal helpers
  function openModal(html, triggerEl) {
    lastFocusedEl = triggerEl || document.activeElement;
    const backdrop = el("detail-modal");
    const content = el("modal-content");
    if (!backdrop || !content) return;
    content.innerHTML = html;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = el("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const backdrop = el("detail-modal");
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openLeaderModal(id, triggerEl) {
    const leader = DATA.leaders.find(l => l.id === id);
    if (!leader) return;
    const t = DATA.ui[currentLang];
    const name = currentLang === "te" ? leader.nameTe : leader.nameEn;
    const region = currentLang === "te" ? leader.regionTe : leader.regionEn;
    const role = currentLang === "te" ? leader.roleTe : leader.roleEn;
    const bg = currentLang === "te" ? leader.bgTe : leader.bgEn;
    const impact = currentLang === "te" ? leader.impactTe : leader.impactEn;
    const lesson = currentLang === "te" ? leader.lessonTe : leader.lessonEn;

    openModal(`
      <span class="pill pill--gold">${escapeHtml(region)}</span>
      <h3 class="modal-title" id="modal-title">${escapeHtml(name)}</h3>
      <p class="modal-subtitle">${escapeHtml(t.modalRoleLabel)}: ${escapeHtml(role)}</p>
      <div class="modal-block">
        <h4>${escapeHtml(t.modalBackground)}</h4>
        <p>${escapeHtml(bg)}</p>
      </div>
      <div class="modal-block">
        <h4>${escapeHtml(t.modalImpact)}</h4>
        <p>${escapeHtml(impact)}</p>
      </div>
      <div class="modal-block">
        <h4>${escapeHtml(t.modalLesson)}</h4>
        <p><strong>${escapeHtml(lesson)}</strong></p>
      </div>
    `, triggerEl);
  }

  function openCommunityModal(id, triggerEl) {
    const card = DATA.community.find(c => c.id === id);
    if (!card) return;
    const tag = currentLang === "te" ? card.tagTe : card.tagEn;
    const title = currentLang === "te" ? card.titleTe : card.titleEn;
    const summary = currentLang === "te" ? card.summaryTe : card.summaryEn;
    const items = currentLang === "te" ? card.detailsTe : card.detailsEn;

    openModal(`
      <span class="pill pill--gold">${escapeHtml(tag)}</span>
      <h3 class="modal-title" id="modal-title">${escapeHtml(title)}</h3>
      <p class="modal-subtitle">${escapeHtml(summary)}</p>
      <div class="modal-block">
        <ul>${items.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
      </div>
    `, triggerEl);
  }

  function showToast(message) {
    const toast = el("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Event listeners
  function bindEvents() {
    // Language toggle
    const langBtn = el("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "te" : "en";
        localStorage.setItem(STORAGE_KEY, currentLang);
        renderUI();
      });
    }

    // Mobile drawer
    const menuBtn = el("menu-btn");
    const mobileNav = el("mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      mobileNav.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
          mobileNav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Leader filters
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.getAttribute("data-filter") || "all";
        renderLeaders();
      });
    });

    // Modal closing
    const backdrop = el("detail-modal");
    const closeBtn = el("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Copy website link
    const copyBtn = el("copy-link-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const url = window.location.href;
        try {
          await navigator.clipboard.writeText(url);
        } catch (_) {
          const tmp = document.createElement("input");
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          tmp.remove();
        }
        showToast(DATA.ui[currentLang].copySuccess);
      });
    }

    // WhatsApp message form
    const waForm = el("wa-form");
    if (waForm) {
      waForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = (el("wa-name").value || "").trim();
        const topic = (el("wa-topic").value || "").trim();
        const msg = (el("wa-msg").value || "").trim();
        const text = currentLang === "te"
          ? `నమస్కారం పవన్ కుమార్ గౌడ్ గారు,\n\nపేరు: ${name}\nఅంశం: ${topic}\nసందేశం: ${msg}`
          : `Namaste Gurram Pavan Kumar Goud garu,\n\nName: ${name}\nTopic: ${topic}\nMessage: ${msg}`;
        window.open(`https://wa.me/${CFG.links.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      });
    }

    // Header scroll state & gentle parallax
    const header = el("site-header");
    const rays = el("hero-rays");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("scrolled", y > 40);
      if (rays && !reducedMotion && y < 900) {
        rays.style.transform = `translateY(${y * 0.12}px)`;
      }
    }, { passive: true });

    // Scroll reveal observer
    if ("IntersectionObserver" in window && !reducedMotion) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach(node => observer.observe(node));
    } else {
      document.querySelectorAll(".reveal").forEach(node => node.classList.add("visible"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    renderUI();
    bindEvents();
  });
})();
