(() => {
  "use strict";
  const cfg = window.SIMPANI_CONFIG || {};
  const $ = (selector, scope = document) => scope.querySelector(selector);

  document.querySelectorAll("[data-business]").forEach(el => {
    const key = el.dataset.business;
    const map = { name: cfg.businessName, tagline: cfg.tagline, address: cfg.address, phone: cfg.phoneDisplay, email: cfg.email || "Email to be confirmed" };
    if (map[key]) el.textContent = map[key];
  });

  const phoneLink = cfg.phoneNumber ? `tel:${cfg.phoneNumber}` : "";
  const emailLink = cfg.email ? `mailto:${cfg.email}` : "";
  const whatsappLink = cfg.whatsappNumber ? `https://wa.me/${cfg.whatsappNumber}` : "";
  document.querySelectorAll('[data-contact="phone-link"]').forEach(el => {
    if (phoneLink) { el.href = phoneLink; el.textContent = cfg.phoneDisplay || cfg.phoneNumber; }
    else { el.href = "contact.html"; el.textContent = "Phone details to be confirmed"; }
  });
  document.querySelectorAll('[data-contact="email-link"]').forEach(el => {
    if (emailLink) { el.href = emailLink; el.textContent = cfg.email; }
    else { el.href = "contact.html"; el.textContent = "Email details to be confirmed"; }
  });
  document.querySelectorAll('[data-contact="whatsapp"]').forEach(el => {
    if (whatsappLink) { el.href = whatsappLink; el.target = "_blank"; el.rel = "noopener"; }
    else { el.href = "contact.html"; el.title = "WhatsApp number needs to be configured"; }
  });
  document.querySelectorAll('[data-social="facebook"], [data-social="instagram"]').forEach(el => {
    const key = el.dataset.social;
    if (cfg.social && cfg.social[key]) { el.href = cfg.social[key]; el.target = "_blank"; el.rel = "noopener"; }
    else { el.href = "contact.html"; el.addEventListener("click", e => { e.preventDefault(); alert(`${key} link has not been provided yet.`); }); }
  });

  const toggle = $(".menu-toggle"), nav = $(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      toggle.textContent = open ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "☰";
    }));
  }

  const year = $("#year"); if (year) year.textContent = new Date().getFullYear();
  const topBtn = $(".back-top");
  if (topBtn) {
    const updateTop = () => topBtn.classList.toggle("visible", window.scrollY > 450);
    window.addEventListener("scroll", updateTop, { passive: true }); updateTop();
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const form = $("#contactForm");
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("topic");
    if (topic && $("#topic")) {
      const select = $("#topic");
      const match = [...select.options].find(o => o.text.toLowerCase() === topic.toLowerCase());
      if (match) select.value = match.value;
    }
    form.addEventListener("submit", e => {
      e.preventDefault();
      const status = $("#formStatus");
      if (!form.reportValidity()) { status.textContent = "Please complete all required fields correctly."; status.className = "form-status error"; return; }
      if (!cfg.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email)) {
        status.textContent = "Your details are valid, but the restaurant email is not configured. Please call or message the owner directly. No message has been sent.";
        status.className = "form-status error"; return;
      }
      const data = new FormData(form);
      const subject = encodeURIComponent(`Website enquiry: ${data.get("topic")}`);
      const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nTopic: ${data.get("topic")}\n\n${data.get("message")}`);
      status.textContent = "Opening your email app. Review and send the message there.";
      status.className = "form-status success";
      window.location.href = `mailto:${cfg.email}?subject=${subject}&body=${body}`;
    });
  }
})();