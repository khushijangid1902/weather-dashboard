export default function AirQuality({ data }) {
  if (!data) return null;

  const getAQILabel = (pm25) => {
    if (pm25 <= 12)    return { label: "Good",                  textClass: "text-green-200",  borderClass: "border-green-700/30",  bg: "bg-green-900/30"  };
    if (pm25 <= 35.4)  return { label: "Moderate",              textClass: "text-yellow-200", borderClass: "border-yellow-700/30", bg: "bg-yellow-900/30" };
    if (pm25 <= 55.4)  return { label: "Unhealthy for Groups",  textClass: "text-orange-200", borderClass: "border-orange-700/30", bg: "bg-orange-900/30" };
    if (pm25 <= 150.4) return { label: "Unhealthy",             textClass: "text-red-200",    borderClass: "border-red-700/30",    bg: "bg-red-900/30"    };
    return               { label: "Hazardous",               textClass: "text-purple-200", borderClass: "border-purple-700/30", bg: "bg-purple-900/30" };
  };

  const pm25 = data.pm2_5 ?? 0;
  const pm10 = data.pm10 ?? 0;
  const co   = data.carbon_monoxide ?? 0;
  const no2  = data.nitrogen_dioxide ?? 0;
  const so2  = data.sulphur_dioxide;
  const co2  = data.carbon_dioxide;

  const aqi = getAQILabel(pm25);

  return (
    <div className={`glass-card ${aqi.bg} border ${aqi.borderClass} p-4`}>
      <div className="mb-4">
        <p className="text-xs uppercase tracking-widest text-indigo-400 mb-2">Air Quality</p>
        <p className={`text-2xl font-bold ${aqi.textClass}`}>{aqi.label}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
          <p className="text-xs uppercase tracking-widest text-indigo-500 mb-1">PM 2.5</p>
          <p className="font-mono text-lg text-indigo-200 font-bold">
            {Math.round(pm25)}<span className="text-xs text-indigo-500 ml-1">μg/m³</span>
          </p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
          <p className="text-xs uppercase tracking-widest text-indigo-500 mb-1">PM 10</p>
          <p className="font-mono text-lg text-indigo-200 font-bold">
            {Math.round(pm10)}<span className="text-xs text-indigo-500 ml-1">μg/m³</span>
          </p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
          <p className="text-xs uppercase tracking-widest text-indigo-500 mb-1">CO</p>
          <p className="font-mono text-lg text-indigo-200 font-bold">
            {Math.round(co * 10) / 10}<span className="text-xs text-indigo-500 ml-1">μmol/m³</span>
          </p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
          <p className="text-xs uppercase tracking-widest text-indigo-500 mb-1">NO₂</p>
          <p className="font-mono text-lg text-indigo-200 font-bold">
            {Math.round(no2 * 10) / 10}<span className="text-xs text-indigo-500 ml-1">μmol/m³</span>
          </p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
          <p className="text-xs uppercase tracking-widest text-indigo-500 mb-1">SO₂</p>
          <p className="font-mono text-lg text-indigo-200 font-bold">
            {so2 !== undefined ? Math.round(so2 * 10) / 10 : "--"}<span className="text-xs text-indigo-500 ml-1">μg/m³</span>
          </p>
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 border border-white/10">
          <p className="text-xs uppercase tracking-widest text-indigo-500 mb-1">CO₂</p>
          <p className="font-mono text-lg text-indigo-200 font-bold">
            {co2 !== undefined ? Math.round(co2 * 10) / 10 : "--"}<span className="text-xs text-indigo-500 ml-1">ppm</span>
          </p>
        </div>
      </div>
    </div>
  );
}