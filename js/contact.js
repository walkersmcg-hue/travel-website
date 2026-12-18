// Contact page: client-side validation (no server on GitHub Pages).
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const note = document.getElementById("contact-note");
  const messages = {
    name: "Please tell us your name.",
    email: "Please enter a valid email address.",
    message: "Your message should be at least 10 characters."
  };

  function check(input) {
    const err = input.parentElement.querySelector(".error");
    const ok = input.value.trim() !== "" && input.checkValidity();
    err.textContent = ok ? "" : messages[input.id];
    return ok;
  }

  form.querySelectorAll("input[required], textarea").forEach((el) => el.addEventListener("blur", () => check(el)));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = form.querySelectorAll("input[required], textarea");
    if (![...fields].map(check).every(Boolean)) { note.textContent = ""; return; }
    note.textContent = `Thanks, ${document.getElementById("name").value.trim()}! Your message has been received. We'll be in touch soon.`;
    form.reset();
  });
});
