import { geocode, weather } from "./api.js";
import { createCard, createSkeletonCard } from "./WeatherCard.js";
import { saveCities, loadCities } from "./storage.js";
import { Weather } from "./Weather.js";

const searchHistory = [];

export class Dashboard {
  
  #unit = "C";
  #cities = [];
  #root;
  #timerEl;
  #timeLeft = 600;

#startAutoRefresh() {
  setInterval(() => {
    this.#timeLeft--;

    const mins = Math.floor(this.#timeLeft / 60);
    const secs = String(this.#timeLeft % 60).padStart(2, "0");

    if (this.#timerEl) {
      this.#timerEl.textContent = `${mins}m ${secs}s`;
    }

    const elapsed = 600 - this.#timeLeft;
    const eMin = Math.floor(elapsed / 60);
    const eSec = String(elapsed % 60).padStart(2, "0");

    document.querySelectorAll(".footer").forEach(el => {
      el.textContent =
        elapsed < 10
          ? "⏱ Updated just now"
          : `⏱ Updated ${eMin}m ${eSec}s ago`;
    });

    if (this.#timeLeft <= 0) {
      this.render();
      this.#timeLeft = 600;
    }
  }, 1000);
}

  constructor(root, timerEl) {
  this.#root = root;
  this.#timerEl = timerEl;
  this.#cities = loadCities();
  this.#startAutoRefresh();
}

  get unit() {
    return this.#unit;
  }

  toggleUnit() {
    this.#unit = this.#unit === "C" ? "F" : "C";
    this.render();
  }

  async addCity(name) {
    
    // LIMIT CHECK (ADD THIS)
    if (this.#cities.length >= 8) {
      alert("⚠️ You can only add up to 8 cities.");
      return;
    }
    try {
      const geo = await geocode(name);

      const exists = this.#cities.find(c => c.name === geo.name);
      if (exists) {
        alert("City already exists");
        return;
      }

      
      this.#cities.push(geo);
      saveCities(this.#cities);

      this.#addToHistory(geo);

      await this.render();
    } catch (e) {
      console.error(e);
      alert("City not found");
    }
  }

  removeCity(name) {
    this.#cities = this.#cities.filter(c => c.name !== name);
    saveCities(this.#cities);
    this.render();
  }

  async render() {
    this.#root.innerHTML = "";

    if (this.#cities.length === 0) {
      this.#root.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🌍</div>
          <p>Search for a city to get started</p>
        </div>`;
      return;
    }

    // Skeletons
    const skeletons = this.#cities.map(() => {
      const skel = createSkeletonCard();
      this.#root.appendChild(skel);
      return skel;
    });

    const results = await Promise.allSettled(
      this.#cities.map(c => weather(c.latitude, c.longitude))
    );

    results.forEach((res, i) => {
      const city = this.#cities[i];
      const skeleton = skeletons[i];

      let card;

      if (res.status === "fulfilled") {
        const w = new Weather(res.value);
        card = createCard(city, w, this.#unit, () =>
          this.removeCity(city.name)
        );
      } else {
        console.error(res.reason);
        card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<p>Error loading ${city.name}</p>`;
      }

      skeleton.replaceWith(card);
    });
  }

  #addToHistory(city) {
    if (searchHistory.find(h => h.name === city.name)) return;
    searchHistory.unshift(city);
    if (searchHistory.length > 5) searchHistory.pop();
  }

  getSearchHistory() {
    return [...searchHistory];
  }
  
}