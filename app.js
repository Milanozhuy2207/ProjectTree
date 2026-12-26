(function () {
  const LANG_KEY = "roadmap_tree_lang_v1";
  const FB_KEY = "roadmap_tree_feedback_v1";
  const API_URL = "/api/feedback";

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  let currentLang =
    urlLang === "en" || urlLang === "vi"
      ? urlLang
      : localStorage.getItem(LANG_KEY) || "vi";

  const pillarsRow = document.getElementById("pillars-row");
  const langButtons = document.querySelectorAll(".lang-btn");
  const paceButtons = document.querySelectorAll(".pace-btn");
  const paceSummaryEl = document.getElementById("pace-summary");

  let selectedPace = 1;

  // Detail modal elements
  const detailModal = document.getElementById("detail-modal");
  const detailPillar = document.getElementById("detail-pillar");
  const detailTitle = document.getElementById("detail-title");
  const detailSub = document.getElementById("detail-sub");
  const detailQuarterBanner = document.getElementById("detail-quarter-banner");
  const detailSessions = document.getElementById("detail-sessions");
  const detailToFeedback = document.getElementById("detail-to-feedback");

  // Rules modal elements
  const rulesModal = document.getElementById("rules-modal");
  const rulesList = document.getElementById("rules-list");
  const algoTable = document.getElementById("algo-table");
  const reviewList = document.getElementById("review-list");

  // Feedback modal elements
  const fbModal = document.getElementById("feedback-modal");
  const fbForm = document.getElementById("feedback-form");
  const fbParent = document.getElementById("fb-parent");
  const fbTopic = document.getElementById("fb-topic");
  const fbMsg = document.getElementById("fb-msg");
  const fbStatus = document.getElementById("fb-status");
  const fbList = document.getElementById("fb-list");
  const fbCount = document.getElementById("fb-count");
  const cornerFbCount = document.getElementById("corner-fb-count");
  const starButtons = document.querySelectorAll("#star-row .star");
  const submitBtn = fbForm.querySelector('button[type="submit"]');

  let selectedRating = 5;
  let currentDetailTopic = "";
  let cachedFeedbacks = loadLocalFeedbacks();

  const ICONS = {
    "database-code":
      '<svg class="icon-svg icon-pillar" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/></svg>',
    globe:
      '<svg class="icon-svg icon-pillar" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13.5 13.5 0 0 1 3.6 9 13.5 13.5 0 0 1-3.6 9 13.5 13.5 0 0 1-3.6-9A13.5 13.5 0 0 1 12 3z"/></svg>',
    "ai-chip":
      '<svg class="icon-svg icon-pillar" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    target:
      '<svg class="icon-svg icon-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    code:
      '<svg class="icon-svg icon-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    book:
      '<svg class="icon-svg icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8z"/></svg>',
    homework:
      '<svg class="icon-svg icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg>',
    check:
      '<svg class="icon-svg icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
  };

  function t() {
    return window.UI_TEXT[currentLang];
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;

    const dict = t();
    document.title = dict.docTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });

    fbParent.placeholder = dict.phParent;
    fbMsg.placeholder = dict.phMsg;

    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    renderTimePlan();
    renderTree();
    renderRulesModalContent();
    renderFeedbacks();
  }

  function renderTimePlan() {
    const dict = t();
    paceButtons.forEach((btn) => {
      const p = Number(btn.dataset.pace);
      btn.textContent = dict.paceOptions[p];
      btn.classList.toggle("active", p === selectedPace);
    });
    paceSummaryEl.textContent = dict.paceSummary(selectedPace);
  }

  paceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPace = Number(btn.dataset.pace);
      renderTimePlan();
    });
  });

  function renderRulesModalContent() {
    const data = window.RULES_AND_ALGO[currentLang];
    rulesList.innerHTML = data.rules
      .map(
        (r) => `
        <div class="rule-card">
          <strong>${escapeHtml(r.title)}</strong>
          <span>${escapeHtml(r.desc)}</span>
        </div>`
      )
      .join("");

    const colQ = currentLang === "en" ? "Quarter" : "Quý";
    const colGoal = currentLang === "en" ? "Quarterly Goal" : "Mục tiêu cuối Quý";
    const colAlgo = currentLang === "en" ? "Parallel Algorithm Practice" : "Luyện Thuật toán song song";

    algoTable.innerHTML = `
      <thead>
        <tr>
          <th style="width:105px;">${colQ}</th>
          <th>${colGoal}</th>
          <th>${colAlgo}</th>
        </tr>
      </thead>
      <tbody>
        ${data.quarters
          .map(
            (q) => `
          <tr>
            <td><strong>${escapeHtml(q.q)}</strong></td>
            <td>${escapeHtml(q.goal)}</td>
            <td>${escapeHtml(q.algo)}</td>
          </tr>`
          )
          .join("")}
      </tbody>
    `;

    reviewList.innerHTML = data.reviews
      .map((item) => `<li>${ICONS.check}<span>${escapeHtml(item)}</span></li>`)
      .join("");
  }

  function renderTree() {
    const pillars = window.ROADMAP_TREE[currentLang];
    pillarsRow.innerHTML = "";

    pillars.forEach((pillar) => {
      const pillarEl = document.createElement("section");
      pillarEl.className = `pillar theme-${pillar.theme}`;

      const subBranchesHtml = pillar.subBranches
        .map(
          (sub, subIdx) => `
          <div class="sub-branch">
            <div class="sub-head">
              <div class="sub-title">${escapeHtml(sub.title)}</div>
              <span class="sub-span">${escapeHtml(sub.span)}</span>
            </div>
            <ul class="spine-list">
              ${sub.items
                .map(
                  (item, itemIdx) => `
                <li class="spine-item">
                  <button type="button" class="item-btn" data-pillar="${pillar.id}" data-sub="${subIdx}" data-item="${itemIdx}">
                    <span class="item-label">${escapeHtml(item.label)}</span>
                    <span class="item-detail">${escapeHtml(item.detail)}</span>
                  </button>
                </li>`
                )
                .join("")}
            </ul>
          </div>`
        )
        .join("");

      const outcomeHtml = pillar.bottomOutcome
        .map(
          (o) => `
          <div class="outcome-leaf">
            <span class="outcome-label">${escapeHtml(o.label)}</span>
            <span class="outcome-detail">${escapeHtml(o.detail)}</span>
          </div>`
        )
        .join("");

      pillarEl.innerHTML = `
        <div class="pillar-head">
          <span class="pillar-icon" aria-hidden="true">${ICONS[pillar.icon] || ""}</span>
          <div class="pillar-title-group">
            <h2 class="pillar-title">${escapeHtml(pillar.title)}</h2>
            <span class="pillar-span">${escapeHtml(pillar.span)}</span>
          </div>
        </div>
        <div class="pillar-stem" aria-hidden="true"></div>
        <div class="sub-branches">${subBranchesHtml}</div>
        <div class="bottom-stem" aria-hidden="true"></div>
        <div class="bottom-outcomes">${outcomeHtml}</div>
      `;

      pillarsRow.appendChild(pillarEl);
    });

    pillarsRow.querySelectorAll(".item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pillar = window.ROADMAP_TREE[currentLang].find((p) => p.id === btn.dataset.pillar);
        const sub = pillar.subBranches[Number(btn.dataset.sub)];
        const item = sub.items[Number(btn.dataset.item)];
        openDetailModal(pillar, sub, item);
      });
    });
  }

  function openDetailModal(pillar, sub, item) {
    const dict = t();
    currentDetailTopic = `${pillar.title} → ${sub.title} → ${item.label}`;
    detailPillar.textContent = `${pillar.title} (${pillar.span}) • ${sub.title}`;
    detailTitle.textContent = item.label;
    detailSub.textContent = item.detail;

    const qInfo =
      typeof item.quarterIdx === "number"
        ? window.RULES_AND_ALGO[currentLang].quarters[item.quarterIdx]
        : null;
    if (qInfo) {
      detailQuarterBanner.hidden = false;
      detailQuarterBanner.innerHTML = `
        <div class="quarter-banner-row">${ICONS.target}<span><strong>${escapeHtml(dict.quarterGoalLabel)} (${escapeHtml(qInfo.q)}):</strong> ${escapeHtml(qInfo.goal)}</span></div>
        <div class="quarter-banner-row">${ICONS.code}<span><strong>${escapeHtml(dict.algoBannerLabel)}:</strong> ${escapeHtml(qInfo.algo)}</span></div>
      `;
    } else {
      detailQuarterBanner.hidden = true;
    }

    detailSessions.innerHTML = item.sessions
      .map(
        (s) => `
        <article class="session-card">
          <div class="session-card-head">
            <span class="session-badge">${escapeHtml(s.num)}</span>
            <h4 class="session-card-title">${escapeHtml(s.title)}</h4>
          </div>
          <div class="session-block session-lesson">
            <span class="session-block-label">${ICONS.book}${escapeHtml(dict.lessonLabel)}:</span>
            <span>${escapeHtml(s.lesson)}</span>
          </div>
          <div class="session-block session-homework">
            <span class="session-block-label">${ICONS.homework}${escapeHtml(dict.homeworkLabel)}:</span>
            <span>${escapeHtml(s.homework)}</span>
          </div>
        </article>`
      )
      .join("");
    detailModal.hidden = false;
  }

  function closeDetailModal() {
    detailModal.hidden = true;
  }

  function openFeedbackModal(prefillTopic) {
    if (prefillTopic) {
      fbTopic.value = prefillTopic;
    } else if (!fbTopic.value) {
      fbTopic.value = t().rootTitle;
    }
    fbModal.hidden = false;
    syncFeedbacksFromServer();
  }

  function closeFeedbackModal() {
    fbModal.hidden = true;
  }

  // Feedback storage (Cloud Vercel Blob via /api/feedback, with localStorage fallback)
  function loadLocalFeedbacks() {
    try {
      const raw = localStorage.getItem(FB_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return [];
  }

  function saveLocalFeedbacks(items) {
    try {
      localStorage.setItem(FB_KEY, JSON.stringify(items));
    } catch (_) {}
  }

  async function syncFeedbacksFromServer() {
    try {
      const res = await fetch(API_URL, { cache: "no-store" });
      if (!res.ok) return;
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) return;
      const data = await res.json();
      if (Array.isArray(data.items)) {
        cachedFeedbacks = data.items;
        saveLocalFeedbacks(cachedFeedbacks);
        renderFeedbacks();
      }
    } catch (_) {
      // Offline or local static preview: keep localStorage cache
    }
  }

  function updateStars(val) {
    selectedRating = val;
    starButtons.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.val) <= val);
    });
  }

  function renderFeedbacks() {
    const items = cachedFeedbacks;
    fbCount.textContent = String(items.length);
    cornerFbCount.textContent = String(items.length);

    if (items.length === 0) {
      fbList.innerHTML = `<p style="font-size:0.84rem;color:#64748b;">${escapeHtml(t().fbEmpty)}</p>`;
      return;
    }

    const locale = currentLang === "en" ? "en-US" : "vi-VN";
    fbList.innerHTML = items
      .map((it) => {
        const stars = "★".repeat(it.rating) + "☆".repeat(5 - it.rating);
        return `
          <article class="fb-card">
            <div class="fb-card-top">
              <span>${escapeHtml(it.parent)}</span>
              <span class="fb-card-stars">${stars}</span>
            </div>
            ${it.topic ? `<span class="fb-card-topic">${escapeHtml(it.topic)}</span>` : ""}
            <p>${escapeHtml(it.message)}</p>
            <div class="fb-card-time">${new Date(it.createdAt).toLocaleString(locale)}</div>
          </article>
        `;
      })
      .join("");
  }

  // Events
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById("open-rules-btn").addEventListener("click", () => {
    rulesModal.hidden = false;
  });
  document.getElementById("close-rules-modal").addEventListener("click", () => {
    rulesModal.hidden = true;
  });
  rulesModal.addEventListener("click", (e) => {
    if (e.target === rulesModal) rulesModal.hidden = true;
  });

  document.getElementById("open-feedback-btn").addEventListener("click", () => openFeedbackModal());
  document.getElementById("print-btn").addEventListener("click", () => window.print());
  document.getElementById("close-detail-modal").addEventListener("click", closeDetailModal);
  document.getElementById("close-feedback-modal").addEventListener("click", closeFeedbackModal);

  detailToFeedback.addEventListener("click", () => {
    closeDetailModal();
    openFeedbackModal(currentDetailTopic);
  });

  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeDetailModal();
  });

  fbModal.addEventListener("click", (e) => {
    if (e.target === fbModal) closeFeedbackModal();
  });

  starButtons.forEach((btn) => {
    btn.addEventListener("click", () => updateStars(Number(btn.dataset.val)));
  });

  fbForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const parent = fbParent.value.trim() || t().defaultParentName;
    const message = fbMsg.value.trim();
    const topic = fbTopic.value.trim();
    if (!message) return;

    const payload = { parent, topic, rating: selectedRating, message };
    submitBtn.disabled = true;

    let savedItem = null;
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = await res.json();
        savedItem = data.item;
      }
    } catch (_) {
      // Fall back to local storage when running locally without Vercel Functions
    } finally {
      submitBtn.disabled = false;
    }

    if (!savedItem) {
      savedItem = {
        id: Date.now(),
        parent,
        topic,
        rating: selectedRating,
        message,
        createdAt: new Date().toISOString(),
      };
    }

    cachedFeedbacks = [savedItem, ...cachedFeedbacks];
    saveLocalFeedbacks(cachedFeedbacks);
    renderFeedbacks();

    fbForm.reset();
    updateStars(5);
    fbStatus.textContent = t().fbSuccess;
    setTimeout(() => {
      fbStatus.textContent = "";
    }, 3500);
  });

  document.getElementById("btn-export-csv").addEventListener("click", () => {
    const items = cachedFeedbacks;
    const header =
      currentLang === "en"
        ? ["Timestamp", "Parent", "Topic", "Rating", "Feedback"]
        : ["Thoi gian", "Phu huynh", "Muc gop y", "Danh gia", "Noi dung"];
    const rows = items.map((i) =>
      [i.createdAt, i.parent, i.topic || "", i.rating, i.message]
        .map((c) => `"${String(c).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = "\uFEFF" + [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "roadmap-parent-feedback.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  applyLanguage(currentLang);
  syncFeedbacksFromServer();
})();
