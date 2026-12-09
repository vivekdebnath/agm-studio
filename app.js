// AGM Studio — Obsidian 3D Neural Lattice + Bento Spotlight + GSAP Motion Controller

const SCOPE_PRESETS = {
  ai: {
    timeline: "Est. Delivery: 2–5 Weeks",
    focus: "AI Agent & LLM Product",
    items: [
      "Custom autonomous AI agents, RAG knowledge search & MCP tool integrations",
      "Multi-step workflow automation with human-in-the-loop approvals",
      "Strict guardrails, latency optimization & API cost telemetry"
    ],
    serviceValue: "AI Product Development"
  },
  web: {
    timeline: "Est. Delivery: 2–4 Weeks",
    focus: "Production Web & SaaS",
    items: [
      "Custom Next.js / React frontend with 60fps interactive motion",
      "Scalable APIs, auth, database modeling & edge deployment",
      "Core Web Vitals optimization, schema SEO & real-time analytics"
    ],
    serviceValue: "Web Development"
  },
  marketing: {
    timeline: "Est. Delivery: 1–3 Weeks",
    focus: "Growth Funnels & Acquisition",
    items: [
      "High-converting landing architecture & interactive lead magnets",
      "Technical SEO structure, indexing & conversion event tracking",
      "Meta / Google Ads landing optimization & automated CRM handoff"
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
    text: "Modular engineering & AI sprints ship clean, maintainable components with zero dead code or bloat."
  },
  4: {
    title: "Pillar 04 · Review",
    text: "Every screen, prompt, and API endpoint passes strict UI/UX, security, and copy review."
  },
  5: {
    title: "Pillar 05 · QA Test",
    text: "End-to-end verification across Desktop (1440px) and Mobile (390px) ensures smooth 60fps motion and zero regressions."
  },
  6: {
    title: "Pillar 06 · Deploy",
    text: "Zero-downtime global edge deployment with HTTPS, indexing, performance telemetry, and live monitoring."
  }
};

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
  if (nameInput) setTimeout(() => nameInput.focus(), 420);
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
    subject: `[AGM Studio Inquiry] ${service} — ${name}`,
    body: [
      `Client Name: ${name}`,
      `Email / WhatsApp: ${contact}`,
      `Service Track: ${service}`,
      ``,
      `Project Brief:`,
      details,
      ``,
      `Sent from https://agmstudioai.web.app`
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

// 1. 3D-Projected Interactive Neural Lattice Canvas
function initNeuralCanvas() {
  const canvas = document.getElementById("neuralCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

  function resize() {
    const hero = canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const count = window.innerWidth < 680 ? 32 : 60;
  const nodes = Array.from({ length: count }, (_, i) => ({
    x: (Math.random() - 0.5) * 1.6,
    y: (Math.random() - 0.5) * 1.2,
    z: Math.random() * 0.9 + 0.1,
    vx: (Math.random() - 0.5) * 0.0014,
    vy: (Math.random() - 0.5) * 0.0014,
    vz: (Math.random() - 0.5) * 0.0008,
    accent: i % 3 === 0 ? "cyan" : "violet"
  }));

  const heroEl = canvas.parentElement;
  heroEl.addEventListener("pointermove", (e) => {
    const r = heroEl.getBoundingClientRect();
    pointer.targetX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    pointer.targetY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    pointer.active = true;
  });
  heroEl.addEventListener("pointerleave", () => {
    pointer.targetX = 0;
    pointer.targetY = 0;
    pointer.active = false;
  });

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;

    const projected = nodes.map((n) => {
      if (!reducedMotion) {
        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;
        if (n.x < -0.9 || n.x > 0.9) n.vx *= -1;
        if (n.y < -0.7 || n.y > 0.7) n.vy *= -1;
        if (n.z < 0.15 || n.z > 1.1) n.vz *= -1;
      }
      const depth = 1.15 / (n.z + 0.35);
      const px = width * 0.5 + (n.x - pointer.x * 0.14 * n.z) * width * 0.52 * depth;
      const py = height * 0.5 + (n.y - pointer.y * 0.14 * n.z) * height * 0.58 * depth;
      return { px, py, depth, accent: n.accent };
    });

    const maxDist = window.innerWidth < 680 ? 110 : 145;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dist = Math.hypot(a.px - b.px, a.py - b.py);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.32;
          ctx.strokeStyle = a.accent === "cyan" || b.accent === "cyan"
            ? `rgba(6, 182, 212, ${alpha})`
            : `rgba(124, 58, 237, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.stroke();
        }
      }
    }

    for (const p of projected) {
      const radius = Math.max(1.2, Math.min(3.4, p.depth * 1.4));
      ctx.fillStyle = p.accent === "cyan" ? "rgba(34, 211, 238, 0.85)" : "rgba(167, 139, 250, 0.85)";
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

// 2. Bento Spotlight + Subtle 3D Tilt + Magnetic Buttons
function initInteractiveSurfaceEffects() {
  if (window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll(".bento-spotlight").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);

      if (card.classList.contains("tilt-card")) {
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 4;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
      }
    });

    card.addEventListener("pointerleave", () => {
      if (card.classList.contains("tilt-card")) card.style.transform = "";
    });
  });

  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

// 3. Hero Telemetry Live 6-Pillar Pulse Loop
function initLiveTelemetryPulse() {
  const labels = [
    "Pillar 01 → Plan",
    "Pillar 02 → Tasks",
    "Pillar 03 → Execute",
    "Pillar 04 → Review",
    "Pillar 05 → QA Test",
    "Pillar 06 → Deploy"
  ];
  const labelEl = document.getElementById("livePillarLabel");
  const bars = document.querySelectorAll(".pulse-bars .pbar");
  if (!labelEl || !bars.length) return;

  let step = 0;
  setInterval(() => {
    step = (step + 1) % 6;
    labelEl.textContent = labels[step];
    bars.forEach((bar, idx) => bar.classList.toggle("active", idx <= step));
  }, 1600);
}

// 4. Scroll Progress + GSAP ScrollTrigger Choreography (safe progressive enhancement)
function initMotionAndScroll() {
  const progressEl = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    if (!progressEl) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressEl.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
  }, { passive: true });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (typeof window.gsap === "undefined") return;

  window.gsap.from(".gsap-hero", {
    y: 22,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: "power3.out",
    clearProps: "transform,opacity"
  });

  if (typeof window.ScrollTrigger !== "undefined") {
    window.gsap.registerPlugin(window.ScrollTrigger);

    window.gsap.from(".gsap-bento", {
      scrollTrigger: { trigger: ".bento-grid", start: "top 86%", once: true },
      y: 26,
      opacity: 0,
      duration: 0.65,
      stagger: 0.09,
      ease: "power2.out",
      clearProps: "transform,opacity"
    });

    window.gsap.from(".gsap-pillar", {
      scrollTrigger: { trigger: ".pillar-grid", start: "top 86%", once: true },
      y: 20,
      opacity: 0,
      duration: 0.55,
      stagger: 0.06,
      ease: "power2.out",
      clearProps: "transform,opacity"
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  selectScope("ai");
  selectPillar(1);
  initNeuralCanvas();
  initInteractiveSurfaceEffects();
  initLiveTelemetryPulse();
  initMotionAndScroll();
});
