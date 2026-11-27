(() => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const form = document.getElementById("feedback-form");
  const email = document.getElementById("email");
  const hint = document.getElementById("email-hint");
  const status = document.getElementById("form-status");

  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });

  function validEmail(value) {
    return typeof value === "string" && value.includes("@") && /\S+@\S+\.\S+/.test(value.trim());
  }

  email?.addEventListener("input", () => {
    const ok = validEmail(email.value) || email.value.trim() === "";
    hint.hidden = ok;
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const mail = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !mail || !message) {
      status.textContent = "Заполните все поля формы.";
      return;
    }
    if (!mail.includes("@") || !validEmail(mail)) {
      hint.hidden = false;
      status.textContent = "Проверьте email: нужен символ @ и корректный адрес.";
      email.focus();
      return;
    }

    hint.hidden = true;
    status.textContent = "Спасибо! Сообщение принято (демо-отправка на учебной странице).";
    form.reset();
  });
})();
