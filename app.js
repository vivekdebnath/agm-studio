// AGM Studio Interactive Controller
const SCOPE_PRESETS = {
  web: {
    timeline: "2–4 Weeks",
    focus: "Production Web & SaaS",
    items: [
      "Custom Next.js / React architecture with responsive mobile UX",
      "REST / RPC backend, database schema & secure auth",
      "Technical SEO, edge CDN deploy & analytics tracking"
    ],
    serviceValue: "Web Development"
  },
  ai: {
    timeline: "2–5 Weeks",
    focus: "AI Agent & LLM Product",
    items: [
      "Custom AI agents, RAG knowledge search & tool integrations",
      "Multi-step workflow automation & human-in-the-loop controls",
      "Guardrails, latency optimization & API cost monitoring"
    ],
    serviceValue: "AI Product Development"
  },
  marketing: {
    timeline: "1–3 Weeks",
    focus: "Performance Growth & Funnels",
    items: [
      "Conversion-focused landing pages & lead capture flows",
      "Technical SEO audit, schema markup & Core Web Vitals tune-up",
      "Meta/Google campaign tracking & automated CRM lead routing"
    ],
    serviceValue: "Digital Marketing"
  },
  full: {
    timeline: "4–6 Weeks",
    focus: "End-to-End Product + Growth",
    items: [
      "Full-stack web platform + embedded AI workflow engine",
      "Go-to-market landing funnel, SEO & lead automation",
      "Complete 6-Pillar QA audit, edge deployment & handover"
    ],
    serviceValue: "Full-Stack Launch (Web + AI + Growth)"
  }
};

const PILLAR_DETAILS = {
  1: {
    title: "Pillar 01 · Plan",
    text: "We align business goals, target audience, architecture, and success KPIs before writing a single line of code."
  },
  2: {
    title: "Pillar 02 · Create Tasks",
    text: "Complex requirements are broken into an atomic, prioritized task ledger with crystal-clear acceptance criteria."
  },
  3: {
    title: "Pillar 03 · Execute",
    text: "Senior engineering & AI sprints build modular, secure components with zero bloat or duplicated logic."
  },
  4: {
    title: "Pillar 04 · Review",
    text: "Every feature undergoes strict code, UI/UX, security, and copy review against your business requirements."
  },
  5: {
    title: "Pillar 05 · QA Test",
    text: "End-to-end functional, mobile viewport (390px), desktop (1440px), and edge-case testing ensures zero regressions."
  },
  6: {
    title: "Pillar 06 · Deploy",
    text: "Zero-downtime global edge deployment with SSL, monitoring, SEO indexing, and measurable launch analytics."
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
  if (drawer) drawer.classList.toggle("open");
}

function closeMobileMenu() {
  const drawer = document.getElementById("mobileDrawer");
  if (drawer) drawer.classList.remove("open");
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

  if (timelineEl) timelineEl.textContent = `Est. Delivery: ${data.timeline}`;
  if (focusEl) focusEl.textContent = data.focus;
  if (listEl) {
    listEl.innerHTML = data.items.map((item) => `<li>${item}</li>`).join("");
  }
  if (serviceSelect) {
    serviceSelect.value = data.serviceValue;
  }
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
  const service = (document.getElementById("clientService")?.value || "Web Development").trim();
  const details = (document.getElementById("clientDetails")?.value || "").trim();

  if (!name || !contact || !details) {
    showToast("Please enter your name, email/WhatsApp, and project details.");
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
      `Service Needed: ${service}`,
      ``,
      `Project Brief:`,
      details,
      ``,
      `Sent from https://agm.dpdns.org`
    ].join("\n")
  };
}

function handleBriefSubmit(e) {
  e.preventDefault();
  const brief = buildInquirySummary();
  if (!brief) return;

  const mailtoUrl = `mailto:vivekdvnath@gmail.com?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`;
  window.location.href = mailtoUrl;
  showToast("Opening your email app with formatted project brief...");
}

function copyBriefText() {
  const brief = buildInquirySummary();
  if (!brief) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(brief.body).then(() => {
      showToast("Brief copied! Paste it into email or WhatsApp.");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  selectScope("web");
  selectPillar(1);
});
