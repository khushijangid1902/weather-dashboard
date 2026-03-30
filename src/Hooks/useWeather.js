import { useState, useEffect } from "react";
import { fetchCurrentWeather, fetchAirQuality } from "../api/weather";

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [location, setLocation] = useState(null);
  const [cityName, setCityName] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCityName = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      );
      const data = await res.json();
      const city =
        data.address.city ||
        data.address.town ||
        data.address.village ||
        data.address.county ||
        "Unknown";
      setCityName(city);
    } catch {
      setCityName(null);
    }
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation({ lat: latitude, lon: longitude });
        fetchCityName(latitude, longitude);
        try {
          const [weatherData, aqiData] = await Promise.all([
            fetchCurrentWeather(latitude, longitude),
            fetchAirQuality(latitude, longitude),
          ]);
          setWeather(weatherData);
          setAirQuality(aqiData);
        } catch (err) {
          setError("Failed to fetch weather data. Please try again.");
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        const messages = {
          1: "Location permission denied. Please allow access to continue.",
          2: "Location unavailable. Please check your device settings.",
          3: "Location request timed out. Please try again.",
        };
        setError(messages[err.code] || "Unable to retrieve your location.");
        setLoading(false);
      },
      { timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  const searchCity = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`
      );
      const geoData = await geoRes.json();

      if (!geoData || geoData.length === 0) {
        setError("City not found. Please try another name.");
        setLoading(false);
        return;
      }

      const { lat, lon, display_name } = geoData[0];
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lon);

      setLocation({ lat: latitude, lon: longitude });
      setCityName(display_name.split(",")[0]);

      const [weatherData, aqiData] = await Promise.all([
        fetchCurrentWeather(latitude, longitude),
        fetchAirQuality(latitude, longitude),
      ]);
      setWeather(weatherData);
      setAirQuality(aqiData);
    } catch (err) {
      setError("Failed to fetch weather. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetToCurrentLocation = () => {
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation({ lat: latitude, lon: longitude });
        fetchCityName(latitude, longitude);
        try {
          const [weatherData, aqiData] = await Promise.all([
            fetchCurrentWeather(latitude, longitude),
            fetchAirQuality(latitude, longitude),
          ]);
          setWeather(weatherData);
          setAirQuality(aqiData);
        } catch {
          setError("Failed to fetch weather data.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location access denied.");
        setLoading(false);
      }
    );
  };

  return { weather, airQuality, location, cityName, loading, error, searchCity, resetToCurrentLocation };
};