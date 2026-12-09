// AGM Lab — Executive Architecture, Theme Switcher, Zero-Flicker Telemetry & Neural Canvas

const SCOPE_PRESETS = {
  ai: {
    timeline: "Est. Delivery: 2–5 Weeks",
    focus: "AI Agent & LLM Product",
    items: [
      "Custom autonomous AI agents, RAG knowledge search & MCP tool integrations",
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
      "Complete 6-Pillar QA audit, edge CDN launch & founder handover"
    ],
    serviceValue: "Full-Stack Launch (Web + AI + Growth)"
  }
};

const PILLAR_DETAILS = {
  1: {
    title: "Pillar 01 · Plan",
    text: "We align business goals, target audience, system architecture, and measurable KPIs before writing a single line of code."
  },
  2: {
    title: "Pillar 02 · Create Tasks",
    text: "Complex builds are broken into an atomic, prioritized task ledger with crystal-clear acceptance criteria."
  },
  3: {
    title: "Pillar 03 · Execute",
    text: "Modular engineering & AI sprints ship clean, maintainable components with zero bloat or duplicated logic."
  },
  4: {
    title: "Pillar 04 · Review",
    text: "Every screen, prompt, and API endpoint passes strict UI/UX, security, and copy review."
  },
  5: {
    title: "Pillar 05 · QA Test",
    text: "End-to-end verification across Desktop (1440px) and Mobile (390px) ensures smooth layout stability and zero regressions."
  },
  6: {
    title: "Pillar 06 · Deploy",
    text: "Zero-downtime global edge deployment with HTTPS, indexing, performance telemetry, and live monitoring."
  }
};

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  const meta = document.getElementById("themeColorMeta");
  if (meta) meta.setAttribute("content", next === "light" ? "#FAF9F6" : "#090A0C");
  try { localStorage.setItem("agm_theme", next); } catch (_) {}
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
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

function selectPillar(num) {
  const info = PILLAR_DETAILS[num];
  if (!info) return;

  document.querySelectorAll(".pillar-card").forEach((card) => {
    card.classList.toggle("active", Number(card.dataset.pillar) === num);
  });

  const titleEl = document.getElementById("pillarDetailTitle");
  const textEl = document.getElementById("pillarDetailText");
  if (titleEl) titleEl.textContent = info.title;
  if (textEl) textEl.textContent = info.text;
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

// 1. Subtle Architectural Neural Lattice (Adaptive to Light/Dark, restrained contrast)
function initNeuralCanvas() {
  const canvas = document.getElementById("neuralCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

  function resize() {
    const hero = canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const count = window.innerWidth < 680 ? 24 : 44;
  const nodes = Array.from({ length: count }, (_, i) => ({
    x: (Math.random() - 0.5) * 1.6,
    y: (Math.random() - 0.5) * 1.2,
    z: Math.random() * 0.9 + 0.15,
    vx: (Math.random() - 0.5) * 0.0009,
    vy: (Math.random() - 0.5) * 0.0009,
    vz: (Math.random() - 0.5) * 0.0005,
    isAccent: i % 4 === 0
  }));

  const heroEl = canvas.parentElement;
  heroEl.addEventListener("pointermove", (e) => {
    const r = heroEl.getBoundingClientRect();
    pointer.targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  heroEl.addEventListener("pointerleave", () => {
    pointer.targetX = 0;
    pointer.targetY = 0;
  });

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    pointer.x += (pointer.targetX - pointer.x) * 0.05;
    pointer.y += (pointer.targetY - pointer.y) * 0.05;

    const projected = nodes.map((n) => {
      if (!reducedMotion) {
        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;
        if (n.x < -0.9 || n.x > 0.9) n.vx *= -1;
        if (n.y < -0.7 || n.y > 0.7) n.vy *= -1;
        if (n.z < 0.15 || n.z > 1.1) n.vz *= -1;
      }
      const depth = 1.1 / (n.z + 0.35);
      const px = width * 0.5 + (n.x - pointer.x * 0.1 * n.z) * width * 0.52 * depth;
      const py = height * 0.5 + (n.y - pointer.y * 0.1 * n.z) * height * 0.56 * depth;
      return { px, py, depth, isAccent: n.isAccent };
    });

    const maxDist = window.innerWidth < 680 ? 105 : 138;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dist = Math.hypot(a.px - b.px, a.py - b.py);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * (isLight ? 0.14 : 0.18);
          ctx.strokeStyle = a.isAccent || b.isAccent
            ? `rgba(13, 148, 136, ${alpha * 1.4})`
            : (isLight ? `rgba(15, 23, 42, ${alpha})` : `rgba(244, 244, 245, ${alpha})`);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.stroke();
        }
      }
    }

    for (const p of projected) {
      const radius = Math.max(1.1, Math.min(2.6, p.depth * 1.2));
      ctx.fillStyle = p.isAccent
        ? "rgba(20, 184, 166, 0.72)"
        : (isLight ? "rgba(15, 23, 42, 0.28)" : "rgba(244, 244, 245, 0.36)");
      ctx.beginPath();
      ctx.arc(p.px, p.py, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reducedMotion) requestAnimationFrame(renderFrame);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(renderFrame);
}

// 2. Subtle Spotlight on Cards (No bouncy tilt)
function initSpotlightEffects() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll(".bento-spotlight").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

// 3. Zero-Flicker Single-Line 6-Pillar Pulse Loop
function initLiveTelemetryPulse() {
  const labels = [
    "01 · Plan",
    "02 · Tasks",
    "03 · Execute",
    "04 · Review",
    "05 · QA Test",
    "06 · Deploy"
  ];
  const labelEl = document.getElementById("livePillarLabel");
  const bars = document.querySelectorAll(".pulse-bars .pbar");
  if (!labelEl || !bars.length) return;

  let step = 0;
  setInterval(() => {
    step = (step + 1) % 6;
    labelEl.textContent = labels[step];
    bars.forEach((bar, idx) => bar.classList.toggle("active", idx <= step));
  }, 1800);
}

// 4. Scroll Progress + Instant Crisp Entrance (Zero opacity:0 flash)
function initMotionAndScroll() {
  const progressEl = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    if (!progressEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressEl.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
  }, { passive: true });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") return;

  window.gsap.registerPlugin(window.ScrollTrigger);
  window.gsap.from(".gsap-bento", {
    scrollTrigger: { trigger: ".bento-grid", start: "top 88%", once: true },
    y: 16,
    duration: 0.45,
    stagger: 0.06,
    ease: "power2.out",
    clearProps: "transform"
  });
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    const saved = localStorage.getItem("agm_theme");
    if (saved === "light" || saved === "dark") applyTheme(saved);
  } catch (_) {}
  selectScope("ai");
  selectPillar(1);
  initNeuralCanvas();
  initSpotlightEffects();
  initLiveTelemetryPulse();
  initMotionAndScroll();
});
