// import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
// import { celsiusToFahrenheit, getUnitSymbol } from "../utils/weatherUtils";

// export default function HourlyCharts({ hourly, unit }) {
//   if (!hourly || !hourly.time) {
//     return <div className="p-4 text-indigo-400">No hourly data available</div>;
//   }

//   const chartData = hourly.time.slice(0, 24).map((time, i) => {
//     const rawTemp = parseFloat(hourly.temperature_2m?.[i]) ?? 0;
//     return {
//       time: new Date(time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
//       temp: unit === 'F' ? celsiusToFahrenheit(rawTemp) : rawTemp,
//       humidity:   parseFloat(hourly.relative_humidity_2m?.[i])  ?? 0,
//       wind:       parseFloat(hourly.wind_speed_10m?.[i])        ?? 0,
//       rain:       parseFloat(hourly.precipitation?.[i])         ?? 0,
//       visibility: (parseFloat(hourly.visibility?.[i]) / 1000)   ?? 0,
//     };
//   });

//   const margin = { top: 5, right: 30, left: 0, bottom: 5 };
//   const tooltipStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' };

//   return (
//     <div className="space-y-6 p-4">
//       {/* Temperature */}
//       <div className="glass-card p-4">
//         <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Temperature Trend</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <LineChart data={chartData} margin={margin}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//             <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
//             <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
//             <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#60a5fa', strokeWidth: 2 }} formatter={(v) => `${Math.round(v)}${getUnitSymbol(unit)}`} />
//             <Line type="monotone" dataKey="temp" stroke="#60a5fa" strokeWidth={3} dot={false} isAnimationActive={true} />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Humidity */}
//       <div className="glass-card p-4">
//         <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Humidity Level</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <LineChart data={chartData} margin={margin}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//             <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
//             <YAxis stroke="#64748b" style={{ fontSize: '12px' }} domain={[0, 100]} />
//             <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#34d399', strokeWidth: 2 }} formatter={(v) => `${Math.round(v)}%`} />
//             <Line type="natural" dataKey="humidity" stroke="#34d399" strokeWidth={3} dot={false} />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Wind Speed */}
//       <div className="glass-card p-4">
//         <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Wind Speed</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart data={chartData} margin={margin}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//             <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
//             <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
//             <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} km/h`} />
//             <Bar dataKey="wind" fill="#fbbf24" radius={[8, 8, 0, 0]} isAnimationActive={true} />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Precipitation */}
//       <div className="glass-card p-4">
//         <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Precipitation</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <BarChart data={chartData} margin={margin}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//             <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
//             <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
//             <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v.toFixed(2)} mm`} />
//             <Bar dataKey="rain" fill="#818cf8" radius={[8, 8, 0, 0]} />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Visibility */}
//       <div className="glass-card p-4">
//         <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Visibility</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <LineChart data={chartData} margin={margin}>
//             <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//             <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
//             <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
//             <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} km`} />
//             <Line type="monotone" dataKey="visibility" stroke="#f472b6" strokeWidth={3} dot={false} />
//           </LineChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

import { useState, useCallback } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea } from 'recharts';
import { celsiusToFahrenheit, getUnitSymbol } from "../utils/weatherUtils";
 
// ─── Reusable Zoom Hook ───────────────────────────────────────────────────────
function useZoom(data) {
  const [refAreaLeft, setRAL]   = useState('');
  const [refAreaRight, setRAR]  = useState('');
  const [isSelecting, setIsSel] = useState(false);
  const [zoomData, setZoomData] = useState(data);
 
  const onMouseDown = useCallback((e) => {
    if (e?.activeLabel) { setRAL(e.activeLabel); setIsSel(true); }
  }, []);
 
  const onMouseMove = useCallback((e) => {
    if (isSelecting && e?.activeLabel) setRAR(e.activeLabel);
  }, [isSelecting]);
 
  const onMouseUp = useCallback(() => {
    if (!refAreaLeft || !refAreaRight || refAreaLeft === refAreaRight) {
      setRAL(''); setRAR(''); setIsSel(false); return;
    }
    const idxL = data.findIndex(d => d.time === refAreaLeft);
    const idxR = data.findIndex(d => d.time === refAreaRight);
    const [i1, i2] = idxL < idxR ? [idxL, idxR] : [idxR, idxL];
    setZoomData(data.slice(i1, i2 + 1));
    setRAL(''); setRAR(''); setIsSel(false);
  }, [refAreaLeft, refAreaRight, data]);
 
  const zoomOut = useCallback(() => {
    setZoomData(data); setRAL(''); setRAR('');
  }, [data]);
 
  const isZoomed = zoomData.length !== data.length;
 
  return { zoomData, refAreaLeft, refAreaRight, isZoomed, onMouseDown, onMouseMove, onMouseUp, zoomOut };
}
 
// ─── Zoom Button ──────────────────────────────────────────────────────────────
function ZoomBtn({ zoom }) {
  return zoom.isZoomed ? (
    <button
      onClick={zoom.zoomOut}
      className="text-xs px-3 py-1 rounded-lg bg-indigo-800 hover:bg-indigo-700 text-indigo-200 transition-all border border-indigo-600"
    >
      🔍 Zoom Out
    </button>
  ) : (
    <span className="text-xs text-indigo-600 italic">Click & drag to zoom in</span>
  );
}
 
