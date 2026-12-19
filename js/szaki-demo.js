/**
 * SZUPERSZAKI - KÉPERNYŐÁTTEKINTŐ ÉS NATÍV MOBIL ANIMÁCIÓS 5 KÉPERNYŐS PROTOTÍPUS
 * Irányfüggő push/pop képernyőváltásokkal (a 5 füles tabbar rögzítve marad),
 * AI szkennelő animációval, lépcsőzetes kártyabetöltéssel és mikro-interakciókkal.
 */

window.SzakiDemo = (function () {
  const I = window.ICONS;

  const state = {
    lang: "en",
    step: 1, // 1: Home, 2: AI 2h Dispatch, 3: Diagonal List & Filter, 4: Specialist Profile, 5: Booked
    navDir: "none", // "push" | "pop" | "none"
    scenarioId: "boiler",
    customText: "",
    photoAttached: true,
    analyzing: false,
    onlyPhotoVerified: true,
    availableNow: true,
    brandFilter: true,
    selectedProId: null,
    selectedSlotIndex: 0,
    profileTab: "bio", // bio | refs | reviews
    favorited: false,
    heartPop: false
  };

  function getScenario() {
    return window.PORTFOLIO_DATA.szakiDemo.scenarios[state.scenarioId][state.lang];
  }

  function getSelectedPro() {
    const sc = getScenario();
    return sc.pros.find((p) => p.id === state.selectedProId) || sc.pros[0];
  }

  function ensureProDefaults() {
    const sc = getScenario();
    const match = sc.pros.find((p) => p.id === state.selectedProId);
    if (!match) {
      state.selectedProId = sc.pros[0].id;
      state.selectedSlotIndex = 0;
    } else if (state.selectedSlotIndex >= match.slots.length) {
      state.selectedSlotIndex = 0;
    }
  }

  function setLang(lang) {
    state.lang = lang;
    state.navDir = "none";
    state.customText = getScenario().prompt;
    ensureProDefaults();
    render();
  }

  function init(lang) {
    state.lang = lang || "en";
    state.navDir = "none";
    state.customText = getScenario().prompt;
    ensureProDefaults();
    render();
  }

  function goToStep(stepNum, scrollToDemo) {
    if (stepNum < 1 || stepNum > 5) return;
    if (stepNum > state.step) {
      state.navDir = "push";
    } else if (stepNum < state.step) {
      state.navDir = "pop";
    } else {
      state.navDir = "none";
    }

    if (stepNum === 2 && state.step === 1) {
      state.step = 2;
      state.analyzing = true;
      render();
      window.setTimeout(() => {
        state.analyzing = false;
        state.navDir = "push";
        render();
      }, 2800);
    } else {
      state.analyzing = false;
      state.step = stepNum;
      render();
    }

    if (scrollToDemo) {
      const anchor = document.getElementById("szaki-demo-anchor");
      if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderTabBar(activeKey) {
    const isHu = state.lang === "hu";
    const items = isHu
      ? [
          { key: "home", step: 1, icon: I.home, label: "Főoldal" },
          { key: "history", step: 2, icon: I.clock, label: "Előzmények" },
          { key: "search", step: 3, icon: I.search, label: "Keresés" },
          { key: "fav", step: 4, icon: I.star, label: "Kedvencek" },
          { key: "account", step: 5, icon: I.user, label: "Fiókom" }
        ]
      : [
          { key: "home", step: 1, icon: I.home, label: "Home" },
          { key: "history", step: 2, icon: I.clock, label: "History" },
          { key: "search", step: 3, icon: I.search, label: "Search" },
          { key: "fav", step: 4, icon: I.star, label: "Saved" },
          { key: "account", step: 5, icon: I.user, label: "Account" }
        ];

    return `
      <div class="szaki-tabbar" role="navigation" aria-label="App navigation">
        ${items
          .map(
            (it) => `
          <button type="button" class="szaki-tabbar-item ${it.key === activeKey ? "is-active" : ""}" data-tab-step="${it.step}">
            <span style="font-size:1.02rem;line-height:1;">${it.icon}</span>
            <span>${it.label}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  function bindTabBar(container) {
    container.querySelectorAll("[data-tab-step]").forEach((btn) => {
      btn.addEventListener("click", () => goToStep(Number(btn.dataset.tabStep), false));
    });
  }

  function renderMultiScreenGallery() {
    const grid = document.getElementById("szaki-multiscreen-grid");
    if (!grid) return;

    const isHu = state.lang === "hu";
    const sc = getScenario();
    const leadPro = sc.pros[0];

    const cards = [
      {
        step: 1,
        num: "01",
        title: isHu ? "Főoldal és azonnali segítség" : "Home & instant help",
        sub: isHu ? "Keresés, szakmakategóriák és sürgősségi kártya" : "Search, trade grid & emergency card",
        preview: `
          <div class="mini-phone-bar" style="background:#FCFCFC;color:#22333B;border-bottom:1px solid #E5E7EB;">
            <span>${isHu ? "Budapest, XI." : "London, W1"}</span><span style="color:#366380;font-weight:700;">SzuperSzaki</span>
          </div>
          <div class="mini-phone-body" style="background:#FCFCFC;">
            <div class="mini-card">
              <span>${isHu ? "Miben segíthetünk?" : "What needs fixing?"}</span>
            </div>
            <div class="mini-cats">
              <div class="mini-cat" style="color:#366380;">${isHu ? "Gáz" : "Gas"}</div>
              <div class="mini-cat" style="color:#366380;">${isHu ? "Víz" : "Water"}</div>
              <div class="mini-cat" style="color:#366380;">${isHu ? "Villany" : "Power"}</div>
              <div class="mini-cat" style="color:#366380;">${isHu ? "Festő" : "Paint"}</div>
              <div class="mini-cat" style="color:#366380;">${isHu ? "Kőműves" : "Mason"}</div>
              <div class="mini-cat" style="color:#366380;">${isHu ? "Több" : "More"}</div>
            </div>
            <div class="mini-cta" style="margin-top:auto;">${isHu ? "Sürgős hiba? 2 órán belül →" : "Urgent issue? Within 2h →"}</div>
          </div>
        `
      },
      {
        step: 2,
        num: "02",
        title: isHu ? "2 órás AI közvetítés" : "2-hour AI dispatch",
        sub: isHu ? "Hibafelismerés, biztonság és ársáv" : "Fault triage, safety & price band",
        preview: `
          <div class="mini-phone-bar" style="background:#457B9D;"><span>${isHu ? "AI közvetítés" : "AI dispatch"}</span><span style="color:#fff;">2h</span></div>
          <div class="mini-phone-body">
            <div class="mini-card">
              <strong>${sc.trade}</strong>
              <span>${sc.diagnosis}</span>
            </div>
            <div class="mini-card" style="background:#FEF3C7;border-color:#F59E0B;">
              <strong>${isHu ? "Azonnali tanács" : "Safety guidance"}</strong>
              <span>${isHu ? "Amíg a szakember megérkezik" : "While specialist is en route"}</span>
            </div>
            <div class="mini-card">
              <strong>${sc.priceRange}</strong>
              <span>${sc.duration}</span>
            </div>
            <div class="mini-cta">${isHu ? "Szakemberek listája →" : "Matched specialists →"}</div>
          </div>
        `
      },
      {
        step: 3,
        num: "03",
        title: isHu ? "Lista és fejlett szűrés" : "List & smart filters",
        sub: isHu ? "Márkaszűrő, elérhetőség és kártyák" : "Brand filter, availability & cards",
        preview: `
          <div class="mini-phone-bar" style="background:#457B9D;"><span>${sc.trade}</span><span style="color:#fff;">38</span></div>
          <div class="mini-phone-body">
            <div class="mini-pills">
              <span class="mini-pill is-on" style="background:#457B9D;border-color:#457B9D;">Bosch ×</span>
              <span class="mini-pill is-on" style="background:#F46036;border-color:#F46036;">${isHu ? "Elérhető" : "Online"}</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.3rem;">
              ${sc.pros
                .slice(0, 2)
                .map(
                  (p) => `
                <div class="mini-card" style="border-top:5px solid #457B9D;text-align:center;">
                  <strong>${p.name.split(" ")[0]}</strong>
                  <span style="color:#F46036;">★★★★★</span>
                  <span>$$$</span>
                </div>
              `
                )
                .join("")}
            </div>
            <div class="mini-card">
              <strong>${isHu ? "Kiszállási díj < 3 000 Ft" : "Call-out fee filter"}</strong>
              <span>${isHu ? "Csak képes hirdetők, aktív" : "Photo-verified only, active"}</span>
            </div>
          </div>
        `
      },
      {
        step: 4,
        num: "04",
        title: isHu ? "Szakember adatlap" : "Specialist profile",
        sub: isHu ? "Info, referenciák és képes vélemények" : "Info, references & photo reviews",
        preview: `
          <div class="mini-phone-bar" style="background:#457B9D;"><span>${leadPro.name}</span><span style="color:#1A936F;">●</span></div>
          <div class="mini-phone-body">
            <div class="mini-pills">
              <span class="mini-pill is-on" style="background:#457B9D;border-color:#457B9D;">Info</span>
              <span class="mini-pill">${isHu ? "Képek" : "Work"}</span>
              <span class="mini-pill">${isHu ? "Vélemény" : "Reviews"}</span>
            </div>
            <div class="mini-card">
              <strong>${isHu ? "Márkák és tevékenységek" : "Brands & activities"}</strong>
              <span>Bosch, Ariston, Saunier</span>
            </div>
            <div class="mini-card">
              <strong>${isHu ? "Ismerőseid már hívták" : "Hired by your friends"}</strong>
              <span>● ● ● +3</span>
            </div>
            <div class="mini-cta">${isHu ? "Kapcsolat / Foglalás" : "Contact / Book"}</div>
          </div>
        `
      }
    ];

    grid.innerHTML = cards
      .map(
        (c) => `
        <button type="button" class="mini-screen-card ${state.step === c.step ? "is-active" : ""}" data-jump-step="${c.step}">
          <div class="mini-phone" aria-hidden="true">${c.preview}</div>
          <div class="mini-screen-meta">
            <span class="mini-screen-title">${c.title}</span>
            <span class="mini-screen-num">${c.num}</span>
          </div>
          <span class="mini-screen-sub">${c.sub}</span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".mini-screen-card").forEach((card) => {
      card.addEventListener("click", () => {
        goToStep(Number(card.dataset.jumpStep), true);
      });
    });
  }

  function renderStepper() {
    const container = document.getElementById("szaki-stepper");
    if (!container) return;
    const steps = window.PORTFOLIO_DATA.szakiDemo.steps[state.lang];

    container.innerHTML = steps
      .map((s) => {
        const isActive = s.id === state.step;
        const isDone = s.id < state.step;
        return `
          <button
            type="button"
            class="step-tab ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}"
            data-step="${s.id}"
            role="tab"
            aria-selected="${isActive}"
          >
            <span class="step-tab-num">${s.short}</span>
            <span class="step-tab-label">${s.title}</span>
          </button>
        `;
      })
      .join("");

    container.querySelectorAll(".step-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToStep(Number(btn.dataset.step), false);
      });
    });
  }

  function renderRationale() {
    const container = document.getElementById("szaki-rationale");
    if (!container) return;
    const ui = window.PORTFOLIO_DATA.ui[state.lang].caseStudy;
    const stepMeta = window.PORTFOLIO_DATA.szakiDemo.steps[state.lang].find((s) => s.id === state.step);
    const notes = window.PORTFOLIO_DATA.szakiDemo.rationale[state.lang][state.step];

    container.innerHTML = `
      <div class="rationale-head">
        <span class="micro-heading" style="margin:0;">${ui.rationaleTitle}</span>
        <span class="rationale-step-tag">${stepMeta.short} - ${stepMeta.title}</span>
      </div>
      <div class="rationale-item">
        <h5>${ui.rationalePainLabel}</h5>
        <p>${notes.pain}</p>
      </div>
      <div class="rationale-item">
        <h5>${ui.rationaleDecisionLabel}</h5>
        <p>${notes.decision}</p>
      </div>
      <div class="rationale-item">
        <h5>${ui.rationaleAiLabel}</h5>
        <p>${notes.ai}</p>
      </div>
    `;
  }

  function renderScreen() {
    const screen = document.getElementById("szaki-screen");
    if (!screen) return;

    const sc = getScenario();
    const isHu = state.lang === "hu";
    ensureProDefaults();
    const chosenPro = getSelectedPro();
    const chosenSlot = chosenPro.slots[state.selectedSlotIndex] || chosenPro.slots[0];
    const animClass = state.navDir === "push" ? "is-push" : state.navDir === "pop" ? "is-pop" : "";
    state.navDir = "none";

    // SCREEN 1: HOME
    if (state.step === 1) {
      const scenarios = window.PORTFOLIO_DATA.szakiDemo.scenarios;
      const chipsHtml = Object.keys(scenarios)
        .map((key) => {
          const item = scenarios[key][state.lang];
          return `
            <button
              type="button"
              class="scenario-chip ${key === state.scenarioId ? "is-selected" : ""}"
              data-scenario="${key}"
            >
              ${item.chip}
            </button>
          `;
        })
        .join("");

      const categories = isHu
        ? [
            { id: "boiler", icon: I.flame, label: "Gázszerelő" },
            { id: "pipe", icon: I.drop, label: "Vízvezeték" },
            { id: "breaker", icon: I.bolt, label: "Villany" },
            { id: "pipe", icon: I.roller, label: "Szobafestő" },
            { id: "boiler", icon: I.bricks, label: "Kőműves" },
            { id: "breaker", icon: I.dots, label: "Továbbiak" }
          ]
        : [
            { id: "boiler", icon: I.flame, label: "Gas / Boiler" },
            { id: "pipe", icon: I.drop, label: "Plumber" },
            { id: "breaker", icon: I.bolt, label: "Electrician" },
            { id: "pipe", icon: I.roller, label: "Painter" },
            { id: "boiler", icon: I.bricks, label: "Mason" },
            { id: "breaker", icon: I.dots, label: "More" }
          ];

      screen.innerHTML = `
        <div class="szaki-screen-body ${animClass}">
          <div class="szaki-loc-bar">
            <span class="szaki-loc-pill">${I.pin} ${isHu ? "Budapest, XI." : "London, W1"}</span>
            <span class="szaki-home-brand-mini">SzuperSzaki</span>
          </div>

          <h5 class="szaki-home-heading">${isHu ? "Miben segíthetünk?" : "What needs fixing?"}</h5>

          <div class="szaki-search-bar">
            <span style="color:var(--szaki-blue);font-size:0.95rem;">${I.search}</span>
            <input
              type="text"
              id="szaki-input"
              value="${state.customText.replace(/"/g, "&quot;")}"
              placeholder="${isHu ? "Írd le a hibát vagy szakmát…" : "Describe the issue or trade…"}"
            />
            <button
              type="button"
              class="szaki-inline-cam ${state.photoAttached ? "is-attached" : ""}"
              id="szaki-photo-btn"
              title="${state.photoAttached ? sc.photoLabel : (isHu ? "Fotó csatolása" : "Attach photo")}"
              aria-label="${state.photoAttached ? sc.photoLabel : (isHu ? "Fotó csatolása" : "Attach photo")}"
            >
              ${I.camera}
            </button>
          </div>

          <div class="scenario-chips">${chipsHtml}</div>

          <div>
            <span class="est-label" style="margin-bottom:0.4rem;">${isHu ? "Legnépszerűbb szakmák" : "Popular trades"}</span>
            <div class="szaki-cat-grid">
              ${categories
                .map(
                  (cat, idx) => `
                <button type="button" class="szaki-cat-btn ${idx < 3 && cat.id === state.scenarioId ? "is-selected" : ""}" data-cat-scenario="${cat.id}">
                  <span class="szaki-cat-icon">${cat.icon}</span>
                  <span>${cat.label}</span>
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <button type="button" class="szaki-emergency-card" id="szaki-analyze-btn">
            <div>
              <strong>${isHu ? "Sürgős hiba? Azonnali segítség" : "Urgent issue? Instant help"}</strong>
              <span>${isHu ? "AI elemzés és szakember 2 órán belül" : "AI triage and specialist within 2 hours"}</span>
            </div>
            <span class="szaki-emergency-arrow" aria-hidden="true">→</span>
          </button>
        </div>

        ${renderTabBar("home")}
      `;

      screen.querySelectorAll(".scenario-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          state.scenarioId = chip.dataset.scenario;
          state.customText = getScenario().prompt;
          state.selectedProId = null;
          ensureProDefaults();
          render();
        });
      });

      screen.querySelectorAll(".szaki-cat-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.scenarioId = btn.dataset.catScenario;
          state.customText = getScenario().prompt;
          state.selectedProId = null;
          ensureProDefaults();
          goToStep(3, false);
        });
      });

      const input = document.getElementById("szaki-input");
      if (input) {
        input.addEventListener("input", (e) => {
          state.customText = e.target.value;
        });
      }

      document.getElementById("szaki-photo-btn").addEventListener("click", () => {
        state.photoAttached = !state.photoAttached;
        renderScreen();
      });

      document.getElementById("szaki-analyze-btn").addEventListener("click", () => goToStep(2, false));
      bindTabBar(screen);
      return;
    }

    // SCREEN 2: 2-HOUR AI DISPATCH
    if (state.step === 2) {
      if (state.analyzing) {
        screen.innerHTML = `
          <div class="szaki-screen-body is-push">
            <div class="ai-analyzing">
              <span class="pulse-dot" style="background:var(--szaki-orange);" aria-hidden="true"></span>
              <strong>${isHu ? "Hibaleírás elemzése…" : "Checking your issue…"}</strong>
              <div class="szaki-scan-bar"><span></span></div>
              <div class="szaki-scan-steps">
                <span class="szaki-scan-step">${I.check} ${isHu ? "Tünet és hibakód felismerése" : "Identifying symptom and code"}</span>
                <span class="szaki-scan-step">${I.check} ${isHu ? "Biztonsági tanács és ársáv" : "Checking safety and price range"}</span>
                <span class="szaki-scan-step">${I.check} ${isHu ? "Szabad szakemberek 2 órán belül" : "Finding specialists within 2 hours"}</span>
              </div>
            </div>
          </div>
          ${renderTabBar("history")}
        `;
        bindTabBar(screen);
        return;
      }

      screen.innerHTML = `
        <div class="szaki-screen-body ${animClass}">
          <button type="button" class="app-btn-ghost" id="szaki-back-1" style="color:var(--szaki-blue);font-weight:600;">
            ← ${isHu ? "Vissza" : "Back"}
          </button>

          <div>
            <h5 class="app-step-title">${isHu ? "AI SzuperSzaki közvetítés" : "AI 2-hour specialist dispatch"}</h5>
            <p class="app-step-sub">${isHu ? "Kiválasztjuk a számodra legmegfelelőbb szakembert, aki két órán belül megérkezik! Addig is tanácsot adunk:" : "Matching a verified specialist within 2 hours, with immediate interim advice:"}</p>
          </div>

          <div class="ai-card szaki-stagger-item">
            <div class="ai-card-top">
              <span class="badge-trade" style="background:var(--szaki-blue-soft);color:var(--szaki-blue-dark);">${sc.trade}</span>
              <span class="badge-urgency ${sc.urgencyLevel === "high" ? "is-high" : "is-medium"}">${sc.urgency}</span>
            </div>

            <div>
              <h6 class="diag-title">${sc.diagnosis}</h6>
              <span class="diag-conf" style="color:var(--szaki-green);">${sc.confidence}${state.photoAttached ? (isHu ? ", fotó alapján megerősítve" : ", photo verified") : ""}</span>
            </div>

            <div class="safety-box">
              <strong>${isHu ? "Addig is ezt tedd: " : "Interim safety advice: "}</strong>${sc.safety}
            </div>

            <div class="estimate-row">
              <div>
                <span class="est-label">${isHu ? "Várható ársáv" : "Estimated range"}</span>
                <span class="est-val">${sc.priceRange}</span>
              </div>
              <div>
                <span class="est-label">${isHu ? "Becsült munkaidő" : "Est. duration"}</span>
                <span class="est-val">${sc.duration}</span>
              </div>
            </div>
            <p class="est-note">${sc.priceDetail}</p>
          </div>

          <button type="button" class="app-btn-primary" id="szaki-to-list">
            ${isHu ? "Márka-specifikus szakemberek (3) →" : "See brand-matched specialists (3) →"}
          </button>
        </div>

        ${renderTabBar("history")}
      `;

      document.getElementById("szaki-back-1").addEventListener("click", () => goToStep(1, false));
      document.getElementById("szaki-to-list").addEventListener("click", () => goToStep(3, false));
      bindTabBar(screen);
      return;
    }

    // SCREEN 3: LIST & SMART FILTERS
    if (state.step === 3) {
      const pros = sc.pros;
      const brandLabel = state.scenarioId === "boiler" ? "Bosch / Ariston" : state.scenarioId === "pipe" ? "Grohe / Geberit" : "Schneider / Legrand";

      const cardsHtml = pros
        .map((pro, idx) => {
          const isSelected = pro.id === chosenPro.id;
          const tierHtml = idx === 1 ? '$$<span class="dim">$</span>' : "$$$";
          return `
            <div class="szaki-diag-card szaki-stagger-item ${isSelected ? "is-selected" : ""}" data-pro-id="${pro.id}" role="button" tabindex="0">
              <div class="szaki-diag-avatar">
                ${pro.initials}
                <span class="szaki-online-dot" title="${isHu ? "Jelenleg elérhető" : "Available now"}"></span>
              </div>
              <div class="szaki-diag-name">${pro.name}</div>
              <div class="szaki-diag-role">${pro.reviews} ${isHu ? "vélemény" : "reviews"}, ${pro.distance}</div>
              <div class="szaki-price-tier">${tierHtml}</div>
              <div class="szaki-stars">★★★★★</div>
              <div style="font-size:0.64rem;color:var(--szaki-green);font-weight:600;margin-top:0.2rem;">${pro.slots[0]}</div>
            </div>
          `;
        })
        .join("");

      screen.innerHTML = `
        <div class="szaki-screen-body ${animClass}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <button type="button" class="app-btn-ghost" id="szaki-back-2" style="color:var(--szaki-blue);font-weight:600;">
              ← ${isHu ? "Vissza" : "Back"}
            </button>
            <span style="font-weight:700;font-size:0.8rem;color:var(--szaki-slate);">${sc.trade}</span>
            <span style="font-size:0.66rem;color:var(--ink-muted);">${pros.length} ${isHu ? "találat" : "matches"}</span>
          </div>

          <div class="szaki-filter-bar">
            <button type="button" class="szaki-filter-pill is-urgent ${state.availableNow ? "is-active" : ""}" id="f-avail">
              ● ${isHu ? "Jelenleg elérhető" : "Available now"}
            </button>
            <button type="button" class="szaki-filter-pill ${state.brandFilter ? "is-active" : ""}" id="f-brand">
              ${brandLabel} ×
            </button>
            <button type="button" class="szaki-filter-pill ${state.onlyPhotoVerified ? "is-active" : ""}" id="f-photo">
              ${isHu ? "Csak képes" : "Photo-verified"}
            </button>
          </div>

          <div class="szaki-card-grid">${cardsHtml}</div>

          <button type="button" class="app-btn-primary" id="szaki-open-profile">
            ${isHu ? `${chosenPro.name} adatlapja →` : `Open ${chosenPro.name}’s profile →`}
          </button>
        </div>

        ${renderTabBar("search")}
      `;

      document.getElementById("szaki-back-2").addEventListener("click", () => goToStep(2, false));
      document.getElementById("f-avail").addEventListener("click", () => {
        state.availableNow = !state.availableNow;
        renderScreen();
      });
      document.getElementById("f-brand").addEventListener("click", () => {
        state.brandFilter = !state.brandFilter;
        renderScreen();
      });
      document.getElementById("f-photo").addEventListener("click", () => {
        state.onlyPhotoVerified = !state.onlyPhotoVerified;
        renderScreen();
      });

      screen.querySelectorAll(".szaki-diag-card").forEach((card) => {
        const openPro = () => {
          state.selectedProId = card.dataset.proId;
          state.selectedSlotIndex = 0;
          goToStep(4, false);
        };
        card.addEventListener("click", openPro);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPro();
          }
        });
      });

      document.getElementById("szaki-open-profile").addEventListener("click", () => goToStep(4, false));
      bindTabBar(screen);
      return;
    }

    // SCREEN 4: SPECIALIST PROFILE
    if (state.step === 4) {
      const brands =
        state.scenarioId === "boiler"
          ? ["Bosch", "Ariston", "Saunier Duval", "Baxi"]
          : state.scenarioId === "pipe"
          ? ["Grohe", "Geberit", "Kludi", "Héra"]
          : ["Schneider", "Legrand", "ABB", "Siemens"];

      let tabContent = "";
      if (state.profileTab === "bio") {
        tabContent = `
          <div class="szaki-tab-pane" style="display:flex;flex-direction:column;gap:0.52rem;">
            <div>
              <span class="est-label" style="margin-bottom:0.25rem;">${isHu ? "Tevékenységek és márkák" : "Activities & supported brands"}</span>
              <div class="szaki-brand-tags">
                ${brands.map((b) => `<span class="szaki-brand-tag">◦ ${b}</span>`).join("")}
              </div>
            </div>
            <div>
              <span class="est-label" style="margin-bottom:0.2rem;">${isHu ? "Átlagos óradíj és szabad idősáv" : "Average rate & open slots"}</span>
              <div style="font-size:0.71rem;font-weight:600;color:var(--szaki-slate);margin-bottom:0.28rem;">${chosenPro.rate}</div>
              <div class="slot-picker" style="margin-top:0;padding-top:0;border-top:none;">
                ${chosenPro.slots
                  .map(
                    (slot, idx) => `
                    <button type="button" class="slot-btn ${idx === state.selectedSlotIndex ? "is-active" : ""}" data-slot-idx="${idx}">
                      ${slot}
                    </button>
                  `
                  )
                  .join("")}
              </div>
            </div>
            <div>
              <span class="est-label">${isHu ? "Ezek az ismerőseid már igénybe vették" : "Friends who already hired this specialist"}</span>
              <div class="szaki-friends-row">
                ${(isHu ? ["KA", "TB", "EM", "SZ"] : ["EM", "JB", "SL", "DK"])
                  .map((init) => `<span class="friend-dot">${init}</span>`)
                  .join("")}
                <span class="friend-dot" style="background:var(--szaki-surface);color:var(--ink-muted);">+3</span>
              </div>
            </div>
          </div>
        `;
      } else if (state.profileTab === "refs") {
        const refs = isHu
          ? ["II. ker., Bodrog u.", "XI. ker., Cirkó javítás", "XX. ker., Kossuth L. u."]
          : ["Northside, Oak St.", "West End, Boiler fix", "Central, Full service"];
        tabContent = `
          <div class="szaki-tab-pane">
            <div class="szaki-ref-grid">
              ${refs.map((r, i) => `<div class="szaki-ref-tile szaki-stagger-item"><span>0${i + 1} ${r}</span></div>`).join("")}
            </div>
            <p class="est-note" style="margin-top:0.45rem;">${isHu ? "Kerület szerint rendszerezett, hitelesített referencia képgaléria." : "Verified photo portfolio grouped by neighborhood."}</p>
          </div>
        `;
      } else {
        tabContent = `
          <div class="szaki-tab-pane">
            <div class="szaki-review-item">
              <strong><span>${isHu ? "Brigi (képes értékelés)" : "Claire (photo review)"}</span><span style="color:var(--szaki-orange);">★★★★★</span></strong>
              <span>${isHu ? "Kedves József! Nagyon szép munkát végzett! Küldök pár képet, hogy más is láthassa." : "Great work! Attaching photos of the finished job so others can see the quality."}</span>
              <div class="szaki-reply">
                <strong>${chosenPro.name}:</strong> ${isHu ? "Kedves Brigi! Köszönöm a visszajelzését!" : "Thank you for the feedback, Claire!"}
              </div>
            </div>
          </div>
        `;
      }

      const heartPopClass = state.heartPop ? "is-heart-pop" : "";
      state.heartPop = false;

      screen.innerHTML = `
        <div class="szaki-screen-body ${animClass}">
          <div class="szaki-profile-hero">
            <button type="button" class="app-btn-ghost" id="szaki-back-3" style="color:#fff;padding:0;font-weight:600;">
              ← ${isHu ? "Vissza" : "Back"}
            </button>
          </div>

          <div class="szaki-profile-center">
            <div class="szaki-profile-avatar">
              ${chosenPro.initials}
              <span class="szaki-online-dot" style="width:13px;height:13px;" title="${isHu ? "Elérhető" : "Online"}"></span>
            </div>
            <div class="szaki-profile-name">${chosenPro.name}</div>
            <div class="szaki-profile-sub">${sc.trade} (${chosenPro.reviews} ${isHu ? "vélemény" : "reviews"}, ${chosenPro.distance})</div>
            <div class="szaki-stars">★★★★★</div>
          </div>

          <div class="szaki-cta-pair">
            <button type="button" class="app-btn-outline" id="szaki-fav-btn">
              <span class="${heartPopClass}" style="color:${state.favorited ? "var(--szaki-orange)" : "currentColor"};">${I.heart}</span> ${isHu ? "Kedvenc" : "Save"}
            </button>
            <button type="button" class="app-btn-primary" id="szaki-confirm-btn" style="margin-top:0;">
              ${isHu ? `Foglalás (${chosenSlot})` : `Book (${chosenSlot})`}
            </button>
          </div>

          <div class="szaki-profile-tabs" role="tablist">
            <button type="button" class="szaki-ptab ${state.profileTab === "bio" ? "is-active" : ""}" data-ptab="bio">
              Info
            </button>
            <button type="button" class="szaki-ptab ${state.profileTab === "refs" ? "is-active" : ""}" data-ptab="refs">
              ${isHu ? "Referenciák" : "References"}
            </button>
            <button type="button" class="szaki-ptab ${state.profileTab === "reviews" ? "is-active" : ""}" data-ptab="reviews">
              ${isHu ? "Vélemények" : "Reviews"}
            </button>
          </div>

          ${tabContent}
        </div>

        ${renderTabBar("fav")}
      `;

      document.getElementById("szaki-back-3").addEventListener("click", () => goToStep(3, false));
      document.getElementById("szaki-fav-btn").addEventListener("click", () => {
        state.favorited = !state.favorited;
        state.heartPop = true;
        renderScreen();
      });
      screen.querySelectorAll(".szaki-ptab").forEach((tab) => {
        tab.addEventListener("click", () => {
          state.profileTab = tab.dataset.ptab;
          renderScreen();
        });
      });
      screen.querySelectorAll(".slot-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedSlotIndex = Number(btn.dataset.slotIdx);
          renderScreen();
        });
      });
      document.getElementById("szaki-confirm-btn").addEventListener("click", () => goToStep(5, false));
      bindTabBar(screen);
      return;
    }

    // SCREEN 5: BOOKING CONFIRMED
    screen.innerHTML = `
      <div class="szaki-screen-body ${animClass}">
        <div class="confirm-banner szaki-stagger-item" style="background:var(--szaki-green-soft);color:var(--szaki-green);display:flex;align-items:flex-start;gap:0.55rem;">
          <svg class="szaki-check-svg" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="none" stroke="rgba(26,147,111,0.25)" stroke-width="2"></circle>
            <path class="szaki-check-path" d="M7.5 12.4l3 3 6.2-6.4"></path>
          </svg>
          <div>
            <strong>${isHu ? "Foglalás visszaigazolva" : "Booking confirmed"}</strong>
            <span class="confirm-eta">${isHu ? "Kiérkezés 2 órán belül" : "Arrival within 2 hours"}</span>
            <span class="confirm-desc">${isHu ? "A kazánhiba adatlapját és márkáját automatikusan elküldtük a szakembernek." : "Diagnostic brief and boiler brand automatically shared with your specialist."}</span>
          </div>
        </div>

        <div class="ai-card szaki-stagger-item">
          <div class="pro-head" style="margin-bottom:0.2rem;">
            <div class="pro-avatar" style="background:var(--szaki-blue);" aria-hidden="true">${chosenPro.initials}</div>
            <div>
              <div class="pro-name">${chosenPro.name}</div>
              <div class="pro-badge" style="color:var(--szaki-green);">${I.check} ${sc.trade}, ★ ${chosenPro.rating}</div>
            </div>
          </div>
          <div class="estimate-row">
            <div>
              <span class="est-label">${isHu ? "Érkezési ablak" : "Arrival slot"}</span>
              <span class="est-val">${chosenSlot}</span>
            </div>
            <div>
              <span class="est-label">${isHu ? "Rögzített ársáv" : "Locked estimate"}</span>
              <span class="est-val">${sc.priceRange}</span>
            </div>
          </div>
        </div>

        <div class="status-track szaki-stagger-item">
          <div class="track-step is-active">
            <span class="track-dot" style="background:var(--szaki-green);"></span>
            <span>${isHu ? "1. Időpont és hibaadatlap elküldve" : "1. Slot and diagnostic brief sent"}</span>
          </div>
          <div class="track-step">
            <span class="track-dot"></span>
            <span>${isHu ? "2. Szakember úton (értesítés érkezés előtt)" : "2. Specialist en route (notification before arrival)"}</span>
          </div>
          <div class="track-step">
            <span class="track-dot"></span>
            <span>${isHu ? "3. Javítás kész, fizetés és képes értékelés appon belül" : "3. Problem solved, in-app payment and photo review"}</span>
          </div>
        </div>

        <button type="button" class="app-btn-primary" id="szaki-restart-btn" style="background:var(--szaki-slate);">
          ${isHu ? "Vissza a főoldalra ↺" : "Back to home ↺"}
        </button>
      </div>

      ${renderTabBar("account")}
    `;

    document.getElementById("szaki-restart-btn").addEventListener("click", () => {
      goToStep(1, false);
    });
    bindTabBar(screen);
  }

  function render() {
    renderMultiScreenGallery();
    renderStepper();
    renderScreen();
    renderRationale();
  }

  return { init, setLang };
})();
