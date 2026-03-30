// import { useState, useEffect } from "react";
// import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
// import { fetchHistoricalWeather } from "../api/weather";
// import { formatTemp, getUnitSymbol, celsiusToFahrenheit } from "../utils/weatherUtils";

// export default function HistoricalData({ location, unit }) {
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [historicalData, setHistoricalData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//  useEffect(() => {
//   const maxDate = new Date();
//   maxDate.setDate(maxDate.getDate() - 5);  // 5 din pehle

//   const thirtyDaysAgo = new Date(maxDate.getTime() - 30 * 24 * 60 * 60 * 1000);

//   setEndDate(maxDate.toISOString().split('T')[0]);
//   setStartDate(thirtyDaysAgo.toISOString().split('T')[0]);
// }, []);

//   const maxDate = new Date();
// maxDate.setDate(maxDate.getDate() - 5);
// const today = maxDate.toISOString().split('T')[0];

//   const handleFetchData = async () => {
//     if (!startDate || !endDate) { setError("Please select both dates"); return; }
//     if (!location)               { setError("Location not available");   return; }

//     const start = new Date(startDate);
//     const end   = new Date(endDate);
//     const diffDays = (end - start) / (1000 * 60 * 60 * 24);

//     if (start > end)      { setError("Start date must be before end date");     return; }
//     if (diffDays > 730)   { setError("Maximum 2 years of data allowed");        return; }

//     setLoading(true);
//     setError(null);
//     try {
//       const data = await fetchHistoricalWeather(location.lat, location.lon, startDate, endDate);
//       setHistoricalData(data);
//     } catch (err) {
//       setError("Failed to fetch historical data: " + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const tooltipStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' };

//   return (
//     <div className="p-4 flex flex-col gap-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-indigo-300 mb-2">Historical Weather Data</h1>
//         <p className="text-indigo-600 text-sm">Analyze weather trends up to 2 years</p>
//       </div>

//       {/* Date Range Picker */}
//       <div className="glass-card p-4">
//         <p className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Select Date Range</p>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="text-xs text-indigo-300 mb-2 block uppercase tracking-widest">Start Date</label>
//             <input
//               type="date" value={startDate} max={today}
//               onChange={(e) => setStartDate(e.target.value)}
//               className="w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 text-indigo-100 focus:outline-none focus:border-white/50 transition-colors"
//             />
//           </div>

//           <div>
//             <label className="text-xs text-indigo-300 mb-2 block uppercase tracking-widest">End Date</label>
//             <input
//               type="date" value={endDate} max={today}
//               onChange={(e) => setEndDate(e.target.value)}
//               className="w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 text-indigo-100 focus:outline-none focus:border-white/50 transition-colors"
//             />
//           </div>

//           <div className="flex items-end">
//             <button
//               onClick={handleFetchData} disabled={loading}
//               className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-200 uppercase tracking-widest text-sm"
//             >
//               {loading ? "Loading..." : "Fetch Data"}
//             </button>
//           </div>
//         </div>

//         {error && (
//           <div className="mt-4 bg-red-900/20 border border-red-700/40 text-red-300 px-4 py-3 rounded-lg text-sm">
//             {error}
//           </div>
//         )}
//       </div>

//       {/* Charts */}
//       {historicalData?.daily && (
//         <div className="space-y-6">
//           {/* Temperature */}
//           <div className="glass-card p-4">
//             <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Temperature Trends</h3>
//             <div className="overflow-x-auto">
//               <ResponsiveContainer width="100%" height={350} minWidth={600}>
//                 <LineChart data={prepareChartData(historicalData.daily, unit)}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//                   <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
//                   <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
//                   <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)}${getUnitSymbol(unit)}`} />
//                   <Legend />
//                   <Line type="monotone" dataKey="tempMax"  name="Max Temp"  stroke="#ef4444" strokeWidth={2} dot={false} />
//                   <Line type="monotone" dataKey="tempMin"  name="Min Temp"  stroke="#3b82f6" strokeWidth={2} dot={false} />
//                   <Line type="monotone" dataKey="tempMean" name="Mean Temp" stroke="#f59e0b" strokeWidth={2} dot={false} />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Precipitation */}
//           <div className="glass-card p-4">
//             <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Precipitation</h3>
//             <div className="overflow-x-auto">
//               <ResponsiveContainer width="100%" height={300} minWidth={600}>
//                 <BarChart data={prepareChartData(historicalData.daily, unit)}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//                   <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
//                   <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
//                   <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v.toFixed(2)} mm`} />
//                   <Bar dataKey="precipitation" fill="#06b6d4" radius={[8, 8, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Wind Speed */}
//           <div className="glass-card p-4">
//             <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Max Wind Speed</h3>
//             <div className="overflow-x-auto">
//               <ResponsiveContainer width="100%" height={300} minWidth={600}>
//                 <BarChart data={prepareChartData(historicalData.daily, unit)}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//                   <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
//                   <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
//                   <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} km/h`} />
//                   <Bar dataKey="windSpeed" fill="#fbbf24" radius={[8, 8, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Sunrise & Sunset */}
//           <div className="glass-card p-4">
//             <h3 className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Sunrise & Sunset Times (IST)</h3>
//             <div className="overflow-x-auto">
//               <ResponsiveContainer width="100%" height={300} minWidth={600}>
//                 <LineChart data={prepareChartData(historicalData.daily, unit)}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
//                   <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
//                   <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
//                   <Tooltip contentStyle={tooltipStyle} formatter={(v) => v} />
//                   <Legend />
//                   <Line type="monotone" dataKey="sunrise" name="Sunrise" stroke="#fbbf24" strokeWidth={2} dot={false} />
//                   <Line type="monotone" dataKey="sunset"  name="Sunset"  stroke="#f97316" strokeWidth={2} dot={false} />
//                 </LineChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Stats Summary */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className="glass-card p-4">
//               <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Avg Temp</p>
//               <p className="text-2xl font-bold text-indigo-100">
//                 {formatTemp(calculateAverage(historicalData.daily.temperature_2m_mean), unit)}{getUnitSymbol(unit)}
//               </p>
//             </div>
//             <div className="glass-card p-4">
//               <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Total Rainfall</p>
//               <p className="text-2xl font-bold text-indigo-100">
//                 {calculateSum(historicalData.daily.precipitation_sum).toFixed(2)} mm
//               </p>
//             </div>
//             <div className="glass-card p-4">
//               <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Max Wind</p>
//               <p className="text-2xl font-bold text-indigo-100">
//                 {calculateMax(historicalData.daily.wind_speed_10m_max)} km/h
//               </p>
//             </div>
//             <div className="glass-card p-4">
//               <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Avg Wind</p>
//               <p className="text-2xl font-bold text-indigo-100">
//                 {calculateAverage(historicalData.daily.wind_speed_10m_max).toFixed(1)} km/h
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Loading State */}
//       {loading && (
//         <div className="flex flex-col gap-3 animate-pulse">
//           {[...Array(4)].map((_, i) => (
//             <div key={i} className="h-64 glass-card p-4" />
//           ))}
//         </div>
//       )}

