// AGM Lab — Dynamic Motion, Interactive Hero Showcase & Responsive Controller

const SHOWCASE_MODES = {
  ai: {
    kicker: "AI PRODUCT ENGINE",
    title: "Autonomous Agents & Lead Copilots",
    desc: "Connect LLM workflows to your CRM, WhatsApp & knowledge base to qualify leads and automate support 24/7.",
    stat1: "-65%",
    lbl1: "Manual Ops",
    stat2: "24/7",
    lbl2: "Response"
  },
  web: {
    kicker: "WEB & SAAS ARCHITECTURE",
    title: "High-Speed Web Apps & Portals",
    desc: "Custom Next.js & API platforms built for mobile speed, enterprise security, and seamless conversion.",
    stat1: "<35ms",
    lbl1: "Edge TTFB",
    stat2: "99.9%",
    lbl2: "Uptime"
  },
  growth: {
    kicker: "GROWTH & MARKETING",
    title: "Conversion Funnels & Technical SEO",
    desc: "High-intent landing pages, search schema, and paid attribution funnels engineered to drive qualified calls.",
    stat1: "3.2×",
    lbl1: "Lead Lift",
    stat2: "100%",
    lbl2: "Tracked"
  }
};

const SCOPE_PRESETS = {
  ai: {
    timeline: "Est. Delivery: 2–5 Weeks",
    focus: "AI Agent & LLM Product",
    items: [
      "Custom autonomous AI agents, RAG knowledge search & tool integrations",
      "Multi-step workflow automation with human-in-the-loop approvals",
      "Strict reliability guardrails, latency tuning & API cost telemetry"
    ],
    serviceValue: "AI Product Development"
  },
  web: {
    timeline: "Est. Delivery: 2–4 Weeks",
    focus: "Production Web & SaaS",
    items: [
      "Custom Next.js / React frontend engineered for crisp responsive UX",
      "Scalable APIs, auth, database modeling & global edge deployment",
      "Core Web Vitals optimization, schema SEO & conversion tracking"
    ],
    serviceValue: "Web Development"
  },
  marketing: {
    timeline: "Est. Delivery: 1–3 Weeks",
    focus: "Growth Funnels & Acquisition",
    items: [
      "Conversion-focused landing architecture & interactive lead flows",
      "Technical SEO structure, indexing & search attribution",
      "Meta / Google campaign landing pages & automated CRM handoff"
    ],
    serviceValue: "Digital Marketing"
  },
  full: {
    timeline: "Est. Delivery: 4–6 Weeks",
    focus: "End-to-End Product + Growth",
    items: [
      "Full-stack web application + embedded AI workflow engine",
      "Go-to-market funnel, SEO architecture & lead capture automation",
      "Complete end-to-end QA verification, edge launch & founder handover"
    ],
    serviceValue: "Full-Stack Launch (Web + AI + Growth)"
  }
};

let activeShowKey = "ai";
let autoCycleTimer = null;

function applyTheme(theme, persist = false) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  const meta = document.getElementById("themeColorMeta");
  if (meta) meta.setAttribute("content", next === "dark" ? "#0C0D11" : "#F8F7F4");
  const toggleBtn = document.getElementById("themeToggle");
  if (toggleBtn) {
    const label = next === "dark" ? "Dark theme active — click monitor to switch to Light" : "Light theme active — click monitor to switch to Dark";
    toggleBtn.setAttribute("aria-label", label);
    toggleBtn.setAttribute("title", label);
    toggleBtn.setAttribute("aria-pressed", String(next === "dark"));
  }
  if (persist) {
    try { localStorage.setItem("agm_lab_theme", next); } catch (_) {}
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "light" ? "dark" : "light", true);
}

function initSystemThemeSync() {
  if (!window.matchMedia) return;
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  let saved = null;
  try { saved = localStorage.getItem("agm_lab_theme"); } catch (_) {}
  if (saved === "dark" || saved === "light") {
    applyTheme(saved, false);
  } else {
    applyTheme(mq.matches ? "dark" : "light", false);
  }
  const onChange = (e) => {
    try {
      const explicit = localStorage.getItem("agm_lab_theme");
      if (explicit === "dark" || explicit === "light") return;
    } catch (_) {}
    applyTheme(e.matches ? "dark" : "light", false);
  };
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", onChange);
  }
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__agmToastTimer);
  window.__agmToastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}

function toggleMobileMenu() {
  const drawer = document.getElementById("mobileDrawer");
  const btn = document.querySelector(".menu-toggle");
  if (!drawer) return;
  const isOpen = drawer.classList.toggle("open");
  if (btn) btn.setAttribute("aria-expanded", String(isOpen));
}

