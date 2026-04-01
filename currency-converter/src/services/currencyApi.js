// This file contains functions to fetch exchange rates from an API.

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const fetchRates = async (base = "USD") => {
  try {
    const response = await fetch(`${BASE_URL}/${base}`);
    const data = await response.json();
    return data.rates;
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
    return {};
  }
};
