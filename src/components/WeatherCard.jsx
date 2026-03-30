export default function WeatherCard({ label, value, unit }) {
  const display =
    value == null ? "—" : typeof value === "number" ? Math.round(value * 10) / 10 : value;

  return (
    <div className="glass-card p-4">
      <p className="text-[10px] uppercase tracking-widest text-indigo-500 mb-2">{label}</p>
      <p className="font-mono text-xl text-indigo-200 font-bold">
        {display}
        <span className="text-xs text-indigo-500 ml-1">{unit}</span>
      </p>
    </div>
  );
}