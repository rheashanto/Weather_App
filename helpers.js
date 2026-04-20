export function getConditionText(code) {
  if (code === 0) return "Clear Sky";
  if ([1, 2].includes(code)) return "Partly Cloudy";
  if ([3].includes(code)) return "Overcast";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55].includes(code)) return "Drizzle";
  if ([61, 63, 65].includes(code)) return "Light Rain";
  if ([71, 73, 75].includes(code)) return "Snow";
  if ([80, 81, 82].includes(code)) return "Rain Showers";
  if ([95].includes(code)) return "Thunderstorm";
  if ([96, 99].includes(code)) return "Heavy Thunderstorm";
  return "Cloudy";
}

export function getFeelsLikeText(feelsLike) {
  if (feelsLike <= 0) return "🥶 Freezing";
  if (feelsLike <= 10) return "🧊 Cold";
  if (feelsLike <= 18) return "🌿 Cool";
  if (feelsLike <= 24) return "😊 Pleasant";
  if (feelsLike <= 30) return "🔥 Warm";
  return "🌡️ Hot";
}

export function toFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

export function formatTemp(tempC, unit) {
  if (unit === "F") return `${Math.round(toFahrenheit(tempC))}°F`;
  return `${Math.round(tempC)}°C`;
}
