// Destinations page: filter, search and sort.
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("destination-grid");
  const chipsEl = document.getElementById("region-chips");
  const typeEl = document.getElementById("type-filter");
  const sortEl = document.getElementById("sort");
  const searchEl = document.getElementById("search");
  const countEl = document.getElementById("result-count");

  const regions = ["All", ...new Set(DESTINATIONS.map((d) => d.region))];
  let region = "All";

  regions.forEach((r) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (r === "All" ? " active" : "");
    chip.textContent = r;
    chip.setAttribute("aria-pressed", r === "All");
    chip.addEventListener("click", () => {
      region = r;
      chipsEl.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("active", c === chip);
        c.setAttribute("aria-pressed", c === chip);
      });
      render();
    });
    chipsEl.appendChild(chip);
  });

  // Pre-fill search from the home page search box (?q=...)
  const q = new URLSearchParams(location.search).get("q");
  if (q) searchEl.value = q;

  const sorters = {
    rating: (a, b) => b.rating - a.rating,
    "budget-asc": (a, b) => a.dailyBudget - b.dailyBudget,
    "budget-desc": (a, b) => b.dailyBudget - a.dailyBudget,
    name: (a, b) => a.name.localeCompare(b.name)
  };

  function render() {
    const term = searchEl.value.trim().toLowerCase();
    const list = DESTINATIONS
      .filter((d) => region === "All" || d.region === region)
      .filter((d) => typeEl.value === "All" || d.type === typeEl.value)
      .filter((d) => !term || `${d.name} ${d.country} ${d.region}`.toLowerCase().includes(term))
      .sort(sorters[sortEl.value]);

    grid.innerHTML = "";
    if (!list.length) {
      grid.innerHTML = '<p class="empty">No destinations match. Try a different filter.</p>';
    }
    list.forEach((d) => grid.appendChild(destinationCard(d)));
    requestAnimationFrame(() => grid.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible")));
    countEl.textContent = `Showing ${list.length} of ${DESTINATIONS.length} destinations`;
  }

  [typeEl, sortEl].forEach((el) => el.addEventListener("change", render));
  searchEl.addEventListener("input", render);
  render();
});
