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

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  const meta = document.getElementById("themeColorMeta");
  if (meta) meta.setAttribute("content", next === "dark" ? "#0C0D11" : "#F8F7F4");
  try { localStorage.setItem("agm_lab_theme", next); } catch (_) {}
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "light" ? "dark" : "light");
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

  if (timelineEl) timelineEl.textContent = data.timeline;
  if (focusEl) focusEl.textContent = data.focus;
  if (listEl) listEl.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
  if (serviceSelect) serviceSelect.value = data.serviceValue;
}

function selectServiceForBrief(serviceName) {
  const serviceSelect = document.getElementById("clientService");
  if (serviceSelect) serviceSelect.value = serviceName;
  const contact = document.getElementById("contact");
  if (contact) contact.scrollIntoView({ behavior: "smooth" });
  const nameInput = document.getElementById("clientName");
  if (nameInput) setTimeout(() => nameInput.focus(), 400);
}

function copyEmail() {
  const email = "vivekdvnath@gmail.com";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => showToast("Email copied: " + email));
  } else {
    showToast(email);
  }
}

function buildInquirySummary() {
  const name = (document.getElementById("clientName")?.value || "").trim();
  const contact = (document.getElementById("clientContact")?.value || "").trim();
  const service = (document.getElementById("clientService")?.value || "AI Product Development").trim();
  const details = (document.getElementById("clientDetails")?.value || "").trim();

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
  const mailtoUrl = `mailto:vivekdvnath@gmail.com?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`;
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

// Interactive Flowing Geometric Canvas in Hero
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  function resize() {
    const hero = canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const count = window.innerWidth < 680 ? 18 : 34;
  const pts = Array.from({ length: count }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0008,
    vy: (Math.random() - 0.5) * 0.0008,
    r: 1.5 + (i % 3) * 0.6,
    accent: i % 3 === 0
  }));

  const heroEl = canvas.parentElement;
  heroEl.addEventListener("pointermove", (e) => {
    const r = heroEl.getBoundingClientRect();
    pointer.tx = (e.clientX - r.left) / r.width - 0.5;
    pointer.ty = (e.clientY - r.top) / r.height - 0.5;
  });

  function frame() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    const coords = pts.map((p) => {
      if (!reducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
      }
      return {
        px: (p.x + pointer.x * 0.03) * width,
        py: (p.y + pointer.y * 0.03) * height,
        r: p.r,
        accent: p.accent
      };
    });

    const maxD = window.innerWidth < 680 ? 110 : 150;
    for (let i = 0; i < coords.length; i++) {
      const a = coords[i];
      for (let j = i + 1; j < coords.length; j++) {
        const b = coords[j];
        const d = Math.hypot(a.px - b.px, a.py - b.py);
        if (d < maxD) {
          const alpha = (1 - d / maxD) * (isDark ? 0.18 : 0.12);
          ctx.strokeStyle = (a.accent || b.accent)
            ? `rgba(67, 56, 202, ${alpha * 1.4})`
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
        ? (isDark ? "rgba(129, 140, 248, 0.7)" : "rgba(67, 56, 202, 0.45)")
        : (isDark ? "rgba(243, 244, 246, 0.35)" : "rgba(17, 19, 24, 0.2)");
      ctx.beginPath();
      ctx.arc(c.px, c.py, c.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reducedMotion) requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(frame);
}

// Spotlight + Magnetic CTA
function initInteractivePolish() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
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

// Animated Hero Counters + GSAP Scroll Choreography
function initAnimationsAndCounters() {
  const progressEl = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    if (!progressEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressEl.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
  }, { passive: true });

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
    window.gsap.from(".anim-card", {
      scrollTrigger: { trigger: ".bento-grid", start: "top 88%", once: true },
      y: 18,
      duration: 0.5,
      stagger: 0.07,
      ease: "power2.out",
      clearProps: "transform"
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    const saved = localStorage.getItem("agm_lab_theme");
    if (saved === "dark" || saved === "light") applyTheme(saved);
  } catch (_) {}
  selectShowcase("ai", false);
  startShowcaseCycle();
  selectScope("ai");
  initHeroCanvas();
  initInteractivePolish();
  initAnimationsAndCounters();
});
