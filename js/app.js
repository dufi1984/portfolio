/**
 * PORTFÓLIÓ ALKALMAZÁS - NYELVVÁLTÓ (EN/HU), INTRO SNAPSHOT & ANIMÁLT VODAFONE SHOWCASE
 */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  const I = window.ICONS;
  let currentLang = localStorage.getItem("portfolio_lang") || "en";
  if (currentLang !== "en" && currentLang !== "hu") currentLang = "en";

  let vfMode = "mobile"; // "mobile" | "wireframe"
  let vfHeaderVariant = 0; // 0: Usage overview tabs, 1: Usage details + overlap bar, 2: Account pill + All/Data/Calls/Rings
  let vfInnerTab = "all"; // "all" | "data" | "calls" | "rings"
  let vfObserver = null;
  const enterpriseActiveTab = {}; // { [caseId]: tabId }

  function getNested(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
  }

  function renderStaticI18n() {
    const dict = DATA.ui[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getNested(dict, el.dataset.i18n);
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderIntroSnapshot() {
    const list = document.getElementById("intro-snapshot-list");
    if (!list) return;
    const rows = DATA.ui[currentLang].intro.snapshot || [];
    list.innerHTML = rows
      .map(
        (r) => `
        <div class="snapshot-row">
          <dt>${r.label}</dt>
          <dd>${r.value}</dd>
        </div>
      `
      )
      .join("");
  }

  function renderEnterpriseCases() {
    const container = document.getElementById("enterprise-cases");
    if (!container || !DATA.enterpriseCases) return;
    const viewBehanceText = DATA.ui[currentLang].sections.viewBehance;
    const zoomLabel = DATA.ui[currentLang].sections.zoomLabel;

    container.innerHTML = DATA.enterpriseCases
      .map((item) => {
        const copy = item[currentLang];
        const activeId = enterpriseActiveTab[item.id] || copy.tabs[0].id;
        const activeTab = copy.tabs.find((t) => t.id === activeId) || copy.tabs[0];

        const linkHtml = item.behanceUrl
          ? `<a class="text-link" href="${item.behanceUrl}" target="_blank" rel="noopener noreferrer">${viewBehanceText} ↗</a>`
          : "";

        return `
          <article class="flagship-case enterprise-case" id="${item.id}">
            <div class="case-topbar">
              <div class="case-index-group">
                <span class="mono-index">${item.number}</span>
                <span class="pill-accent">${copy.badge}</span>
              </div>
              ${linkHtml}
            </div>

            <div class="flagship-intro-grid">
              <div>
                <h3 class="case-title">${copy.title}</h3>
                <p class="case-meta-line">${copy.meta}</p>
              </div>
              <p class="case-lead">${copy.lead}</p>
            </div>

            <div class="research-strip-card">
              <div class="research-meta-strip">
                ${copy.strip
                  .map(
                    (s) => `
                  <dl class="research-meta-item" style="margin:0;">
                    <dt>${s.label}</dt>
                    <dd>${s.value}</dd>
                  </dl>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="ec-showcase">
              <div class="ec-tabs" role="tablist" aria-label="${copy.title}">
                ${copy.tabs
                  .map(
                    (tab) => `
                  <button
                    type="button"
                    role="tab"
                    class="ec-tab-btn ${tab.id === activeTab.id ? "is-active" : ""}"
                    aria-selected="${tab.id === activeTab.id}"
                    data-ec-case="${item.id}"
                    data-ec-tab="${tab.id}"
                  >
                    ${tab.label}
                  </button>
                `
                  )
                  .join("")}
              </div>

              <div class="ec-stage ec-stage--${activeTab.layout}">
                ${activeTab.screens
                  .map(
                    (scr) => `
                  <figure class="ec-screen-fig">
                    <button
                      type="button"
                      class="ec-screen-trigger"
                      data-zoom-src="${scr.src}"
                      data-zoom-caption="${scr.caption}"
                      aria-label="${zoomLabel}: ${scr.caption}"
                    >
                      <img src="${scr.src}" alt="${scr.caption}" loading="lazy" />
                      <span class="ec-zoom-badge" aria-hidden="true">${I.expand}</span>
                    </button>
                    <figcaption class="ec-screen-caption">${scr.caption}</figcaption>
                  </figure>
                `
                  )
                  .join("")}
              </div>

              <div class="ec-highlights">
                ${activeTab.highlights
                  .map(
                    (hl) => `
                  <div class="ec-hl-card">
                    <h4>${hl.title}</h4>
                    <p>${hl.text}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll("[data-ec-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        enterpriseActiveTab[btn.dataset.ecCase] = btn.dataset.ecTab;
        renderEnterpriseCases();
      });
    });

    container.querySelectorAll("[data-zoom-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(btn.dataset.zoomSrc, btn.dataset.zoomCaption);
      });
    });
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("ui-lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close-btn");
    if (!lb || !img) return;
    img.src = src;
    img.alt = caption || "";
    if (cap) cap.textContent = caption || "";
    if (closeBtn) {
      closeBtn.innerHTML = I.close;
      closeBtn.setAttribute("aria-label", DATA.ui[currentLang].sections.closePreview || "Close preview");
    }
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById("ui-lightbox");
    if (!lb || !lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function bindLightbox() {
    const lb = document.getElementById("ui-lightbox");
    if (!lb) return;
    lb.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  function renderFlagshipMeta() {
    const isHu = currentLang === "hu";
    const titleEl = document.getElementById("flagship-title");
    const metaEl = document.getElementById("flagship-meta");
    const overviewEl = document.getElementById("flagship-overview");

    if (titleEl) {
      titleEl.textContent = isHu
        ? "SzuperSzaki - szakemberkereső alkalmazás"
        : "SzuperSzaki - Specialist Finder";
    }
    if (metaEl) {
      metaEl.textContent = isHu
        ? "Product design / UX kutatás / Mobil UI és interaktív prototípus"
        : "Product design / UX research / Mobile UI & interactive prototype";
    }
    if (overviewEl) {
      overviewEl.textContent = isHu
        ? "A kutatás szerint 5 perc után feladjuk az online szakemberkeresést, a legtöbb csalódás pedig a hiányzó márka- vagy áregyezésből adódik. A SzuperSzaki gyors AI hibafelismeréssel, márkaszűréssel és 2 órás közvetítéssel oldja meg ezt."
        : "Users abandon online tradesperson searches after 5 minutes, and mismatches happen when specialists do not service the specific appliance brand. SzuperSzaki pairs instant AI triage with brand-specific filters, 2-hour dispatch, and verified reviews.";
    }

    const researchStrip = document.getElementById("szaki-research-strip");
    if (researchStrip && DATA.ui[currentLang].caseStudy.researchStrip) {
      researchStrip.innerHTML = DATA.ui[currentLang].caseStudy.researchStrip
        .map(
          (item) => `
          <dl class="research-meta-item" style="margin:0;">
            <dt>${item.label}</dt>
            <dd>${item.value}</dd>
          </dl>
        `
        )
        .join("");
    }
  }

  /**
   * VODAFONE ANIMATED RING CHARTS, BILLING BAR & COUNT-UP NUMBERS
   */
  function animateVodafoneRings() {
    const rings = document.querySelectorAll(".vf-anim-ring");
    const counters = document.querySelectorAll(".vf-count-val");
    const billingBar = document.querySelector(".vf-billing-bar-fill");

    if (billingBar) {
      billingBar.style.transition = "none";
      billingBar.style.width = "0%";
      requestAnimationFrame(() => {
        billingBar.style.transition = "width 1s cubic-bezier(0.22, 1, 0.36, 1)";
        billingBar.style.width = billingBar.dataset.width || "67%";
      });
    }

    if (!rings.length && !counters.length) return;

    const duration = 1100;
    const startTime = performance.now();

    rings.forEach((circle) => {
      const r = parseFloat(circle.getAttribute("r") || "24");
      const c = 2 * Math.PI * r;
      circle.dataset.circ = String(c);
      circle.style.strokeDasharray = `${c}`;
      circle.style.strokeDashoffset = `${c}`;
    });

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);

      rings.forEach((circle) => {
        const c = parseFloat(circle.dataset.circ || "150.8");
        const targetPct = parseFloat(circle.dataset.pct || "0");
        circle.style.strokeDashoffset = `${c * (1 - (targetPct / 100) * eased)}`;
      });

      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";
        el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      });

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  }

  function setupVodafoneObserver() {
    if (vfObserver) {
      vfObserver.disconnect();
      vfObserver = null;
    }
    const target = document.getElementById("vf-animated-phone");
    if (!target) return;

    if ("IntersectionObserver" in window) {
      vfObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateVodafoneRings();
              if (vfObserver) vfObserver.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      vfObserver.observe(target);
    } else {
      animateVodafoneRings();
    }
  }

  function renderVodafoneInnerBody() {
    const c24 = (2 * Math.PI * 24).toFixed(2);
    const c52 = (2 * Math.PI * 52).toFixed(2);

    if (vfInnerTab === "data") {
      return `
        <div class="vf-mini-card">
          <div class="vf-big-donut-wrap">
            <div style="text-align:center;">
              <div style="font-weight:700;font-size:0.78rem;">1 GB Shared</div>
              <div style="font-size:0.68rem;color:#6B7280;">+36 20 367 7583</div>
            </div>
            <div class="vf-big-svg-box">
              <svg class="vf-big-svg" viewBox="0 0 132 132">
                <circle class="vf-ring-track" cx="66" cy="66" r="52" stroke-width="10"></circle>
                <circle class="vf-ring-progress vf-anim-ring" cx="66" cy="66" r="52" stroke-width="10" data-pct="83.8" stroke-dasharray="${c52}" stroke-dashoffset="${c52}"></circle>
              </svg>
              <div class="vf-big-center">
                <span class="vf-big-num vf-count-val" data-target="5.87" data-decimals="2">0.00</span>
                <span class="vf-big-sub">/ 7 GB</span>
              </div>
            </div>
            <div class="vf-legend-list">
              <div class="vf-legend-row">
                <span class="vf-legend-left"><span class="vf-legend-bar" style="background:#F03E1A;"></span>+36 20 367 7583</span>
                <span>1.13 GB</span>
              </div>
              <div class="vf-legend-row">
                <span class="vf-legend-left"><span class="vf-legend-bar" style="background:#2563EB;"></span>1 other device(s)</span>
                <span>0.20 GB</span>
              </div>
            </div>
          </div>
          <div class="vf-cta-wrap"><span class="vf-cta-btn">Get more data</span></div>
        </div>
      `;
    }

    if (vfInnerTab === "calls") {
      const c42 = (2 * Math.PI * 42).toFixed(2);
      return `
        <div class="vf-mini-card">
          <div class="vf-big-donut-wrap" style="gap:0.85rem;">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;width:100%;">
              <div style="text-align:center;">
                <div style="font-size:0.7rem;font-weight:700;margin-bottom:0.35rem;">Domestic</div>
                <div class="vf-big-svg-box" style="width:104px;height:104px;margin:0 auto;">
                  <svg class="vf-big-svg" style="width:104px;height:104px;" viewBox="0 0 104 104">
                    <circle class="vf-ring-track" cx="52" cy="52" r="42" stroke-width="8"></circle>
                    <circle class="vf-ring-progress vf-anim-ring" cx="52" cy="52" r="42" stroke-width="8" style="stroke:#7C3AED;" data-pct="100" stroke-dasharray="${c42}" stroke-dashoffset="${c42}"></circle>
                  </svg>
                  <div class="vf-big-center">
                    <span class="vf-big-num vf-count-val" style="font-size:1.15rem;" data-target="129" data-decimals="0">0</span>
                    <span class="vf-big-sub">/ Unlimited</span>
                  </div>
                </div>
              </div>
              <div style="text-align:center;">
                <div style="font-size:0.7rem;font-weight:700;margin-bottom:0.35rem;">International</div>
                <div class="vf-big-svg-box" style="width:104px;height:104px;margin:0 auto;">
                  <svg class="vf-big-svg" style="width:104px;height:104px;" viewBox="0 0 104 104">
                    <circle class="vf-ring-track" cx="52" cy="52" r="42" stroke-width="8"></circle>
                    <circle class="vf-ring-progress vf-anim-ring" cx="52" cy="52" r="42" stroke-width="8" data-pct="47.5" stroke-dasharray="${c42}" stroke-dashoffset="${c42}"></circle>
                  </svg>
                  <div class="vf-big-center">
                    <span class="vf-big-num vf-count-val" style="font-size:1.15rem;" data-target="57" data-decimals="0">0</span>
                    <span class="vf-big-sub">/ 120 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="vf-cta-wrap"><span class="vf-cta-btn">Get more data</span></div>
        </div>
      `;
    }

    if (vfInnerTab === "rings") {
      const c54 = (2 * Math.PI * 54).toFixed(2);
      const c40 = (2 * Math.PI * 40).toFixed(2);
      const c26 = (2 * Math.PI * 26).toFixed(2);
      return `
        <div class="vf-mini-card">
          <div class="vf-big-donut-wrap">
            <div class="vf-big-svg-box">
              <svg class="vf-big-svg" viewBox="0 0 132 132">
                <circle class="vf-ring-track" cx="66" cy="66" r="54" stroke-width="9"></circle>
                <circle class="vf-ring-progress vf-anim-ring" cx="66" cy="66" r="54" stroke-width="9" style="stroke:#F03E1A;" data-pct="73.4" stroke-dasharray="${c54}" stroke-dashoffset="${c54}"></circle>
                <circle class="vf-ring-track" cx="66" cy="66" r="40" stroke-width="9"></circle>
                <circle class="vf-ring-progress vf-anim-ring" cx="66" cy="66" r="40" stroke-width="9" style="stroke:#2563EB;" data-pct="41.8" stroke-dasharray="${c40}" stroke-dashoffset="${c40}"></circle>
                <circle class="vf-ring-track" cx="66" cy="66" r="26" stroke-width="9"></circle>
                <circle class="vf-ring-progress vf-anim-ring" cx="66" cy="66" r="26" stroke-width="9" style="stroke:#16A34A;" data-pct="96" stroke-dasharray="${c26}" stroke-dashoffset="${c26}"></circle>
              </svg>
            </div>
            <div class="vf-legend-list">
              <div class="vf-legend-row">
                <span class="vf-legend-left"><span class="vf-legend-bar" style="background:#F03E1A;"></span>Data</span>
                <span><strong class="vf-count-val" data-target="5.87" data-decimals="2">0.00</strong> / 8.00 GB</span>
              </div>
              <div class="vf-legend-row">
                <span class="vf-legend-left"><span class="vf-legend-bar" style="background:#2563EB;"></span>Calls</span>
                <span><strong class="vf-count-val" data-target="167" data-decimals="0">0</strong> / 400 min</span>
              </div>
              <div class="vf-legend-row">
                <span class="vf-legend-left"><span class="vf-legend-bar" style="background:#16A34A;"></span>SMS</span>
                <span><strong class="vf-count-val" data-target="49" data-decimals="0">0</strong> / 50 text</span>
              </div>
            </div>
          </div>
          <div class="vf-cta-wrap"><span class="vf-cta-btn">Get more data</span></div>
        </div>
      `;
    }

    // Default: "all" (faithful 3 stacked animated rings matching uploaded screens 1-3)
    return `
      <div class="vf-mini-card">
        <div class="vf-ring-list">
          <div class="vf-ring-row">
            <div class="vf-ring-svg-wrap">
              <svg class="vf-ring-svg" viewBox="0 0 56 56">
                <circle class="vf-ring-track" cx="28" cy="28" r="24"></circle>
                <circle class="vf-ring-progress vf-anim-ring" cx="28" cy="28" r="24" data-pct="73.4" stroke-dasharray="${c24}" stroke-dashoffset="${c24}"></circle>
              </svg>
              <span class="vf-ring-icon">${I.dataArrows}</span>
            </div>
            <div class="vf-ring-info">
              <div class="vf-ring-label">Data</div>
              <div class="vf-ring-value"><span class="vf-count-val" data-target="5.87" data-decimals="2" data-suffix=" GB">0.00 GB</span> <small>/ 8 GB</small></div>
              <div class="vf-ring-used">1.33 GB used</div>
            </div>
          </div>

          <div class="vf-ring-row">
            <div class="vf-ring-svg-wrap">
              <svg class="vf-ring-svg" viewBox="0 0 56 56">
                <circle class="vf-ring-track" cx="28" cy="28" r="24"></circle>
                <circle class="vf-ring-progress vf-anim-ring" cx="28" cy="28" r="24" data-pct="41.8" stroke-dasharray="${c24}" stroke-dashoffset="${c24}"></circle>
              </svg>
              <span class="vf-ring-icon">${I.phone}</span>
            </div>
            <div class="vf-ring-info">
              <div class="vf-ring-label">Calls</div>
              <div class="vf-ring-value"><span class="vf-count-val" data-target="167" data-decimals="0" data-suffix=" min">0 min</span> <small>/ 400 min</small></div>
              <div class="vf-ring-used">133 min used</div>
            </div>
          </div>

          <div class="vf-ring-row">
            <div class="vf-ring-svg-wrap">
              <svg class="vf-ring-svg" viewBox="0 0 56 56">
                <circle class="vf-ring-track" cx="28" cy="28" r="24"></circle>
                <circle class="vf-ring-progress vf-anim-ring" cx="28" cy="28" r="24" data-pct="98" stroke-dasharray="${c24}" stroke-dashoffset="${c24}"></circle>
              </svg>
              <span class="vf-ring-icon">${I.sms}</span>
            </div>
            <div class="vf-ring-info">
              <div class="vf-ring-label">SMS</div>
              <div class="vf-ring-value"><span class="vf-count-val" data-target="49" data-decimals="0" data-suffix=" text">0 text</span> <small>/ 50 text</small></div>
              <div class="vf-ring-used">1 text used</div>
            </div>
          </div>
        </div>

        <div class="vf-cta-wrap">
          <span class="vf-cta-btn">Get more data</span>
        </div>
      </div>
    `;
  }

  function renderVodafoneHeaderAndCards() {
    // Variant 0: Usage overview + Summary / Roaming / International tabs + separate Account & Plan cards
    if (vfHeaderVariant === 0) {
      return `
        <div class="vf-header-real">
          <div class="vf-status-row">
            <span>9:41</span>
            <span>••• 5G</span>
          </div>
          <div class="vf-top-title-row">
            <span class="vf-header-title">Usage overview</span>
            <span style="font-size:1rem;">${I.bell}</span>
          </div>
          <div class="vf-pills">
            <span class="is-active">Usage summary</span>
            <span>Roaming</span>
            <span>International</span>
          </div>
        </div>

        <div class="vf-cards-stack">
          <div class="vf-mini-card vf-account-row">
            <div>
              <strong>Tom Duffek</strong>
              <span>+36 20 367 7583</span>
            </div>
            <span style="font-size:0.95rem;color:#4B5563;">${I.chevronDown}</span>
          </div>

          <div class="vf-mini-card">
            <div class="vf-plan-row">
              <div>
                <strong>MinuteNet Plus</strong>
                <div class="vf-plan-date">Billing date: June 7</div>
              </div>
              <span class="vf-days-left">10 days left</span>
            </div>
          </div>

          ${renderVodafoneInnerBody()}
        </div>
      `;
    }

    // Variant 1: Usage details + tall header + overlapping Account & Billing progress bar + Tariff name cap
    if (vfHeaderVariant === 1) {
      return `
        <div class="vf-header-real is-tall">
          <div class="vf-status-row">
            <span>9:41</span>
            <span>••• 5G</span>
          </div>
          <div class="vf-top-title-row" style="margin-bottom:0;">
            <span class="vf-header-title">Usage details</span>
            <span style="font-size:1rem;">${I.bell}</span>
          </div>
        </div>

        <div class="vf-cards-stack">
          <div class="vf-mini-card vf-overlap-card">
            <div style="margin-bottom:0.35rem;">
              <strong style="display:block;font-size:0.76rem;">Tom Duffek</strong>
              <span style="font-size:0.7rem;color:#6B7280;">+36 20 367 7583</span>
            </div>
            <div class="vf-plan-row">
              <div class="vf-plan-date">Billing date: June 7</div>
              <span class="vf-days-left">10 days left</span>
            </div>
            <div class="vf-billing-bar-track">
              <div class="vf-billing-bar-fill" data-width="67%"></div>
            </div>
          </div>

          <div>
            <div class="vf-tariff-cap">Tariff name</div>
            ${renderVodafoneInnerBody()}
          </div>
        </div>
      `;
    }

    // Variant 2: Translucent account pill in red header + interactive All / Data / Calls / Rings tabs + compact cycle bar
    return `
      <div class="vf-header-real">
        <div class="vf-status-row">
          <span>9:41</span>
          <span>••• 5G</span>
        </div>
        <div class="vf-top-title-row" style="margin-bottom:0.45rem;">
          <div class="vf-header-account-pill">
            <strong>Tom Duffek</strong>
            <span>+36 20 367 7583</span>
          </div>
          <span style="font-size:1rem;">${I.bell}</span>
        </div>
        <div class="vf-inner-tabs" role="tablist">
          <button type="button" class="vf-inner-tab ${vfInnerTab === "all" ? "is-active" : ""}" data-vf-inner="all">All</button>
          <button type="button" class="vf-inner-tab ${vfInnerTab === "data" ? "is-active" : ""}" data-vf-inner="data">Data</button>
          <button type="button" class="vf-inner-tab ${vfInnerTab === "calls" ? "is-active" : ""}" data-vf-inner="calls">Calls</button>
          <button type="button" class="vf-inner-tab ${vfInnerTab === "rings" ? "is-active" : ""}" data-vf-inner="rings">Rings</button>
        </div>
      </div>

      <div class="vf-cards-stack">
        <div class="vf-mini-card">
          <div class="vf-plan-row">
            <div class="vf-plan-date">Billing date: June 7</div>
            <span class="vf-days-left">10 days left</span>
          </div>
          <div class="vf-billing-bar-track">
            <div class="vf-billing-bar-fill" data-width="67%"></div>
          </div>
        </div>

        <div>
          <div class="vf-tariff-cap">Tariff name</div>
          ${renderVodafoneInnerBody()}
        </div>
      </div>
    `;
  }

  function renderVodafoneShowcase() {
    const isHu = currentLang === "hu";

    const mobileHtml = `
      <div class="vf-mobile-stage">
        <div class="vf-phone-carousel">
          <button
            type="button"
            class="vf-side-chevron"
            id="vf-prev-header"
            aria-label="${isHu ? "Előző fejléc variáció" : "Previous header variant"}"
          >
            ${I.chevronLeft}
          </button>

          <div class="vf-phone-real" id="vf-animated-phone" aria-label="Vodafone animated mobile usage overview">
            ${renderVodafoneHeaderAndCards()}

            <div class="vf-offers-section" aria-label="Special Offers placeholder">
              <div class="vf-offers-head">
                <strong>Special Offers</strong>
                <span>See all</span>
              </div>
              <div class="vf-offers-track">
                <div class="vf-offer-card">
                  <span class="vf-offer-line"></span>
                  <span class="vf-offer-line is-short"></span>
                </div>
                <div class="vf-offer-card">
                  <span class="vf-offer-line"></span>
                  <span class="vf-offer-line is-short"></span>
                </div>
                <div class="vf-offer-card" aria-hidden="true">
                  <span class="vf-offer-line"></span>
                </div>
              </div>
            </div>

            <div class="vf-tabbar">
              <span class="is-active"><span class="vf-tab-icon">${I.usageRing}</span>Usage</span>
              <span><span class="vf-tab-icon">${I.billing}</span>Billing</span>
              <span><span class="vf-tab-icon">${I.services}</span>Services</span>
              <span><span class="vf-tab-icon">${I.help}</span>Help</span>
              <span><span class="vf-tab-icon">${I.dots}</span>More</span>
            </div>
            <div class="phone-home-bar" aria-hidden="true"><span></span></div>
          </div>

          <button
            type="button"
            class="vf-side-chevron"
            id="vf-next-header"
            aria-label="${isHu ? "Következő fejléc variáció" : "Next header variant"}"
          >
            ${I.chevronRight}
          </button>
        </div>

        <div class="vf-pager-dots" role="tablist" aria-label="${isHu ? "Fejléc variációk" : "Header variants"}">
          ${[0, 1, 2]
            .map(
              (i) =>
                `<button type="button" class="vf-pager-dot ${i === vfHeaderVariant ? "is-active" : ""}" data-vf-header="${i}" aria-label="Header variant ${i + 1}"></button>`
            )
            .join("")}
        </div>
      </div>
    `;

    const wireframeHtml = `
      <div class="vf-wireframe-stage" aria-label="${isHu ? "Áttervezett Vodafone webes önkiszolgáló információs architektúra" : "Redesigned My Vodafone web self-care information architecture"}">
        <div class="vfw-topbar">
          <span class="vfw-brand"><span class="vfw-brand-dot"></span>My Vodafone</span>
          <span class="vfw-switcher">+36 20 367 7583 ${I.chevronDown}</span>
        </div>

        <div class="vfw-shell">
          <div class="vfw-sidebar" aria-label="Self-care navigation">
            <span class="vfw-nav-item">${I.home} Overview</span>
            <span class="vfw-nav-item is-active">${I.usageRing} Usage</span>
            <span class="vfw-nav-item">${I.billing} Billing</span>
            <span class="vfw-nav-item">${I.services} My plan</span>
            <span class="vfw-nav-item">${I.help} Support</span>
          </div>

          <div class="vfw-main">
            <div class="vfw-head-row">
              <div>
                <div class="vfw-crumb">My Vodafone / Usage</div>
                <div class="vfw-title">Usage overview</div>
              </div>
              <span class="vfw-cta-mini">Get more data</span>
            </div>

            <div class="vfw-subtabs">
              <span class="is-active">Usage summary</span>
              <span>Roaming</span>
              <span>International</span>
              <span>History</span>
            </div>

            <div class="vfw-plan-strip">
              <strong>MinuteNet Plus</strong>
              <span class="vfw-plan-bar"><span></span></span>
              <span><strong>10 days left</strong></span>
            </div>

            <div class="vfw-quota-grid">
              <div class="vfw-quota-card">
                <span>Data</span>
                <strong>5.87 / 8 GB</strong>
                <div class="vfw-qbar"><span style="width:73%"></span></div>
              </div>
              <div class="vfw-quota-card">
                <span>Calls</span>
                <strong>167 / 400 min</strong>
                <div class="vfw-qbar"><span style="width:42%"></span></div>
              </div>
              <div class="vfw-quota-card">
                <span>SMS</span>
                <strong>49 / 50 text</strong>
                <div class="vfw-qbar"><span style="width:98%"></span></div>
              </div>
            </div>

            <div class="vfw-secondary-row">
              <div class="vfw-skel-box">
                <strong>Active add-ons</strong>
                <span>1 GB Shared, EU Roaming</span>
              </div>
              <div class="vfw-skel-box">
                <strong>Special offers</strong>
                <span>Contextual data top-up</span>
              </div>
            </div>
          </div>
        </div>

        <div class="vfw-ia-notes">
          <div class="vfw-ia-note">
            <strong>${isHu ? "01 Külön önkiszolgáló" : "01 Dedicated self-care"}</strong>
            ${isHu ? "Leválasztva a publikus webshop menüről, tiszta fiókfókusszal." : "Separated from the public shop menu for calm account focus."}
          </div>
          <div class="vfw-ia-note">
            <strong>${isHu ? "02 Fő navigációs pillér" : "02 Primary pillar"}</strong>
            ${isHu ? "A Usage 1 kattintással elérhető, szinkronban a mobil appal." : "Usage sits at top level for 1-click parity with the mobile app."}
          </div>
          <div class="vfw-ia-note">
            <strong>${isHu ? "03 Előfizetés-váltó" : "03 Line switcher"}</strong>
            ${isHu ? "Több szám vagy otthoni net váltása kontextusvesztés nélkül." : "Switch mobile or broadband contracts without losing place."}
          </div>
        </div>
      </div>
    `;

    return `
      <div class="vf-showcase">
        <div class="vf-mode-bar">
          <div class="vf-mode-tabs" role="tablist">
            <button type="button" class="vf-mode-btn ${vfMode === "mobile" ? "is-active" : ""}" data-vf-mode="mobile">
              ${isHu ? "Mobil UI (animált)" : "Mobile UI (animated)"}
            </button>
            <button type="button" class="vf-mode-btn ${vfMode === "wireframe" ? "is-active" : ""}" data-vf-mode="wireframe">
              ${isHu ? "Webes wireframe" : "Web IA wireframe"}
            </button>
          </div>
          ${
            vfMode === "mobile"
              ? `<button type="button" class="vf-replay-btn" id="vf-replay-btn">${isHu ? "Újrajátszás ↺" : "Replay ↺"}</button>`
              : ""
          }
        </div>
        ${vfMode === "mobile" ? mobileHtml : wireframeHtml}
      </div>
    `;
  }

  function renderCodedPreview(project) {
    if (project.image) {
      return `<img src="${project.image}" alt="${project[currentLang].title}" loading="lazy" />`;
    }

    if (project.previewType === "vodafone") {
      return renderVodafoneShowcase();
    }

    return "";
  }

  function bindVodafoneControls() {
    document.querySelectorAll("[data-vf-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        vfMode = btn.dataset.vfMode;
        renderProjects();
        if (vfMode === "mobile") {
          animateVodafoneRings();
        }
      });
    });

    document.querySelectorAll("[data-vf-inner]").forEach((btn) => {
      btn.addEventListener("click", () => {
        vfInnerTab = btn.dataset.vfInner;
        renderProjects();
        animateVodafoneRings();
      });
    });

    const prevHeaderBtn = document.getElementById("vf-prev-header");
    if (prevHeaderBtn) {
      prevHeaderBtn.addEventListener("click", () => {
        vfHeaderVariant = (vfHeaderVariant + 2) % 3;
        if (vfHeaderVariant !== 2) vfInnerTab = "all";
        renderProjects();
        animateVodafoneRings();
      });
    }

    const nextHeaderBtn = document.getElementById("vf-next-header");
    if (nextHeaderBtn) {
      nextHeaderBtn.addEventListener("click", () => {
        vfHeaderVariant = (vfHeaderVariant + 1) % 3;
        if (vfHeaderVariant !== 2) vfInnerTab = "all";
        renderProjects();
        animateVodafoneRings();
      });
    }

    document.querySelectorAll("[data-vf-header]").forEach((dot) => {
      dot.addEventListener("click", () => {
        vfHeaderVariant = Number(dot.dataset.vfHeader);
        if (vfHeaderVariant !== 2) vfInnerTab = "all";
        renderProjects();
        animateVodafoneRings();
      });
    });

    const replayBtn = document.getElementById("vf-replay-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => animateVodafoneRings());
    }

    if (vfMode === "mobile") {
      setupVodafoneObserver();
    }
  }

  function renderProjects() {
    const container = document.getElementById("project-list");
    if (!container) return;
    const viewBehanceText = DATA.ui[currentLang].sections.viewBehance;

    container.innerHTML = DATA.projects
      .map((project) => {
        const copy = project[currentLang];
        const linkHtml = project.behanceUrl
          ? `<a class="text-link" href="${project.behanceUrl}" target="_blank" rel="noopener noreferrer">${viewBehanceText} ↗</a>`
          : "";

        return `
          <article class="project-card" id="${project.id}">
            <div class="case-topbar">
              <div class="case-index-group">
                <span class="mono-index">${project.number}</span>
                <span class="project-category">${copy.category}</span>
              </div>
              ${linkHtml}
            </div>
            <div class="project-card-body">
              <div>
                <h3 class="project-title">${copy.title}</h3>
                <p class="project-summary">${copy.summary}</p>
                <div class="tag-row">
                  ${copy.tags.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
                </div>
              </div>
              <div class="project-visual">
                ${renderCodedPreview(project)}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    bindVodafoneControls();
  }

  function renderExperienceAndAi() {
    const expContainer = document.getElementById("experience-list");
    if (expContainer) {
      expContainer.innerHTML = DATA.experience
        .map((item) => {
          const period = currentLang === "hu" ? item.periodHu : item.period;
          const bullets = currentLang === "hu" ? item.huBullets : item.enBullets;
          const bodyHtml = bullets
            ? `<ul class="tl-bullets">${bullets
                .map((b) => `<li><strong>${b.lead}</strong> ${b.text}</li>`)
                .join("")}</ul>`
            : `<p class="tl-desc">${item[currentLang]}</p>`;
          return `
            <div class="timeline-row">
              <div class="tl-period">${period}</div>
              <div>
                <div class="tl-company">${item.company}</div>
                <span class="tl-role">${item.role}</span>
              </div>
              ${bodyHtml}
            </div>
          `;
        })
        .join("");
    }

    const aiContainer = document.getElementById("ai-pillars-grid");
    if (aiContainer) {
      const pillars = DATA.ui[currentLang].sections.aiPillars;
      aiContainer.innerHTML = pillars
        .map(
          (p) => `
          <div class="ai-pillar">
            <h4>${p.label}</h4>
            <p>${p.text}</p>
          </div>
        `
        )
        .join("");
    }
  }

  function renderCvButton() {
    const labelEl = document.getElementById("cv-action-label");
    const cvLink = document.getElementById("cv-action-btn");
    const introCvLink = document.getElementById("intro-cv-btn");
    const hasPdf = Boolean(DATA.config.cvUrl && DATA.config.cvUrl.trim().length > 0);

    if (labelEl) {
      labelEl.textContent = hasPdf
        ? DATA.ui[currentLang].sections.downloadCv
        : DATA.ui[currentLang].sections.printCv;
    }

    if (hasPdf) {
      if (cvLink) cvLink.setAttribute("href", DATA.config.cvUrl);
      if (introCvLink) introCvLink.setAttribute("href", DATA.config.cvUrl);
    }
  }

  let revealObserver = null;

  function setupScrollReveal() {
    const targets = document.querySelectorAll(
      ".flagship-case, .project-card, .timeline-block, .ai-craft-block, .contact-card"
    );
    if (!targets.length) return;

    const reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (revealObserver) {
      revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        el.classList.add("reveal-item");
        revealObserver.observe(el);
      }
    });
  }

  function renderAll() {
    renderStaticI18n();
    renderIntroSnapshot();
    renderEnterpriseCases();
    renderFlagshipMeta();
    renderProjects();
    renderExperienceAndAi();
    renderCvButton();
    setupScrollReveal();
    if (window.SzakiDemo) {
      window.SzakiDemo.setLang(currentLang);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    bindLightbox();

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang !== currentLang) {
          currentLang = nextLang;
          localStorage.setItem("portfolio_lang", currentLang);
          renderAll();
        }
      });
    });

    if (window.SzakiDemo) {
      window.SzakiDemo.init(currentLang);
    }
    renderAll();
  });
})();
