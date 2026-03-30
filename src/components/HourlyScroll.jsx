import { formatTemp } from "../utils/weatherUtils";

export default function HourlyScroll({ hourly, unit }) {
  if (!hourly || !hourly.time) return null;

  const hours = hourly.time.slice(0, 24).map((time, i) => ({
    time: new Date(time).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    temp:          hourly.temperature_2m?.[i]         ?? 0,
    humidity:      hourly.relative_humidity_2m?.[i]   ?? 0,
    precipitation: hourly.precipitation?.[i]          ?? 0,
    wind:          hourly.wind_speed_10m?.[i]          ?? 0,
    visibility:    hourly.visibility?.[i]              ?? 0,
    weatherCode:   hourly.weather_code?.[i]            ?? 0,
  }));

  const getWeatherIcon = (code) => {
    if (code === 0) return "☀️";
    if (code <= 3)  return "⛅";
    if (code <= 48) return "🌫️";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "❄️";
    return "⚡";
  };

  const getWeatherColor = (code) => {
    if (code === 0) return "from-yellow-500/20 to-yellow-600/20 border-yellow-500/30";
    if (code <= 3)  return "from-blue-500/20 to-blue-600/20 border-blue-500/30";
    if (code <= 48) return "from-gray-500/20 to-gray-600/20 border-gray-500/30";
    if (code <= 67) return "from-cyan-500/20 to-cyan-600/20 border-cyan-500/30";
    if (code <= 77) return "from-slate-500/20 to-slate-600/20 border-slate-500/30";
    return "from-purple-500/20 to-purple-600/20 border-purple-500/30";
  };

  return (
    <div className="glass-card p-4">
      <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Next 24 Hours</h3>

      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-3 pb-2">
          {hours.map((hour, i) => (
            <div
              key={i}
              className={`flex-shrink-0 bg-gradient-to-b ${getWeatherColor(hour.weatherCode)} border rounded-lg p-4 text-center min-w-[100px]`}
            >
              <p className="text-xs text-indigo-300 font-mono mb-3 font-semibold">{hour.time}</p>
              <p className="text-3xl mb-3">{getWeatherIcon(hour.weatherCode)}</p>
              <p className="font-mono text-lg text-indigo-100 font-bold mb-3">{formatTemp(hour.temp, unit)}°</p>

              <div className="space-y-2 border-t border-indigo-700/30 pt-2">
                <div className="flex items-center justify-center gap-1">
                  <span className="text-xs">💧</span>
                  <span className="text-xs text-indigo-300">{hour.humidity}%</span>
                </div>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-xs">💨</span>
                  <span className="text-xs text-indigo-300">{Math.round(hour.wind)} km/h</span>
                </div>
                {hour.precipitation > 0 && (
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-xs">🌧️</span>
                    <span className="text-xs text-cyan-300">{hour.precipitation} mm</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}