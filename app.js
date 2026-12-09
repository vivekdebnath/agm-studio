// AGM Lab — Light-First Editorial Agency Controller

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

function initScrollEffects() {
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
    y: 14,
    duration: 0.45,
    stagger: 0.06,
    ease: "power2.out",
    clearProps: "transform"
  });
}

document.addEventListener("DOMContentLoaded", () => {
  try {
    const saved = localStorage.getItem("agm_lab_theme");
    if (saved === "dark" || saved === "light") applyTheme(saved);
  } catch (_) {}
  selectScope("ai");
  selectPillar(1);
  initScrollEffects();
});
