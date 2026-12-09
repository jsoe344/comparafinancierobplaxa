(function () {
  const cfg = window.OBRA_CONFIG || {};
  document.querySelectorAll("[data-config]").forEach((el) => {
    if (cfg[el.dataset.config]) el.textContent = cfg[el.dataset.config];
  });
  const mail = document.querySelector("[data-mail]");
  if (mail && cfg.correo) {
    mail.href = "mailto:" + cfg.correo;
    mail.textContent = cfg.correo;
  }
  const form = document.querySelector("#contactForm");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("#formNote");
    if (note) {
      note.textContent = "Solicitud recibida. El equipo comercial revisará cantidades, normas aplicables y condiciones de entrega.";
      note.className = "note ok";
    }
    form.reset();
  });
})();