//       {/* Empty State */}
//       {!historicalData && !loading && (
//         <div className="text-center py-12 text-indigo-400">
//           <p className="text-lg">Select dates and click "Fetch Data" to view historical weather</p>
//         </div>
//       )}
//     </div>
//   );
// }

// function prepareChartData(daily, unit) {
//   return (daily.time ?? []).map((date, i) => {
//     const rawMax = daily.temperature_2m_max?.[i] ?? 0;
//     const rawMin = daily.temperature_2m_min?.[i] ?? 0;
//     const rawMean = daily.temperature_2m_mean?.[i] ?? 0;

//     return {
//       date:          new Date(date).toLocaleDateString('en-IN'),
//       tempMax:       unit === 'F' ? celsiusToFahrenheit(rawMax) : rawMax,
//       tempMin:       unit === 'F' ? celsiusToFahrenheit(rawMin) : rawMin,
//       tempMean:      unit === 'F' ? celsiusToFahrenheit(rawMean) : rawMean,
//       precipitation: daily.precipitation_sum?.[i]      ?? 0,
//       windSpeed:     daily.wind_speed_10m_max?.[i]     ?? 0,
//       sunrise:       convertToIST(daily.sunrise?.[i]),
//       sunset:        convertToIST(daily.sunset?.[i]),
//     };
//   });
// }

