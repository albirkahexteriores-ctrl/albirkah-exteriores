document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.ALBIRKAH_CONFIG || {};
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
  }

  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    if (cfg.whatsapp) {
      const message = encodeURIComponent("Hola, quiero consultar por un servicio de Piscinas Albirkah Exteriores.");
      link.href = `https://wa.me/${cfg.whatsapp}?text=${message}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("title", "El WhatsApp oficial todavía no fue configurado.");
      link.classList.add("contact-unconfigured");
    }
  });

  document.querySelectorAll(".email-link").forEach((link) => {
    if (cfg.email) {
      link.href = `mailto:${cfg.email}?subject=${encodeURIComponent("Consulta - Piscinas Albirkah Exteriores")}`;
      link.removeAttribute("aria-disabled");
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("title", "El correo oficial todavía no fue configurado.");
      link.classList.add("contact-unconfigured");
    }
  });
});