// ─── Main Component ───────────────────────────────────────────────────────────
export default function HourlyCharts({ hourly, unit }) {
  if (!hourly || !hourly.time) {
    return <div className="p-4 text-indigo-400">No hourly data available</div>;
  }
 
  const allData = hourly.time.slice(0, 24).map((time, i) => {
    const rawTemp = parseFloat(hourly.temperature_2m?.[i]) ?? 0;
    return {
      time:       new Date(time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      temp:       unit === 'F' ? celsiusToFahrenheit(rawTemp) : rawTemp,
      humidity:   parseFloat(hourly.relative_humidity_2m?.[i])  ?? 0,
      wind:       parseFloat(hourly.wind_speed_10m?.[i])        ?? 0,
      rain:       parseFloat(hourly.precipitation?.[i])         ?? 0,
      visibility: (parseFloat(hourly.visibility?.[i]) / 1000)   ?? 0,
    };
  });
 
  const temp       = useZoom(allData);
  const humid      = useZoom(allData);
  const wind       = useZoom(allData);
  const rain       = useZoom(allData);
  const visibility = useZoom(allData);
 
  const margin       = { top: 5, right: 30, left: 0, bottom: 5 };
  const tooltipStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' };
 
  return (
    <div className="space-y-6 p-4">
 
      {/* Temperature */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Temperature Trend</h3>
          <ZoomBtn zoom={temp} />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={temp.zoomData} margin={margin}
            onMouseDown={temp.onMouseDown} onMouseMove={temp.onMouseMove} onMouseUp={temp.onMouseUp}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#60a5fa', strokeWidth: 2 }} formatter={(v) => `${Math.round(v)}${getUnitSymbol(unit)}`} />
            <Line type="monotone" dataKey="temp" stroke="#60a5fa" strokeWidth={3} dot={false} isAnimationActive={false} />
            {temp.refAreaLeft && temp.refAreaRight && (
              <ReferenceArea x1={temp.refAreaLeft} x2={temp.refAreaRight} fill="#60a5fa" fillOpacity={0.2} strokeOpacity={0.3} />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
 
      {/* Humidity */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Humidity Level</h3>
          <ZoomBtn zoom={humid} />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={humid.zoomData} margin={margin}
            onMouseDown={humid.onMouseDown} onMouseMove={humid.onMouseMove} onMouseUp={humid.onMouseUp}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} domain={[0, 100]} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#34d399', strokeWidth: 2 }} formatter={(v) => `${Math.round(v)}%`} />
            <Line type="natural" dataKey="humidity" stroke="#34d399" strokeWidth={3} dot={false} isAnimationActive={false} />
            {humid.refAreaLeft && humid.refAreaRight && (
              <ReferenceArea x1={humid.refAreaLeft} x2={humid.refAreaRight} fill="#34d399" fillOpacity={0.2} strokeOpacity={0.3} />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
 
      {/* Wind Speed */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Wind Speed</h3>
          <ZoomBtn zoom={wind} />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={wind.zoomData} margin={margin}
            onMouseDown={wind.onMouseDown} onMouseMove={wind.onMouseMove} onMouseUp={wind.onMouseUp}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} km/h`} />
            <Bar dataKey="wind" fill="#fbbf24" radius={[8, 8, 0, 0]} isAnimationActive={false} />
            {wind.refAreaLeft && wind.refAreaRight && (
              <ReferenceArea x1={wind.refAreaLeft} x2={wind.refAreaRight} fill="#fbbf24" fillOpacity={0.2} strokeOpacity={0.3} />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>
 
      {/* Precipitation */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Precipitation</h3>
          <ZoomBtn zoom={rain} />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={rain.zoomData} margin={margin}
            onMouseDown={rain.onMouseDown} onMouseMove={rain.onMouseMove} onMouseUp={rain.onMouseUp}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v.toFixed(2)} mm`} />
            <Bar dataKey="rain" fill="#818cf8" radius={[8, 8, 0, 0]} isAnimationActive={false} />
            {rain.refAreaLeft && rain.refAreaRight && (
              <ReferenceArea x1={rain.refAreaLeft} x2={rain.refAreaRight} fill="#818cf8" fillOpacity={0.2} strokeOpacity={0.3} />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>
 
      {/* Visibility */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Visibility</h3>
          <ZoomBtn zoom={visibility} />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={visibility.zoomData} margin={margin}
            onMouseDown={visibility.onMouseDown} onMouseMove={visibility.onMouseMove} onMouseUp={visibility.onMouseUp}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
            <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} km`} />
            <Line type="monotone" dataKey="visibility" stroke="#f472b6" strokeWidth={3} dot={false} isAnimationActive={false} />
            {visibility.refAreaLeft && visibility.refAreaRight && (
              <ReferenceArea x1={visibility.refAreaLeft} x2={visibility.refAreaRight} fill="#f472b6" fillOpacity={0.2} strokeOpacity={0.3} />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
 
    </div>
  );
}