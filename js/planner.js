// Plan page: budget calculator and saved packing list.
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Budget calculator ---------- */
  const form = document.getElementById("budget-form");
  const destEl = document.getElementById("destination");
  const dailyEl = document.getElementById("daily");
  const resultEl = document.getElementById("budget-result");
  const money = (n) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  DESTINATIONS.forEach((d) => destEl.add(new Option(`${d.name}, ${d.country}`, d.id)));

  const preselect = new URLSearchParams(location.search).get("destination");
  if (preselect && DESTINATIONS.some((d) => d.id === preselect)) destEl.value = preselect;

  function syncDaily() {
    const d = DESTINATIONS.find((x) => x.id === destEl.value);
    if (d) dailyEl.value = d.dailyBudget;
  }
  destEl.addEventListener("change", syncDaily);
  syncDaily();

  function validate(input) {
    const err = input.parentElement.querySelector(".error");
    const ok = input.value !== "" && input.checkValidity();
    err.textContent = ok ? "" : `Enter a number${input.min ? " of at least " + input.min : ""}${input.max ? " and at most " + input.max : ""}.`;
    return ok;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = form.querySelectorAll("input[type=number]");
    const valid = [...inputs].map(validate).every(Boolean);
    if (!valid) { resultEl.hidden = true; return; }

    const d = DESTINATIONS.find((x) => x.id === destEl.value);
    const people = +document.getElementById("travellers").value;
    const nights = +document.getElementById("nights").value;
    const style = +document.getElementById("style").value;
    const flights = +document.getElementById("flight").value * people;
    const days = nights + 1;
    const spend = Math.round(+dailyEl.value * style * days * people);
    const buffer = Math.round((flights + spend) * 0.1);
    const total = flights + spend + buffer;

    resultEl.innerHTML = `
      <h3 style="margin-bottom:10px">${d.name}: ${nights} nights for ${people} ${people === 1 ? "traveller" : "travellers"}</h3>
      <table>
        <tr><td>Flights</td><td>${money(flights)}</td></tr>
        <tr><td>Stay, food and activities (${days} days)</td><td>${money(spend)}</td></tr>
        <tr><td>10% safety buffer</td><td>${money(buffer)}</td></tr>
        <tr class="total"><td>Estimated total</td><td>${money(total)}</td></tr>
      </table>
      <p style="margin-top:10px;color:var(--muted);font-size:0.9rem">That's about ${money(total / people)} per person. Best time to visit: ${d.bestTime}.</p>`;
    resultEl.hidden = false;
  });

  /* ---------- Packing checklist ---------- */
  const KEY = "waypoint-packing";
  const DEFAULT_ITEMS = ["Passport", "Phone charger", "Travel adapter", "Toothbrush", "Comfortable walking shoes", "Sunscreen", "Medications", "Reusable water bottle"];
  const listEl = document.getElementById("pack-list");
  const packForm = document.getElementById("pack-form");
  const packInput = document.getElementById("pack-input");
  const bar = document.getElementById("pack-progress");
  const countEl = document.getElementById("pack-count");

  let items;
  try { items = JSON.parse(localStorage.getItem(KEY)); } catch { items = null; }
  if (!Array.isArray(items)) items = DEFAULT_ITEMS.map((text) => ({ text, done: false }));

  const save = () => localStorage.setItem(KEY, JSON.stringify(items));

  function renderList() {
    listEl.innerHTML = "";
    items.forEach((item, i) => {
      const li = document.createElement("li");
      li.className = item.done ? "done" : "";
      const id = `pack-${i}`;
      li.innerHTML = `<input type="checkbox" id="${id}" ${item.done ? "checked" : ""}><label for="${id}"><span></span></label><button type="button" aria-label="Remove item">&times;</button>`;
      li.querySelector("span").textContent = item.text;
      li.querySelector("input").addEventListener("change", (e) => { item.done = e.target.checked; save(); renderList(); });
      li.querySelector("button").addEventListener("click", () => { items.splice(i, 1); save(); renderList(); });
      listEl.appendChild(li);
    });
    const done = items.filter((x) => x.done).length;
    bar.style.width = items.length ? `${(done / items.length) * 100}%` : "0";
    countEl.textContent = `${done} of ${items.length} packed`;
  }

  packForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = packInput.value.trim();
    if (!text) return;
    items.push({ text, done: false });
    packInput.value = "";
    save();
    renderList();
  });

  document.getElementById("pack-reset").addEventListener("click", () => {
    items = DEFAULT_ITEMS.map((text) => ({ text, done: false }));
    save();
    renderList();
  });

  renderList();
});
