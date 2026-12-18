// Shared behaviour for every page.
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Reveal-on-scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Timeline era filter (history page)
  const eraButtons = document.querySelectorAll("[data-era-filter]");
  eraButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const era = btn.dataset.eraFilter;
      eraButtons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      document.querySelectorAll(".timeline-item").forEach((item) => {
        item.hidden = era !== "all" && item.dataset.era !== era;
      });
    });
  });

  // "Where do you stand?" poll (debate page), saved in this browser
  const poll = document.getElementById("poll");
  if (poll) {
    const KEY = "paladar-poll";
    const result = document.getElementById("poll-result");
    const show = (choice) => {
      poll.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.choice === choice));
      result.textContent = choice ? `You picked: "${choice}". Read the sources page to test your answer.` : "";
    };
    poll.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => { localStorage.setItem(KEY, b.dataset.choice); show(b.dataset.choice); })
    );
    show(localStorage.getItem(KEY));
  }
});
