document.documentElement.classList.add("js");

const clinicWhatsApp = "5511989268805";
const buildWhatsAppUrl = (message) =>
  `https://wa.me/${clinicWhatsApp}?text=${encodeURIComponent(message)}`;

// Links de WhatsApp com mensagem pré-preenchida
document.querySelectorAll("[data-whatsapp-message]").forEach((link) => {
  const message = String(link.dataset.whatsappMessage || "").trim();
  if (message) link.href = buildWhatsAppUrl(message);
});

// Header + WhatsApp flutuante conforme rolagem
const header = document.querySelector("[data-header]");
const onScroll = () => {
  const y = window.scrollY;
  const heroEnd = (document.querySelector(".hero")?.offsetHeight || 600) - 80;
  header?.classList.toggle("is-scrolled", y > heroEnd);
  document.body.classList.toggle("show-float", y > heroEnd);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Menu mobile
const navToggle = document.querySelector(".nav-toggle");
const setMenu = (open) => {
  header.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
if (navToggle && header) {
  navToggle.addEventListener("click", () => setMenu(!header.classList.contains("is-open")));
  document.querySelectorAll(".site-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("is-open")) {
      setMenu(false);
      navToggle.focus();
    }
  });
  window.matchMedia("(min-width: 921px)").addEventListener("change", (e) => e.matches && setMenu(false));
}

// Item ativo do menu
const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
if ("IntersectionObserver" in window) {
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // Esconde o botão flutuante quando o contato (com o CTA grande) está na tela
  const contact = document.querySelector("#contato");
  if (contact) {
    new IntersectionObserver(([e]) => document.body.classList.toggle("hide-float", e.isIntersecting), { threshold: 0.15 }).observe(contact);
  }

  // Reveal ao entrar na tela
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          reveal.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}

// Galeria com ampliação
const lightbox = document.querySelector("[data-lightbox]");
if (lightbox && typeof lightbox.showModal === "function") {
  const img = lightbox.querySelector("[data-lightbox-img]");
  const caption = lightbox.querySelector("[data-lightbox-caption]");
  document.querySelectorAll("[data-full]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const thumb = btn.querySelector("img");
      img.src = btn.dataset.full;
      img.alt = thumb?.alt || "";
      caption.textContent = btn.querySelector("span")?.textContent || "";
      lightbox.showModal();
    });
  });
  lightbox.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });
} else {
  document.querySelectorAll("[data-full]").forEach((btn) => {
    btn.addEventListener("click", () => window.open(btn.dataset.full, "_blank", "noopener"));
  });
}

// Formulário: monta a mensagem e abre o WhatsApp
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let firstInvalid = null;
    contactForm.querySelectorAll("[required]").forEach((field) => {
      const ok = field.value.trim() !== "";
      field.setAttribute("aria-invalid", String(!ok));
      if (!ok && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) {
      formStatus.textContent = "Preencha nome, WhatsApp e interesse para continuar.";
      firstInvalid.focus();
      return;
    }
    const data = new FormData(contactForm);
    const get = (k) => String(data.get(k) || "").trim();
    const lines = [
      "Olá, Dra. Bianca! Gostaria de agendar uma consulta.",
      `Nome: ${get("nome")}`,
      `WhatsApp: ${get("whatsapp")}`,
      `Interesse: ${get("interesse")}`,
    ];
    if (get("mensagem")) lines.push(`Mensagem: ${get("mensagem")}`);
    formStatus.textContent = "Abrindo o WhatsApp...";
    window.location.href = buildWhatsAppUrl(lines.join("\n"));
    contactForm.reset();
  });
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();
