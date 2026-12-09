import { useState } from "react";
import getCurrentWeather from "./services/api";

// components & states
function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // handle function
  const handleChange = async (e) => {
    e.preventDefault();

    const trimmed = city.trim();
    if (!trimmed) return;

    // try/catch/finally block
    try {
      setLoading(true);
      setError("");
      const data = await getCurrentWeather(trimmed);
      setWeather(data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("City not found");
      } else {
        setError("Error for catching data");
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // JSX
  return (
    <div className="min-h-screen flex flex-col items-center gap-4 pt-12 px-4 bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-700">
      <h1 className="text-4xl text-blue-500 font-bold drop-shadow">
        Weather App
      </h1>

      <form onSubmit={handleChange} className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter a city name"
          className="p-4 text-xl rounded-lg bg-white/90 placeholder-gray-500 outline-none focus:right-4 focus:ring-white/40"
        />
        <button
          type="submit"
          className="px-6 text-xl font-semibold text-blue-600 bg-white rounded-lg hover:bg-blue-500 transition"
        >
          Search
        </button>
      </form>

      {loading && <p className="text-white text-lg">Loading ...</p>}
      {error && (
        <p className="text-red-100 bg-red-500/60 px-4 py-2 rounded-lg">
          {error}
        </p>
      )}

      {weather && (
        <div className="text-white text-center bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl px-12 py-8">
          <p className="text-2xl font-semibold">
            {weather.name}, {weather.sys.country}
          </p>
          <p className="text-6xl font-bold my-3">
            {Math.round(weather.main.temp)}°C
          </p>
          <p className="text-xl capitalize">{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

// export
export default App;
