import WeatherCard from "../components/WeatherCard";
import SunriseSunset from "../components/SunriseSunset";
import AirQuality from "../components/AirQuality";
import HourlyScroll from "../components/HourlyScroll";
import HourlyCharts from "../components/HourlyCharts";
import { formatTemp, getUnitSymbol } from "../utils/weatherUtils";

export default function CurrentWeather({ weather, airQuality, loading, error, unit }) {
  if (loading) return (
    <div className="flex flex-col gap-3 p-5 animate-pulse">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-24 glass-card p-4" />
      ))}
    </div>
  );

  if (error) return (
    <div className="p-8 text-center text-red-400">{error}</div>
  );

  if (!weather) return (
    <div className="p-8 text-center text-red-400">No weather data available</div>
  );

  const { current: c, daily, hourly } = weather;

  if (!c || !daily || !hourly) return (
    <div className="p-8 text-center text-red-400">Weather data is incomplete</div>
  );

  const cards = [
    { label: "Humidity",      value: c.relative_humidity_2m,  unit: "%"    },
    { label: "Wind Speed",    value: c.wind_speed_10m,         unit: " km/h"},
    { label: "UV Index",      value: c.uv_index,               unit: "/11"  },
    { label: "Feels Like",    value: formatTemp(c.apparent_temperature, unit), unit: getUnitSymbol(unit) },
    { label: "Precipitation", value: c.precipitation,          unit: " mm"  },
    { label: "Pressure",      value: c.surface_pressure,       unit: " hPa" },
  ];

  return (
    <div className="p-4 flex flex-col gap-4">
      {/* Hero Temp */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)] rounded-3xl p-6 relative z-10">
        <div className="flex items-end gap-4">
          <div className="font-mono text-7xl font-bold">
            {formatTemp(c.temperature_2m, unit)}
            <span className="text-3xl text-indigo-400">{getUnitSymbol(unit)}</span>
          </div>
          <div className="pb-2">
            <p className="text-xl text-indigo-300 font-medium">
              {getWeatherLabel(c.weather_code)}
            </p>
            <p className="text-sm text-indigo-100 mt-1">
              Min {formatTemp(daily.temperature_2m_min[0], unit)}° / Max {formatTemp(daily.temperature_2m_max[0], unit)}°
            </p>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-3 gap-3">
        {cards.map((card) => (
          <WeatherCard key={card.label} {...card} />
        ))}
      </div>

      {/* Sunrise Sunset */}
      <SunriseSunset sunrise={daily.sunrise[0]} sunset={daily.sunset[0]} />

      {/* Air Quality */}
      {airQuality && <AirQuality data={airQuality.current} />}

      {/* Hourly Scroll */}
      <HourlyScroll hourly={hourly} unit={unit} />

      {/* Hourly Charts */}
      <div className="mt-6">
        <h2 className="text-indigo-400 text-lg font-bold mb-4">Detailed Hourly Analysis</h2>
        <HourlyCharts hourly={hourly} unit={unit} />
      </div>
    </div>
  );
}

function getWeatherLabel(code) {
  if (code === 0)   return "Clear Sky";
  if (code <= 3)    return "Partly Cloudy";
  if (code <= 48)   return "Foggy";
  if (code <= 67)   return "Rainy";
  if (code <= 77)   return "Snowy";
  if (code <= 99)   return "Thunderstorm";
  return "Unknown";
}