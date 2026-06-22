const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const filterButtons = document.querySelectorAll("[data-filter]");
const treatmentCards = document.querySelectorAll("[data-category]");
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");
const menuLabel = navToggle?.querySelector(".sr-only");
const clinicWhatsApp = "5511989268805";
const whatsappLinks = document.querySelectorAll("[data-whatsapp-message]");
const floatingWhatsApp = document.querySelector(".whatsapp-float");

const buildWhatsAppUrl = (message) => {
  const text = encodeURIComponent(message);
  return `https://wa.me/${clinicWhatsApp}?text=${text}`;
};

whatsappLinks.forEach((link) => {
  const message = String(link.dataset.whatsappMessage || "").trim();

  if (message && clinicWhatsApp) {
    link.href = buildWhatsAppUrl(message);
  }
});

if (floatingWhatsApp) {
  const toggleFloatingWhatsApp = () => {
    document.body.classList.toggle("show-whatsapp", window.scrollY > 520);
  };

  toggleFloatingWhatsApp();
  window.addEventListener("scroll", toggleFloatingWhatsApp, { passive: true });
}

if (navToggle && header) {
  navToggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    if (menuLabel) {
      menuLabel.textContent = isOpen ? "Fechar menu" : "Abrir menu";
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
      if (menuLabel) {
        menuLabel.textContent = "Abrir menu";
      }
    });
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });

    treatmentCards.forEach((card) => {
      const shouldShow = filter === "todos" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(contactForm);
    const name = String(data.get("nome") || "").trim();
    const phone = String(data.get("whatsapp") || "").trim();
    const interest = String(data.get("interesse") || "").trim();
    const message = String(data.get("mensagem") || "").trim();
    const whatsappText = `Olá, Dra. Bianca! Gostaria de agendar uma avaliação.\nNome: ${name}\nWhatsApp: ${phone}\nInteresse: ${interest}\nMensagem: ${message}`;

    if (clinicWhatsApp) {
      window.location.href = buildWhatsAppUrl(whatsappText);
      formStatus.textContent = "Abrindo WhatsApp para agendamento.";
    } else {
      formStatus.textContent = name
        ? `${name}, mensagem pronta para envio pelo WhatsApp.`
        : "Mensagem pronta para envio pelo WhatsApp.";
    }

    contactForm.reset();
  });
}