function closeMobileMenu() {
  const drawer = document.getElementById("mobileDrawer");
  const btn = document.querySelector(".menu-toggle");
  if (drawer) drawer.classList.remove("open");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function selectShowcase(key, manual = true) {
  const data = SHOWCASE_MODES[key];
  if (!data) return;
  activeShowKey = key;

  if (manual && autoCycleTimer) {
    clearInterval(autoCycleTimer);
    autoCycleTimer = null;
  }

  document.querySelectorAll(".show-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.show === key);
  });

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  set("showKicker", data.kicker);
  set("showTitle", data.title);
  set("showDesc", data.desc);
  set("showStat1", data.stat1);
  set("showLbl1", data.lbl1);
  set("showStat2", data.stat2);
  set("showLbl2", data.lbl2);
}

function startShowcaseCycle() {
  const keys = ["ai", "web", "growth"];
  autoCycleTimer = setInterval(() => {
    const next = keys[(keys.indexOf(activeShowKey) + 1) % keys.length];
    selectShowcase(next, false);
  }, 4200);
}

function selectScope(key) {
  const data = SCOPE_PRESETS[key];
  if (!data) return;

  document.querySelectorAll(".scope-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.scope === key);
  });

  const timelineEl = document.getElementById("scopeTimeline");
  const focusEl = document.getElementById("scopeFocus");
  const listEl = document.getElementById("scopeList");
  const serviceSelect = document.getElementById("clientService");
  const customizeBtn = document.getElementById("customizeScopeBtn");

  if (timelineEl) timelineEl.textContent = data.timeline;
  if (focusEl) focusEl.textContent = data.focus;
  if (listEl) {
    const nodes = data.items.map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    });
    listEl.replaceChildren(...nodes);
  }
  if (serviceSelect) serviceSelect.value = data.serviceValue;
  if (customizeBtn) {
    customizeBtn.setAttribute(
      "href",
      `/contact?track=${encodeURIComponent(data.serviceValue)}&scope=${encodeURIComponent(key)}`
    );
  }
}

function selectServiceForBrief(serviceName) {
  const serviceSelect = document.getElementById("clientService");
  if (!serviceSelect) {
    window.location.href = `/contact?track=${encodeURIComponent(serviceName)}`;
    return;
  }
  serviceSelect.value = serviceName;
  const contact = document.getElementById("contact");
  if (contact) contact.scrollIntoView({ behavior: "smooth" });
  const nameInput = document.getElementById("clientName");
  if (nameInput) setTimeout(() => nameInput.focus(), 400);
}

function applyUrlTrackPrefill() {
  const params = new URLSearchParams(window.location.search);
  const track = params.get("track");
  const scopeKey = params.get("scope");

  if (scopeKey && SCOPE_PRESETS[scopeKey] && document.querySelector(".scope-tab")) {
    selectScope(scopeKey);
  }
  const serviceSelect = document.getElementById("clientService");
  if (serviceSelect && track && ALLOWED_SERVICES.has(track)) {
    serviceSelect.value = track;
  }
}

function copyEmail() {
  const email = "vivekdvnath@gmail.com";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => showToast("Email copied: " + email));
  } else {
    showToast(email);
  }
}

const ALLOWED_SERVICES = new Set([
  "AI Product Development",
  "Web Development",
  "Digital Marketing",
  "Full-Stack Launch (Web + AI + Growth)"
]);

