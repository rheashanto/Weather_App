import { Dashboard } from "./Dashboard.js";
import { searchCities } from "./api.js";

const grid = document.getElementById("grid");
const input = document.getElementById("cityInput");
const addBtn = document.getElementById("addBtn");
const dropdown = document.getElementById("dropdown");
const unitToggle = document.getElementById("unitToggle");
const timerEl = document.getElementById("refreshTimer");

// INIT
const dashboard = new Dashboard(grid, timerEl);
dashboard.render();

// ❌ Disable for now (can re-enable later)
// dashboard.addCurrentLocation();

// ADD CITY BUTTON
addBtn.addEventListener("click", async () => {
  const name = input.value.trim();
  if (!name) return;

  input.value = "";
  hideDropdown();

  await dashboard.addCity(name);
});

// ENTER KEY
input.addEventListener("keydown", async (e) => {
  if (e.key === "Enter") {
    const name = input.value.trim();
    if (!name) return;

    input.value = "";
    hideDropdown();

    await dashboard.addCity(name);
  }
});

// UNIT TOGGLE
unitToggle.addEventListener("click", () => {
  dashboard.toggleUnit();
  unitToggle.textContent =
    dashboard.unit === "C" ? "°C / °F" : "°F / °C";
});

// SEARCH DROPDOWN
let debounceTimer;

input.addEventListener("input", () => {
  clearTimeout(debounceTimer);

  const val = input.value.trim();
  if (!val) {
    hideDropdown();
    return;
  }

  debounceTimer = setTimeout(async () => {
    try {
      const history = dashboard.getSearchHistory();
      const suggestions = await searchCities(val);

      renderDropdown(history, suggestions);
    } catch (err) {
      console.error(err);
      hideDropdown();
    }
  }, 300);
});

function renderDropdown(history, suggestions) {
  if (!history.length && !suggestions.length) {
    hideDropdown();
    return;
  }

  let html = "";

  if (history.length) {
    html += `<div class="dropdown-section-label">RECENT</div>`;
    html += history.map(c => `
      <div class="dropdown-item" data-name="${c.name}">
        <span class="drop-icon">🕐</span>
        <div>
          <strong>${c.name}</strong>
          <span class="drop-sub">${c.country}</span>
        </div>
      </div>
    `).join("");
  }

  if (suggestions.length) {
    html += `<div class="dropdown-section-label">SUGGESTIONS</div>`;
    html += suggestions.map(c => `
      <div class="dropdown-item" data-name="${c.name}">
        <span class="drop-icon">📍</span>
        <div>
          <strong>${c.name}</strong>
          <span class="drop-sub">${c.country}</span>
        </div>
      </div>
    `).join("");
  }

  dropdown.innerHTML = html;
  dropdown.classList.remove("hidden");

  // ✅ FIXED CLICK HANDLER
  dropdown.querySelectorAll(".dropdown-item").forEach(el => {
    el.addEventListener("click", async () => {
      const name = el.dataset.name;
      input.value = "";
      hideDropdown();

      await dashboard.addCity(name); // 🔥 THIS WAS MISSING
    });
  });
}

function hideDropdown() {
  dropdown.classList.add("hidden");
  dropdown.innerHTML = "";
}

// CLICK OUTSIDE CLOSE
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrapper")) {
    hideDropdown();
  }
});
const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});