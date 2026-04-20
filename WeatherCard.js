import { icons } from "./icons.js";
import { getConditionText, getFeelsLikeText, formatTemp } from "./helpers.js";

export function createSkeletonCard() {
  const div = document.createElement("div");
  div.className = "card skeleton-card";
  div.innerHTML = `
    <div class="card-header">
      <div>
        <div class="skel skel-title"></div>
        <div class="skel skel-sub"></div>
      </div>
    </div>
    <div class="temp-section">
      <div>
        <div class="skel skel-temp"></div>
        <div class="skel skel-cond"></div>
      </div>
      <div class="skel skel-icon"></div>
    </div>
    <div class="stats">
      <div class="skel skel-stat"></div>
      <div class="skel skel-stat"></div>
      <div class="skel skel-stat"></div>
    </div>
    <div class="skel skel-forecast"></div>
  `;
  return div;
}

export function createCard(city, weatherObj, unit, onRemove) {
  const c = weatherObj.current;
  const forecast = weatherObj.forecast;

  const visibilityKm = c.visibility != null
    ? `${Math.round(c.visibility / 1000)} km`
    : "N/A";

  const feelsText = getFeelsLikeText(c.apparent_temperature);
  const condition = getConditionText(c.weather_code);
  const mainIcon = icons.weather(c.weather_code);

  const div = document.createElement("div");
  div.className = "card";
  div.dataset.cityName = city.name;

  const lat = city.latitude?.toFixed(2) ?? "—";
  const lon = city.longitude?.toFixed(2) ?? "—";
  const latDir = lat >= 0 ? "N" : "S";
  const lonDir = lon >= 0 ? "E" : "W";

  div.innerHTML = `
    <div class="card-header">
      <div>
        <h2>${city.name}</h2>
        <p class="sub">${city.country} · ${Math.abs(lat)}°${latDir}, ${Math.abs(lon)}°${lonDir}</p>
      </div>
      <button class="remove-btn" aria-label="Remove ${city.name}">✕</button>
    </div>

    <div class="temp-section">
      <div>
        <div class="temp-display">
          <span class="temp-number">${unit === "F" ? Math.round(c.temperature_2m * 9/5 + 32) : Math.round(c.temperature_2m)}</span>
          <span class="temp-unit"> °${unit}</span>
        </div>
        <p class="condition-text">${condition}</p>
        <p class="feels-like">Feels like ${formatTemp(c.apparent_temperature, unit)} · ${feelsText}</p>
      </div>
      <div class="main-icon">${mainIcon}</div>
    </div>

    <div class="divider"></div>

    <div class="stats">
      <div class="stat">
        <div class="stat-icon">${icons.humidity}</div>
        <h3>${c.relative_humidity_2m}%</h3>
        <p>HUMIDITY</p>
      </div>
      <div class="stat">
        <div class="stat-icon">${icons.wind}</div>
        <h3>${c.wind_speed_10m} km/h</h3>
        <p>WIND</p>
      </div>
      <div class="stat">
        <div class="stat-icon">${icons.visibility}</div>
        <h3>${visibilityKm}</h3>
        <p>VISIBILITY</p>
      </div>
    </div>

    <div class="divider"></div>

    <div class="forecast">
      ${forecast.slice(0, 5).map((f, i) => `
        <div class="forecast-item ${i === 0 ? "today" : ""}">
          <p class="forecast-day">${i === 0 ? "TODAY" : new Date(f.day + "T12:00:00").toLocaleDateString("en", { weekday: "short" }).toUpperCase()}</p>
          <span class="forecast-icon">${icons.forecast(f.code)}</span>
          <p class="forecast-max">${unit === "F" ? Math.round(f.max * 9/5 + 32) : Math.round(f.max)}°</p>
          <p class="forecast-min">${unit === "F" ? Math.round(f.min * 9/5 + 32) : Math.round(f.min)}°</p>
        </div>
      `).join("")}
    </div>

    <div class="footer">⏱ Updated just now</div>
  `;

  div.querySelector(".remove-btn").addEventListener("click", onRemove);
  return div;
}

export function createErrorCard(city) {
  const div = document.createElement("div");
  div.className = "card error-card";
  div.dataset.cityName = city.name;
  div.innerHTML = `
    <div class="card-header">
      <div>
        <h2>${city.name}</h2>
        <p class="sub">${city.country ?? ""}</p>
      </div>
    </div>
    <div class="error-body">
      <span class="error-icon">⚠️</span>
      <p>Failed to load weather data</p>
      <button class="retry-btn">Retry</button>
    </div>
  `;
  return div;
}
