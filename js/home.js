// Home page: render featured destinations.
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("featured-grid");
  DESTINATIONS.filter((d) => d.featured).forEach((d) => grid.appendChild(destinationCard(d)));
  requestAnimationFrame(() => grid.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible")));
});
