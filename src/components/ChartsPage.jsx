import HourlyCharts from '../components/HourlyCharts';

export default function ChartsPage({ weather }) {
  if (!weather) {
    return (
      <div className="p-8 text-center text-indigo-400">
        <p>Loading charts...</p>
      </div>
    );
  }

  const temps   = weather.hourly?.temperature_2m?.slice(0, 24)        ?? [];
  const humidity = weather.hourly?.relative_humidity_2m?.slice(0, 24) ?? [];
  const winds   = weather.hourly?.wind_speed_10m?.slice(0, 24)        ?? [];
  const rain    = weather.hourly?.precipitation?.slice(0, 24)         ?? [];

  const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

  return (
    <div className="p-4">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-indigo-300 mb-2">Hourly Analytics</h1>
        <p className="text-indigo-600 text-sm">24-hour weather trends and patterns</p>
      </div>

      {/* Charts */}
      <HourlyCharts hourly={weather.hourly} />

      {/* Statistics Summary */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-4">
          <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Avg Temp</p>
          <p className="text-2xl font-bold text-indigo-100">{Math.round(avg(temps))}°C</p>
        </div>

        <div className="glass-card p-4">
          <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Avg Humidity</p>
          <p className="text-2xl font-bold text-indigo-100">{Math.round(avg(humidity))}%</p>
        </div>

        <div className="glass-card p-4">
          <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Max Wind</p>
          <p className="text-2xl font-bold text-indigo-100">
            {winds.length ? Math.round(Math.max(...winds)) : 0} km/h
          </p>
        </div>

        <div className="glass-card p-4">
          <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Total Rain</p>
          <p className="text-2xl font-bold text-indigo-100">
            {Math.round(rain.reduce((a, b) => a + b, 0) * 10) / 10} mm
          </p>
        </div>
      </div>
    </div>
  );
}