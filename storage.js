export const saveCities = (cities) =>
  localStorage.setItem("cities", JSON.stringify(cities));

export const loadCities = () =>
  JSON.parse(localStorage.getItem("cities")) ?? [];
