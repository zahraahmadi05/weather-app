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
    <div className="flex flex-col items-center gap-4 mt-6">
      <h1 className="text-3xl text-blue-500 font-bold">Weather App</h1>

      <form onSubmit={handleChange} className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter a city name"
          className="p-4 text-2xl border border-gray-300 rounded-2xl"
        />
        <button
          type="submit"
          className="px-6 text-2xl text-white bg-blue-500 rounded-2xl"
        >
          Search
        </button>
      </form>

      {loading && <p>Loading ...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {weather && (
        <div className="text-xl text-center">
          <p>{weather.name}, {weather.sys.country}</p>
          <p>{Math.round(weather.main.temp)}°C</p>
          <p>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

// export
export default App;