function sanitizeSingleLine(raw, maxLen) {
  return String(raw || "")
    .replace(/[\r\n\0\x00-\x1F\x7F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function buildInquirySummary() {
  const name = sanitizeSingleLine(document.getElementById("clientName")?.value, 80);
  const contact = sanitizeSingleLine(document.getElementById("clientContact")?.value, 120);
  const rawService = sanitizeSingleLine(document.getElementById("clientService")?.value, 60);
  const service = ALLOWED_SERVICES.has(rawService) ? rawService : "AI Product Development";
  const details = String(document.getElementById("clientDetails")?.value || "")
    .replace(/\0/g, "")
    .trim()
    .slice(0, 1500);

  if (!name || !contact || !details) {
    showToast("Please fill in your name, contact, and project brief.");
    return null;
  }

  return {
    name,
    contact,
    service,
    details,
    subject: `[AGM Lab Inquiry] ${service} — ${name}`,
    body: [
      `Client Name: ${name}`,
      `Email / WhatsApp: ${contact}`,
      `Service Track: ${service}`,
      ``,
      `Project Brief:`,
      details,
      ``,
      `Sent from https://agmlab.web.app`
    ].join("\n")
  };
}

function handleBriefSubmit(e) {
  e.preventDefault();
  const brief = buildInquirySummary();
  if (!brief) return;
  const mailtoUrl = `mailto:vivekdvnath@gmail.com?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`.slice(0, 1900);
  window.location.href = mailtoUrl;
  showToast("Opening email client with your formatted brief...");
}

function copyBriefText() {
  const brief = buildInquirySummary();
  if (!brief) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(brief.body).then(() => showToast("Brief copied! Paste into email or WhatsApp."));
  }
}

// Interactive Whole-Site Flowing Geometric Canvas
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let rafId = null;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth || document.documentElement.clientWidth || 1280;
    height = window.innerHeight || 720;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const count = window.innerWidth < 680 ? 16 : 32;
  const pts = Array.from({ length: count }, (_, i) => ({
    x: (i * 0.6180339887) % 1,
    y: (i * 0.381966 + 0.17) % 1,
    vx: ((i % 2 === 0 ? 1 : -1) * (0.00022 + (i % 4) * 0.00009)),
    vy: ((i % 3 === 0 ? -1 : 1) * (0.00018 + (i % 5) * 0.00007)),
    r: 1.4 + (i % 3) * 0.55,
    accent: i % 3 === 0
  }));

  window.addEventListener("pointermove", (e) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    pointer.tx = e.clientX / w - 0.5;
    pointer.ty = e.clientY / h - 0.5;
  }, { passive: true });

  function frame() {
    if (document.hidden) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    const coords = pts.map((p) => {
      if (!reducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
      }
      return {
        px: (p.x + pointer.x * 0.025) * width,
        py: (p.y + pointer.y * 0.025) * height,
        r: p.r,
        accent: p.accent
      };
    });

    const maxD = window.innerWidth < 680 ? 115 : 165;
    for (let i = 0; i < coords.length; i++) {
      const a = coords[i];
      for (let j = i + 1; j < coords.length; j++) {
        const b = coords[j];
        const d = Math.hypot(a.px - b.px, a.py - b.py);
        if (d < maxD) {
          const alpha = (1 - d / maxD) * (isDark ? 0.16 : 0.11);
          ctx.strokeStyle = (a.accent || b.accent)
            ? `rgba(67, 56, 202, ${alpha * 1.45})`
            : (isDark ? `rgba(243, 244, 246, ${alpha})` : `rgba(17, 19, 24, ${alpha})`);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.stroke();
        }
      }
    }

    for (const c of coords) {
      ctx.fillStyle = c.accent
        ? (isDark ? "rgba(129, 140, 248, 0.58)" : "rgba(67, 56, 202, 0.4)")
        : (isDark ? "rgba(243, 244, 246, 0.28)" : "rgba(17, 19, 24, 0.18)");
      ctx.beginPath();
      ctx.arc(c.px, c.py, c.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reducedMotion) rafId = requestAnimationFrame(frame);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reducedMotion && rafId === null) {
      rafId = requestAnimationFrame(frame);
    }
  });

  window.addEventListener("resize", resize, { passive: true });
  resize();
  rafId = requestAnimationFrame(frame);
}

// Spotlight + 3D Card Tilt + Magnetic CTA
function initInteractivePolish() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    const isTilt = card.classList.contains("tilt-card");
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      card.style.setProperty("--mx", `${px}px`);
      card.style.setProperty("--my", `${py}px`);

      if (isTilt && r.width > 0 && r.height > 0) {
        const nx = (px / r.width) - 0.5;
        const ny = (py / r.height) - 0.5;
        const rx = (-ny * 3.5).toFixed(2);
        const ry = (nx * 3.5).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    });

    if (isTilt) {
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    }
  });

  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

// Live Discipline Micro-Previews (Hover on Desktop + Scroll In-View on Mobile)
const AI_TOKEN_LINES = [
  "Agent: Qualifying inbound lead → synced",
  "RAG: Retrieved 4 SOP docs in 42ms",
  "CRM: Booked discovery slot · #204"
];

function initDisciplineAnimations() {
  const aiNodes = Array.from(document.querySelectorAll("[data-live-card='ai'] .mp-node"));
  const aiLineEl = document.getElementById("aiTokenLine");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (aiNodes.length && aiLineEl && !reducedMotion) {
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % aiNodes.length;
      aiNodes.forEach((n, i) => n.classList.toggle("active", i === idx));
      aiLineEl.textContent = AI_TOKEN_LINES[idx % AI_TOKEN_LINES.length];
    }, 2200);
  }

  const liveCards = Array.from(document.querySelectorAll("[data-live-card]"));
  if (!liveCards.length) return;

  if (reducedMotion) {
    liveCards.forEach((c) => c.classList.add("in-view"));
    return;
  }

  function updateVisibleLiveCards() {
    const vh = window.innerHeight || 800;
    liveCards.forEach((card) => {
      const r = card.getBoundingClientRect();
      const visible = r.top < vh * 0.92 && r.bottom > vh * 0.08;
      card.classList.toggle("in-view", visible);
    });
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("in-view", entry.isIntersecting));
    }, { threshold: 0.08 });
    liveCards.forEach((c) => io.observe(c));
  }
  window.addEventListener("scroll", updateVisibleLiveCards, { passive: true });
  window.addEventListener("resize", updateVisibleLiveCards, { passive: true });
  updateVisibleLiveCards();
  requestAnimationFrame(updateVisibleLiveCards);
}

