import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { celsiusToFahrenheit, getUnitSymbol } from "../utils/weatherUtils";

export default function HourlyCharts({ hourly, unit }) {
  if (!hourly || !hourly.time) {
    return <div className="p-4 text-indigo-400">No hourly data available</div>;
  }

  const chartData = hourly.time.slice(0, 24).map((time, i) => {
    const rawTemp = parseFloat(hourly.temperature_2m?.[i]) ?? 0;
    return {
      time: new Date(time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      temp: unit === 'F' ? celsiusToFahrenheit(rawTemp) : rawTemp,
      humidity:   parseFloat(hourly.relative_humidity_2m?.[i])  ?? 0,
      wind:       parseFloat(hourly.wind_speed_10m?.[i])        ?? 0,
      rain:       parseFloat(hourly.precipitation?.[i])         ?? 0,
      visibility: (parseFloat(hourly.visibility?.[i]) / 1000)   ?? 0,
    };
  });

  const margin = { top: 5, right: 30, left: 0, bottom: 5 };
  const tooltipStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' };

  return (
    <div className="space-y-6 p-4">
      {/* Temperature */}
      <div className="glass-card p-4">
        <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Temperature Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#60a5fa', strokeWidth: 2 }} formatter={(v) => `${Math.round(v)}${getUnitSymbol(unit)}`} />
            <Line type="monotone" dataKey="temp" stroke="#60a5fa" strokeWidth={3} dot={false} isAnimationActive={true} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Humidity */}
      <div className="glass-card p-4">
        <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Humidity Level</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} domain={[0, 100]} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#34d399', strokeWidth: 2 }} formatter={(v) => `${Math.round(v)}%`} />
            <Line type="natural" dataKey="humidity" stroke="#34d399" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Wind Speed */}
      <div className="glass-card p-4">
        <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Wind Speed</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} km/h`} />
            <Bar dataKey="wind" fill="#fbbf24" radius={[8, 8, 0, 0]} isAnimationActive={true} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Precipitation */}
      <div className="glass-card p-4">
        <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Precipitation</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v.toFixed(2)} mm`} />
            <Bar dataKey="rain" fill="#818cf8" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Visibility */}
      <div className="glass-card p-4">
        <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Visibility</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={margin}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} km`} />
            <Line type="monotone" dataKey="visibility" stroke="#f472b6" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}