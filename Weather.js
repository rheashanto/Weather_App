export class Weather {
  #data;

  constructor(data) {
    this.#data = data;
  }

  get current() {
    const c = this.#data.current;
    return {
      temperature_2m: c.temperature_2m,
      apparent_temperature: c.apparent_temperature,
      wind_speed_10m: c.wind_speed_10m,
      relative_humidity_2m: c.relative_humidity_2m,
      weather_code: c.weather_code,
      visibility: c.visibility ?? null,
    };
  }

  get forecast() {
    const { time, temperature_2m_max, temperature_2m_min, weather_code } = this.#data.daily;
    return time.map((day, i) => ({
      day,
      max: temperature_2m_max[i],
      min: temperature_2m_min[i],
      code: weather_code?.[i] ?? 0,
    }));
  }
}