// function convertToIST(isoString) {
//   if (!isoString) return "N/A";
//   const date = new Date(isoString);
//   if (isNaN(date.getTime())) return "N/A";
//   return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
// }

// function calculateAverage(arr) {
//   if (!arr?.length) return 0;
//   return Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;
// }

// function calculateSum(arr) {
//   if (!arr?.length) return 0;
//   return arr.reduce((a, b) => a + b, 0);
// }

// function calculateMax(arr) {
//   if (!arr?.length) return 0;
//   return Math.round(Math.max(...arr));
// }

import { useState, useEffect, useCallback } from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceArea } from 'recharts';
import { fetchHistoricalWeather } from "../api/weather";
import { formatTemp, getUnitSymbol, celsiusToFahrenheit } from "../utils/weatherUtils";
 
// ─── Reusable Zoom Hook ───────────────────────────────────────────────────────
function useZoom(data) {
  const [refAreaLeft, setRAL]   = useState('');
  const [refAreaRight, setRAR]  = useState('');
  const [isSelecting, setIsSel] = useState(false);
  const [zoomData, setZoomData] = useState(data);
 
  useEffect(() => {
    setZoomData(data);
    setRAL(''); setRAR(''); setIsSel(false);
  }, [data]);
 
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
    const idxL = data.findIndex(d => d.date === refAreaLeft);
    const idxR = data.findIndex(d => d.date === refAreaRight);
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
export default function HistoricalData({ location, unit }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate]     = useState("");
  const [historicalData, setHistoricalData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [chartData, setChartData] = useState([]);
 
  useEffect(() => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() - 5);
    const thirtyDaysAgo = new Date(maxDate.getTime() - 30 * 24 * 60 * 60 * 1000);
    setEndDate(maxDate.toISOString().split('T')[0]);
    setStartDate(thirtyDaysAgo.toISOString().split('T')[0]);
  }, []);
 
  // Rebuild chartData when historicalData or unit changes
  useEffect(() => {
    if (historicalData?.daily) {
      setChartData(prepareChartData(historicalData.daily, unit));
    }
  }, [historicalData, unit]);
 
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() - 5);
  const today = maxDate.toISOString().split('T')[0];
 
  const handleFetchData = async () => {
    if (!startDate || !endDate) { setError("Please select both dates"); return; }
    if (!location)               { setError("Location not available");   return; }
    const start    = new Date(startDate);
    const end      = new Date(endDate);
    const diffDays = (end - start) / (1000 * 60 * 60 * 24);
    if (start > end)    { setError("Start date must be before end date"); return; }
    if (diffDays > 730) { setError("Maximum 2 years of data allowed");    return; }
    setLoading(true); setError(null);
    try {
      const data = await fetchHistoricalWeather(location.lat, location.lon, startDate, endDate);
      setHistoricalData(data);
    } catch (err) {
      setError("Failed to fetch historical data: " + err.message);
    } finally {
      setLoading(false);
    }
  };
 
  const tempZoom = useZoom(chartData);
  const rainZoom = useZoom(chartData);
  const windZoom = useZoom(chartData);
  const sunZoom  = useZoom(chartData);
 
  const tooltipStyle = { backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px', color: '#e2e8f0' };
  const margin = { top: 5, right: 30, left: 0, bottom: 5 };
 
  return (
    <div className="p-4 flex flex-col gap-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-indigo-300 mb-2">Historical Weather Data</h1>
        <p className="text-indigo-600 text-sm">Analyze weather trends up to 2 years</p>
      </div>
 
      {/* Date Range Picker */}
      <div className="glass-card p-4">
        <p className="text-indigo-400 text-sm font-semibold mb-4 uppercase tracking-widest">Select Date Range</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-indigo-300 mb-2 block uppercase tracking-widest">Start Date</label>
            <input
              type="date" value={startDate} max={today}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 text-indigo-100 focus:outline-none focus:border-white/50 transition-colors"
            />
          </div>
          <div>
            <label className="text-xs text-indigo-300 mb-2 block uppercase tracking-widest">End Date</label>
            <input
              type="date" value={endDate} max={today}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2 text-indigo-100 focus:outline-none focus:border-white/50 transition-colors"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={handleFetchData} disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-200 uppercase tracking-widest text-sm"
            >
              {loading ? "Loading..." : "Fetch Data"}
            </button>
          </div>
        </div>
        {error && (
          <div className="mt-4 bg-red-900/20 border border-red-700/40 text-red-300 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}
      </div>
 
      {/* Charts */}
      {historicalData?.daily && (
        <div className="space-y-6">
 
          {/* Temperature */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Temperature Trends</h3>
              <ZoomBtn zoom={tempZoom} />
            </div>
            <div className="overflow-x-auto">
              <ResponsiveContainer width="100%" height={350} minWidth={600}>
                <LineChart data={tempZoom.zoomData} margin={margin}
                  onMouseDown={tempZoom.onMouseDown} onMouseMove={tempZoom.onMouseMove} onMouseUp={tempZoom.onMouseUp}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)}${getUnitSymbol(unit)}`} />
                  <Legend />
                  <Line type="monotone" dataKey="tempMax"  name="Max Temp"  stroke="#ef4444" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="tempMin"  name="Min Temp"  stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="tempMean" name="Mean Temp" stroke="#f59e0b" strokeWidth={2} dot={false} isAnimationActive={false} />
                  {tempZoom.refAreaLeft && tempZoom.refAreaRight && (
                    <ReferenceArea x1={tempZoom.refAreaLeft} x2={tempZoom.refAreaRight} fill="#f59e0b" fillOpacity={0.2} strokeOpacity={0.3} />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
 
          {/* Precipitation */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Precipitation</h3>
              <ZoomBtn zoom={rainZoom} />
            </div>
            <div className="overflow-x-auto">
              <ResponsiveContainer width="100%" height={300} minWidth={600}>
                <BarChart data={rainZoom.zoomData} margin={margin}
                  onMouseDown={rainZoom.onMouseDown} onMouseMove={rainZoom.onMouseMove} onMouseUp={rainZoom.onMouseUp}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v.toFixed(2)} mm`} />
                  <Bar dataKey="precipitation" fill="#06b6d4" radius={[8, 8, 0, 0]} isAnimationActive={false} />
                  {rainZoom.refAreaLeft && rainZoom.refAreaRight && (
                    <ReferenceArea x1={rainZoom.refAreaLeft} x2={rainZoom.refAreaRight} fill="#06b6d4" fillOpacity={0.2} strokeOpacity={0.3} />
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
 
          {/* Wind Speed */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Max Wind Speed</h3>
              <ZoomBtn zoom={windZoom} />
            </div>
            <div className="overflow-x-auto">
              <ResponsiveContainer width="100%" height={300} minWidth={600}>
                <BarChart data={windZoom.zoomData} margin={margin}
                  onMouseDown={windZoom.onMouseDown} onMouseMove={windZoom.onMouseMove} onMouseUp={windZoom.onMouseUp}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${Math.round(v)} km/h`} />
                  <Bar dataKey="windSpeed" fill="#fbbf24" radius={[8, 8, 0, 0]} isAnimationActive={false} />
                  {windZoom.refAreaLeft && windZoom.refAreaRight && (
                    <ReferenceArea x1={windZoom.refAreaLeft} x2={windZoom.refAreaRight} fill="#fbbf24" fillOpacity={0.2} strokeOpacity={0.3} />
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
 
          {/* Sunrise & Sunset */}
          <div className="glass-card p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Sunrise & Sunset Times (IST)</h3>
              <ZoomBtn zoom={sunZoom} />
            </div>
            <div className="overflow-x-auto">
              <ResponsiveContainer width="100%" height={300} minWidth={600}>
                <LineChart data={sunZoom.zoomData} margin={margin}
                  onMouseDown={sunZoom.onMouseDown} onMouseMove={sunZoom.onMouseMove} onMouseUp={sunZoom.onMouseUp}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} allowDataOverflow />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => v} />
                  <Legend />
                  <Line type="monotone" dataKey="sunrise" name="Sunrise" stroke="#fbbf24" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="sunset"  name="Sunset"  stroke="#f97316" strokeWidth={2} dot={false} isAnimationActive={false} />
                  {sunZoom.refAreaLeft && sunZoom.refAreaRight && (
                    <ReferenceArea x1={sunZoom.refAreaLeft} x2={sunZoom.refAreaRight} fill="#fbbf24" fillOpacity={0.2} strokeOpacity={0.3} />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
 
          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="glass-card p-4">
              <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Avg Temp</p>
              <p className="text-2xl font-bold text-indigo-100">
                {formatTemp(calculateAverage(historicalData.daily.temperature_2m_mean), unit)}{getUnitSymbol(unit)}
              </p>
            </div>
            <div className="glass-card p-4">
              <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Total Rainfall</p>
              <p className="text-2xl font-bold text-indigo-100">
                {calculateSum(historicalData.daily.precipitation_sum).toFixed(2)} mm
              </p>
            </div>
            <div className="glass-card p-4">
              <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Max Wind</p>
              <p className="text-2xl font-bold text-indigo-100">
                {calculateMax(historicalData.daily.wind_speed_10m_max)} km/h
              </p>
            </div>
            <div className="glass-card p-4">
              <p className="text-indigo-500 text-xs font-semibold uppercase mb-2">Avg Wind</p>
              <p className="text-2xl font-bold text-indigo-100">
                {calculateAverage(historicalData.daily.wind_speed_10m_max).toFixed(1)} km/h
              </p>
            </div>
          </div>
        </div>
      )}
 
      {/* Loading State */}
      {loading && (
        <div className="flex flex-col gap-3 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-64 glass-card p-4" />
          ))}
        </div>
      )}
 
      {/* Empty State */}
      {!historicalData && !loading && (
        <div className="text-center py-12 text-indigo-400">
          <p className="text-lg">Select dates and click "Fetch Data" to view historical weather</p>
        </div>
      )}
    </div>
  );
}
 
function prepareChartData(daily, unit) {
  return (daily.time ?? []).map((date, i) => {
    const rawMax  = daily.temperature_2m_max?.[i]  ?? 0;
    const rawMin  = daily.temperature_2m_min?.[i]  ?? 0;
    const rawMean = daily.temperature_2m_mean?.[i] ?? 0;
    return {
      date:          new Date(date).toLocaleDateString('en-IN'),
      tempMax:       unit === 'F' ? celsiusToFahrenheit(rawMax)  : rawMax,
      tempMin:       unit === 'F' ? celsiusToFahrenheit(rawMin)  : rawMin,
      tempMean:      unit === 'F' ? celsiusToFahrenheit(rawMean) : rawMean,
      precipitation: daily.precipitation_sum?.[i]  ?? 0,
      windSpeed:     daily.wind_speed_10m_max?.[i] ?? 0,
      sunrise:       convertToIST(daily.sunrise?.[i]),
      sunset:        convertToIST(daily.sunset?.[i]),
    };
  });
}
 
function convertToIST(isoString) {
  if (!isoString) return "N/A";
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "N/A";
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
}
 
function calculateAverage(arr) {
  if (!arr?.length) return 0;
  return Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;
}
 
function calculateSum(arr) {
  if (!arr?.length) return 0;
  return arr.reduce((a, b) => a + b, 0);
}
 
function calculateMax(arr) {
  if (!arr?.length) return 0;
  return Math.round(Math.max(...arr));
}