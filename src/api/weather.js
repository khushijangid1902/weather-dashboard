import axios from "axios";
 
const BASE_URL = "https://api.open-meteo.com/v1";
const ARCHIVE_URL = "https://archive-api.open-meteo.com/v1";
const AQI_URL = "https://air-quality-api.open-meteo.com/v1";
 
const apiClient = axios.create({
  timeout: 10000,
});
 
export const fetchCurrentWeather = async (lat, lon) => {
  try {
    const { data } = await apiClient.get(`${BASE_URL}/forecast`, {
      params: {
        latitude: lat,
        longitude: lon,
        current: [
          "temperature_2m", "relative_humidity_2m", "apparent_temperature",
          "precipitation", "wind_speed_10m", "uv_index",
          "weather_code", "surface_pressure"
        ].join(","),
        hourly: [
          "temperature_2m", "relative_humidity_2m", "precipitation",
          "wind_speed_10m", "visibility", "weather_code"
        ].join(","),
        daily: [
          "sunrise", "sunset",
          "temperature_2m_max", "temperature_2m_min",
          "weather_code", "precipitation_sum",
          "precipitation_probability_max"
        ].join(","),
        timezone: "auto",
        forecast_days: 7, // ✅ 7 days
      },
    });
    return data;
  } catch (error) {
    console.error("Current Weather API Error:", error.response?.data || error.message);
    throw error;
  }
};
 
export const fetchAirQuality = async (lat, lon) => {
  try {
    const { data } = await apiClient.get(`${AQI_URL}/air-quality`, {
      params: {
        latitude: lat,
        longitude: lon,
        current: [
          "pm2_5", "pm10", "carbon_monoxide",
          "nitrogen_dioxide", "sulphur_dioxide", "carbon_dioxide", "ozone"
        ].join(","),
        hourly: ["pm2_5", "pm10"].join(","),
        timezone: "auto",
      },
    });
    return data;
  } catch (error) {
    console.error("Air Quality API Error:", error.response?.data || error.message);
    throw error;
  }
};
 
export const fetchHistoricalWeather = async (lat, lon, startDate, endDate) => {
  try {
    const { data } = await apiClient.get(`${ARCHIVE_URL}/archive`, {
      params: {
        latitude: lat,
        longitude: lon,
        start_date: startDate,
        end_date: endDate,
        daily: [
          "temperature_2m_mean", "temperature_2m_max", "temperature_2m_min",
          "precipitation_sum", "wind_speed_10m_max",
          "wind_direction_10m_dominant", "sunrise", "sunset"
        ].join(","),
        timezone: "auto",
      },
    });
    return data;
  } catch (error) {
    console.error("Historical Weather API Error:", error.response?.data || error.message);
    throw error;
  }
};