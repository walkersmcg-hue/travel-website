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

  // Newsletter forms
  document.querySelectorAll("form[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.querySelector("input[type=email]");
      const note = form.parentElement.querySelector(".form-note");
      if (!email.checkValidity()) {
        note.textContent = "Please enter a valid email address.";
        return;
      }
      note.textContent = "Thanks! You're on the list for travel inspiration.";
      form.reset();
    });
  });
});

// Build a destination card. Used by home and destinations pages.
function destinationCard(d) {
  const card = document.createElement("button");
  card.className = "card reveal";
  card.type = "button";
  card.setAttribute("aria-label", `View details for ${d.name}, ${d.country}`);
  card.innerHTML = `
    <div class="card-img" style="background-image:url('${d.image}'), ${d.gradient}">
      <span class="card-tag">${d.type}</span>
    </div>
    <div class="card-body">
      <div class="card-meta"><span>${d.country}</span><span class="rating">★ ${d.rating}</span></div>
      <h3>${d.name}</h3>
      <p>${d.summary}</p>
      <div class="card-foot"><span>${d.region}</span><span class="price">~$${d.dailyBudget}/day</span></div>
    </div>`;
  card.addEventListener("click", () => openDestination(d));
  return card;
}

// Detail modal
function openDestination(d) {
  let modal = document.getElementById("destination-modal");
  if (!modal) {
    modal = document.createElement("dialog");
    modal.id = "destination-modal";
    modal.className = "modal";
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  }
  modal.innerHTML = `
    <div style="position:relative">
      <div class="modal-img" style="background-image:url('${d.image}'), ${d.gradient}"></div>
      <button class="modal-close" aria-label="Close">&times;</button>
    </div>
    <div class="modal-body">
      <h2>${d.name}</h2>
      <p class="sub">${d.country} · ${d.region} · <span class="rating">★ ${d.rating}</span></p>
      <p>${d.summary}</p>
      <div class="facts">
        <div><strong>Best time to visit</strong>${d.bestTime}</div>
        <div><strong>Typical daily budget</strong>About $${d.dailyBudget} per person</div>
      </div>
      <h3>Top things to do</h3>
      <ul>${d.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
      <a class="btn btn-primary" href="plan.html?destination=${d.id}">Plan a trip here</a>
    </div>`;
  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  modal.showModal();
}