function initJourneyScrollRail() {
  const wrap = document.querySelector(".journey-rail-wrap");
  const railEl = document.getElementById("journeyProgressLine");
  const journeySteps = Array.from(document.querySelectorAll(".journey-card[data-step]"));
  if (!wrap || !railEl || !journeySteps.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    railEl.style.transform = "scaleX(1)";
    journeySteps.forEach((s) => s.classList.add("step-lit"));
    return;
  }

  function updateJourneyRail() {
    const r = wrap.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const startY = vh * 0.88;
    const endY = vh * 0.25;
    const span = Math.max(1, (startY - endY) + r.height * 0.35);
    const p = Math.max(0, Math.min(1, (startY - r.top) / span));
    railEl.dataset.progress = p.toFixed(3);
    railEl.style.transform = `scaleX(${p.toFixed(3)})`;
    journeySteps.forEach((stepEl, i) => {
      const threshold = i === 0 ? 0.05 : i === 1 ? 0.40 : 0.75;
      stepEl.classList.toggle("step-lit", p >= threshold);
    });
  }

  window.addEventListener("scroll", updateJourneyRail, { passive: true });
  window.addEventListener("resize", updateJourneyRail, { passive: true });
  updateJourneyRail();
}

// Animated Hero Counters + GSAP Scroll Choreography
function initAnimationsAndCounters() {
  const progressEl = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    if (!progressEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressEl.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
  }, { passive: true });

  initDisciplineAnimations();
  initJourneyScrollRail();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll(".counter").forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    let step = 0;
    const steps = 18;
    const timer = setInterval(() => {
      step++;
      el.textContent = Math.round(target * (step / steps)) + suffix;
      if (step >= steps) {
        el.textContent = target + suffix;
        clearInterval(timer);
      }
    }, 30);
  });

  if (typeof window.gsap === "undefined") return;

  window.gsap.from(".anim-hero", {
    y: 14,
    duration: 0.48,
    stagger: 0.06,
    ease: "power2.out",
    clearProps: "transform"
  });

  if (typeof window.ScrollTrigger !== "undefined") {
    window.gsap.registerPlugin(window.ScrollTrigger);

    if (document.querySelector(".bento-grid .anim-card")) {
      window.gsap.from(".bento-grid .anim-card", {
        scrollTrigger: { trigger: ".bento-grid", start: "top 88%", once: true },
        y: 18,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform"
      });
    }

    document.querySelectorAll(".anim-reveal").forEach((el) => {
      window.gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        y: 14,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform"
      });
    });

    window.ScrollTrigger.refresh();
  }
}

function initEventBindings() {
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  const menuBtn = document.getElementById("menuToggle");
  if (menuBtn) menuBtn.addEventListener("click", toggleMobileMenu);

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", closeMobileMenu);
  });

  document.querySelectorAll(".show-tab[data-show]").forEach((btn) => {
    btn.addEventListener("click", () => selectShowcase(btn.dataset.show));
  });

  document.querySelectorAll("[data-service]").forEach((btn) => {
    btn.addEventListener("click", () => selectServiceForBrief(btn.dataset.service));
  });

  document.querySelectorAll(".scope-tab[data-scope]").forEach((btn) => {
    btn.addEventListener("click", () => selectScope(btn.dataset.scope));
  });

  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) copyEmailBtn.addEventListener("click", copyEmail);

  const copyBriefBtn = document.getElementById("copyBriefBtn");
  if (copyBriefBtn) copyBriefBtn.addEventListener("click", copyBriefText);

  const briefForm = document.getElementById("briefForm");
  if (briefForm) briefForm.addEventListener("submit", handleBriefSubmit);
}

document.addEventListener("DOMContentLoaded", () => {
  initSystemThemeSync();
  initEventBindings();
  selectShowcase("ai", false);
  if (document.querySelector(".hero-showcase")) startShowcaseCycle();
  selectScope("ai");
  applyUrlTrackPrefill();
  initHeroCanvas();
  initInteractivePolish();
  initAnimationsAndCounters();
});
