import { useState } from "react";
import CurrentWeather from "./Pages/CurrentWeather";
import HistoricalData from "./Pages/HistoricalData";
import { useWeather } from "./Hooks/useWeather";
 
export default function App() {
  const [activeTab, setActiveTab] = useState("current");
  const [searchInput, setSearchInput] = useState("");
 
  const [unit, setUnit] = useState("C");
  const { weather, airQuality, location, cityName, loading, error, searchCity, resetToCurrentLocation } = useWeather();
 
  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchInput.trim();
    if (!query) {
      resetToCurrentLocation();
    } else {
      searchCity(query);
    }
    setSearchInput("");
  };
 
  const handleReset = () => {
    setSearchInput("");
    resetToCurrentLocation();
  };
 
  const theme = {
    bg: "bg-gradient-to-br from-[#1e3a8a] to-[#020617] text-white relative overflow-hidden",
    topbar: "bg-white/10 backdrop-blur-md border-white/20 relative z-10",
    logo: "text-white drop-shadow-md",
    badge: "text-indigo-100 bg-white/10 border border-white/20 backdrop-blur-sm",
    searchInput: "bg-white/10 border-white/20 text-white placeholder-indigo-200 focus:border-white/50 backdrop-blur-sm shadow-inner",
    searchBtn: "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border border-white/20",
    resetBtn: "bg-white/10 border border-white/20 text-indigo-100 hover:bg-white/20 backdrop-blur-sm",
    toggleBtn: "bg-white/10 border border-white/20 text-indigo-100 hover:bg-white/20 backdrop-blur-sm",
    tabBar: "bg-white/5 border-white/20 backdrop-blur-md relative z-10",
    tabActive: "border-white text-white bg-white/20 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.1)]",
    tabInactive: "border-transparent text-indigo-200 hover:text-white",
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme.bg}`}>
      {/* Animated Clouds Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400/20 rounded-full blur-[100px] animate-cloud-1" />
        <div className="absolute top-60 right-20 w-80 h-80 bg-indigo-400/20 rounded-full blur-[100px] animate-cloud-2" />
        <div className="absolute -bottom-20 left-1/3 w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[120px] animate-cloud-3" />
      </div>

      {/* Topbar */}
      <div className={`px-4 py-3 flex flex-wrap items-center gap-3 border-b ${theme.topbar}`}>
 
        {/* Logo */}
        <span className={`font-mono text-sm tracking-widest uppercase shrink-0 ${theme.logo}`}>
          &#9729; SkyLens
        </span>
 
        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex items-center gap-2 flex-1 min-w-[180px]">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search city, state, country..."
            className={`flex-1 text-xs px-3 py-1.5 rounded-full border outline-none transition-all ${theme.searchInput}`}
          />
          <button
            type="submit"
            className={`text-xs px-3 py-1.5 rounded-full transition-all shrink-0 ${theme.searchBtn}`}
          >
            🔍 Search
          </button>
        </form>
 
        {/* Right side: city name + reset + toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {/* City name */}
          <span className={`text-xs px-3 py-1 rounded-full ${theme.badge}`}>
            {cityName ? cityName : location ? "Detecting..." : "Detecting location..."}
          </span>
 
          {/* Reset to current location */}
          <button
            onClick={handleReset}
            title="Reset to current location"
            className={`text-xs px-3 py-1 rounded-full transition-all ${theme.resetBtn}`}
          >
            📍 My Location
          </button>
 
          {/* Temperature unit toggle */}
          <div className={`flex items-center p-1 rounded-full border transition-all duration-300 ${theme.toggleBtn} shadow-lg backdrop-blur-md`}>
            <button
              onClick={() => setUnit("C")}
              className={`text-[10px] font-bold px-2 py-1 rounded-full transition-all duration-300 ${
                unit === "C"
                  ? "bg-indigo-500 text-white shadow-[0_0_12px_rgba(99,102,241,0.6)] scale-105"
                  : "text-indigo-200 hover:text-white"
              }`}
            >
              °C
            </button>
            <button
              onClick={() => setUnit("F")}
              className={`text-[10px] font-bold px-2 py-1 rounded-full transition-all duration-300 ${
                unit === "F"
                  ? "bg-indigo-500 text-white shadow-[0_0_12px_rgba(99,102,241,0.6)] scale-105"
                  : "text-indigo-200 hover:text-white"
              }`}
            >
              °F
            </button>
          </div>

        </div>
      </div>
 
      {/* Tabs */}
      <div className={`flex border-b ${theme.tabBar}`}>
        {["current", "historical"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-sm font-medium capitalize transition-all border-b-2 ${
              activeTab === tab ? theme.tabActive : theme.tabInactive
            }`}
          >
            {tab === "current" ? "Current Weather" : "Historical Data"}
          </button>
        ))}
      </div>
 
      {/* Content */}
      <div className="max-w-2xl mx-auto">
        {activeTab === "current" ? (
          <CurrentWeather weather={weather} airQuality={airQuality} loading={loading} error={error} unit={unit} />
        ) : (
          <HistoricalData location={location} unit={unit} />
        )}
      </div>
    </div>
  );
}