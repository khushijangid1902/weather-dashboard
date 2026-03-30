export default function SunriseSunset({ sunrise, sunset }) {
  const formatTime = (isoString) => {
    if (!isoString) return "N/A";
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Sunrise Card */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl">🌅</div>
          <div>
            <p className="text-xs uppercase tracking-widest text-orange-400 mb-1">Sunrise</p>
            <p className="font-mono text-lg text-orange-200 font-bold">{formatTime(sunrise)}</p>
          </div>
        </div>
      </div>

      {/* Sunset Card */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl">🌇</div>
          <div>
            <p className="text-xs uppercase tracking-widest text-purple-400 mb-1">Sunset</p>
            <p className="font-mono text-lg text-purple-200 font-bold">{formatTime(sunset)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}