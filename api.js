import { AppError } from "./errors.js";

export async function geocode(city) {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const data = await res.json();
    if (!data.results?.length) throw new AppError(`City "${city}" not found`, "NOT_FOUND");
    const { name, country, latitude, longitude, country_code } = data.results[0];
    return { name, country, country_code, latitude, longitude };
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError("Network error while geocoding", "NETWORK");
  }
}

export async function searchCities(query) {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5`
    );
    const data = await res.json();
    return data.results ?? [];
  } catch {
    return [];
  }
}

export async function weather(lat, lon) {
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature,wind_speed_10m,relative_humidity_2m,weather_code,visibility` +
      `&daily=temperature_2m_max,temperature_2m_min,weather_code` +
      `&timezone=auto`
    );
    const data = await res.json();
    if (!data?.current) throw new AppError("Invalid API response", "API_ERROR");
    return data;
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw new AppError("Failed to fetch weather", "NETWORK");
  }
}
