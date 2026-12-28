(() => {
  const PROJECTS = [
    {
      id: "adult-income-pipeline",
      title: "Adult Income ML Pipeline",
      category: "ml",
      categoryLabel: "Flagship End-to-End ML",
      live: false,
      badgeText: "ROC-AUC 0.926",
      featured: true,
      summary:
        "Production-style ML pipeline on 48,790 UCI Adult records: 5-fold Stratified CV (4 models), leak-free OOF threshold tuning, calibration, fairness audit, CLI, FastAPI, Docker & GitHub Actions CI.",
      tags: ["Scikit-learn", "HistGradientBoosting", "FastAPI", "Docker", "Fairness Audit", "CI/CD"],
      workflow: [
        "Benchmarked 4 models with 5-fold Stratified CV on 39,032 training rows: Dummy (0.500), LogisticRegression (0.9056), RandomForest (0.9181), HistGradientBoosting (0.9280 ROC-AUC).",
        "Tuned F1 decision threshold strictly on out-of-fold train predictions (0.50 → 0.36), lifting held-out F1 from 0.7099 to 0.7256 and Recall from 0.6567 to 0.7783 (ROC-AUC 0.9260, PR-AUC 0.8208, Brier 0.0897).",
        "Generated 6 visual reports including probability calibration curve, permutation feature importance, and subgroup fairness slice audit by sex (Female ROC-AUC 0.9364 vs Male 0.9092).",
        "Packaged with modular src/ code, CLI predictor, FastAPI + Pydantic v2 endpoints, Dockerfile, unit tests, and GitHub Actions CI (Python 3.11 & 3.12)."
      ],
      limitation:
        "Educational benchmark on 1994 US Census data; exhibits subgroup TPR/FPR gaps under a single global threshold and should never be used for credit, hiring, or high-impact decisions.",
      runCmd: "git clone https://github.com/m0hamedatef33/adult-income-ml-pipeline.git && cd adult-income-ml-pipeline && pip install -r requirements-dev.txt && python -m adult_income.train",
      repoUrl: "https://github.com/m0hamedatef33/adult-income-ml-pipeline",
      liveUrl: null
    },
    {
      id: "ciphers-lab",
      title: "Classical Ciphers Lab",
      category: "webapp",
      categoryLabel: "Live Web App · PWA",
      live: true,
      featured: true,
      summary:
        "Interactive, offline-capable web app implementing 9 classical encryption & decryption algorithms with step-by-step visual explanations.",
      tags: ["HTML5", "CSS3", "JavaScript", "PWA", "InfoSec"],
      workflow: [
        "Implemented 9 classical ciphers: Caesar, Monoalphabetic, Vigenere, Hill, Playfair, Vernam, One-Time Pad, Row Transposition, and Rail Fence.",
        "Added encrypt/decrypt modes, custom key validation, one-click example generation, and swap/copy controls.",
        "Packaged as a Progressive Web App (manifest.json + service worker) for offline browser use.",
        "Deployed live on GitHub Pages with a responsive dark interface and zero external runtime dependencies."
      ],
      limitation:
        "Educational classical ciphers only — intentionally not intended for securing real-world sensitive information.",
      runCmd: "git clone https://github.com/m0hamedatef33/ciphers.git && cd ciphers && python -m http.server 8000",
      repoUrl: "https://github.com/m0hamedatef33/ciphers",
      liveUrl: "https://m0hamedatef33.github.io/ciphers/"
    },
    {
      id: "adult-census",
      title: "Adult Census Income",
      category: "ml",
      categoryLabel: "Classification & EDA",
      live: false,
      featured: false,
      summary:
        "Executed notebook with EDA plots and a Scikit-learn preprocessing + balanced Logistic Regression baseline predicting income bands (Accuracy 0.8045, ROC-AUC 0.9022, >50K F1 0.68 on 9,758 test rows).",
      tags: ["Python", "Scikit-learn", "Pipeline", "ColumnTransformer", "EDA"],
      workflow: [
        "Explored demographic distributions, categorical cardinalities, and missing values in the Adult Census dataset.",
        "Separated numeric and categorical features using Scikit-learn ColumnTransformer for clean, leak-free preprocessing.",
        "Built a reproducible Pipeline pairing preprocessing with LogisticRegression(class_weight='balanced', max_iter=1000).",
        "Structured for straightforward upgrade to cross-validation, tree ensembles, and threshold tuning."
      ],
      limitation:
        "Requires placing adult.csv locally. Historical census datasets carry social biases and should be used for learning and benchmarking only.",
      runCmd: "pip install -r requirements.txt && jupyter notebook projects/adult-census-income/Adult_Census_Income_EDA_Classification.ipynb",
      repoUrl: "https://github.com/m0hamedatef33/Mohamedatef/tree/main/projects/adult-census-income",
      liveUrl: null
    },
    {
      id: "advertising-sales",
      title: "Advertising Sales Prediction",
      category: "ml",
      categoryLabel: "Regression",
      live: false,
      featured: false,
      summary:
        "Supervised regression workflow using multi-channel ad spend and influencer tier features, complete with MSE/R² evaluation and joblib serialization.",
      tags: ["Python", "Pandas", "Scikit-learn", "Regression", "joblib"],
      workflow: [
        "Loaded Advertising_Data_Set.csv, audited schema, duplicates, and missing values.",
        "Encoded the categorical Influencer feature (Nano, Micro, Macro, Mega) and handled outliers across channel columns.",
        "Performed train/test split, standardized numeric features with StandardScaler, and trained Linear Regression.",
        "Evaluated predictions with MSE and R², tested sample inference, and exported model + scaler artifacts via joblib."
      ],
      limitation:
        "External dataset (Advertising_Data_Set.csv) is not committed to Git; run locally with the CSV to regenerate evaluation metrics and .joblib files.",
      runCmd: "pip install -r requirements.txt && jupyter notebook projects/advertising-sales-prediction/Advertising_Sales_Prediction.ipynb",
      repoUrl: "https://github.com/m0hamedatef33/Mohamedatef/tree/main/projects/advertising-sales-prediction",
      liveUrl: null
    },
    {
      id: "polynomial-regression",
      title: "Polynomial Regression",
      category: "ml",
      categoryLabel: "Supervised Learning",
      live: false,
      featured: false,
      summary:
        "Side-by-side study comparing simple Linear Regression against degree-4 Polynomial Regression on nonlinear position-salary data.",
      tags: ["Python", "NumPy", "Scikit-learn", "Matplotlib"],
      workflow: [
        "Loaded Position_Salaries.csv mapping ordinal position levels to salaries.",
        "Trained a baseline Linear Regression model and a degree-4 PolynomialFeatures regression model.",
        "Plotted both curves against observed samples using a fine prediction grid (step 0.1).",
        "Compared point predictions at an intermediate level (6.5) to illustrate nonlinear curve fitting."
      ],
      limitation:
        "Small educational dataset intended to demonstrate nonlinear feature expansion rather than production salary estimation.",
      runCmd: "pip install -r requirements.txt && jupyter notebook projects/polynomial-regression/Polynomial_Regression.ipynb",
      repoUrl: "https://github.com/m0hamedatef33/Mohamedatef/tree/main/projects/polynomial-regression",
      liveUrl: null
    },
    {
      id: "black-friday-eda",
      title: "Black Friday EDA",
      category: "eda",
      categoryLabel: "Exploratory Data Analysis",
      live: false,
      featured: false,
      summary:
        "Large-table exploratory analysis covering 233,599 customer and product records, demographic segments, categories, and missing-value audits.",
      tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA"],
      workflow: [
        "Ingested 233,599 customer/product rows (11 columns) and inspected schema, types, and null ratios.",
        "Analyzed customer demographic distributions across age, gender, city category, and stay duration.",
        "Examined product-category frequency patterns and structured visual summaries with Seaborn & Matplotlib."
      ],
      limitation:
        "Scope note: the supplied CSV omits a purchase-amount column, so this study strictly covers demographics, categories, and data quality rather than revenue.",
      runCmd: "pip install -r requirements.txt && jupyter notebook projects/black-friday-eda/Black_Friday_EDA.ipynb",
      repoUrl: "https://github.com/m0hamedatef33/Mohamedatef/tree/main/projects/black-friday-eda",
      liveUrl: null
    },
    {
      id: "ufo-sightings-eda",
      title: "UFO Sightings EDA",
      category: "eda",
      categoryLabel: "Spatiotemporal EDA",
      live: false,
      featured: false,
      summary:
        "Datetime parsing, text normalization, and spatiotemporal exploration of report frequencies by year, month, hour, shape, state, and city.",
      tags: ["Python", "Pandas", "Time Analysis", "Seaborn"],
      workflow: [
        "Normalized column names, trimmed string categories, and parsed timestamps with pd.to_datetime(errors='coerce').",
        "Extracted year, month, and hour features to inspect temporal reporting trends and seasonality.",
        "Ranked frequent locations (state/city) and reported object shapes using clear visual charts."
      ],
      limitation:
        "Dataset captures self-reported sightings rather than verified events; findings describe reporting behavior only.",
      runCmd: "pip install -r requirements.txt && jupyter notebook projects/ufo-sightings-eda/UFO_Sightings_EDA.ipynb",
      repoUrl: "https://github.com/m0hamedatef33/Mohamedatef/tree/main/projects/ufo-sightings-eda",
      liveUrl: null
    }
  ];

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Theme toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // Mobile nav
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");
  mobileToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  async function copyText(text, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label);
    }
  }

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      e.stopPropagation();
      const val = copyBtn.getAttribute("data-copy");
      if (val) copyText(val, `Copied: ${val}`);
    }
  });

  // Render projects
  const grid = document.getElementById("projects-grid");
  function renderProjects(filter = "all") {
    if (!grid) return;
    const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    grid.innerHTML = "";
    list.forEach((p) => {
      const card = document.createElement("article");
      card.className = `project-card${p.featured ? " featured" : ""}`;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Open details for ${p.title}`);
      card.innerHTML = `
        <div class="project-top">
          <span class="project-cat">${p.categoryLabel}</span>
          ${p.live ? '<span class="live-badge">LIVE</span>' : (p.badgeText ? `<span class="live-badge">${p.badgeText}</span>` : "")}
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="project-tags">
          ${p.tags.map((t) => `<span class="tag-chip">${t}</span>`).join("")}
        </div>
        <div class="project-footer">
          <span>View case study →</span>
          ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" data-live-link>Launch App ↗</a>` : ""}
        </div>
      `;
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-live-link]")) return;
        openModal(p);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(p);
        }
      });
      grid.appendChild(card);
    });
  }
  renderProjects("all");

  // Filters
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter || "all");
    });
  });

  // Modal
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function openModal(p) {
    if (!modal || !modalBody) return;
    modalBody.innerHTML = `
      <div class="project-top" style="padding-right: 2.5rem;">
        <span class="project-cat">${p.categoryLabel}</span>
        ${p.live ? '<span class="live-badge">LIVE ON GITHUB PAGES</span>' : ""}
      </div>
      <h2 id="modal-title" style="margin: 0 0 0.6rem; font-size: 1.55rem; letter-spacing: -0.02em;">${p.title}</h2>
      <p style="margin: 0; color: var(--text-soft);">${p.summary}</p>

      <div class="modal-section">
        <h4>Workflow &amp; Highlights</h4>
        <ul class="clean-list">
          ${p.workflow.map((w) => `<li>${w}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h4>Tech Stack</h4>
        <div class="pill-group">
          ${p.tags.map((t) => `<span class="pill">${t}</span>`).join("")}
        </div>
      </div>

      <div class="modal-section">
        <h4>Scope &amp; Dataset Note</h4>
        <p style="margin: 0; color: var(--muted); font-size: 0.9rem;">${p.limitation}</p>
      </div>

      <div class="modal-section">
        <h4>Run Locally</h4>
        <div class="code-box">
          <code>${p.runCmd}</code>
          <button type="button" class="copy-mini" data-copy="${p.runCmd.replace(/"/g, "&quot;")}">Copy</button>
        </div>
      </div>

      <div class="modal-actions">
        ${p.liveUrl ? `<a class="btn btn-primary" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Launch Live App ↗</a>` : ""}
        <a class="btn btn-outline" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">View on GitHub</a>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  // Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Subtle Neural Canvas Background
  const canvas = document.getElementById("neural-canvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const nodes = [];
    const COUNT = 44;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.5 + Math.random() * 1.4
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isLight = root.getAttribute("data-theme") === "light";
      const nodeColor = isLight ? "rgba(2, 132, 199, 0.55)" : "rgba(56, 189, 248, 0.55)";
      const lineBase = isLight ? "2, 132, 199" : "56, 189, 248";

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.18;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
})();
