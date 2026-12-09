import { useState } from "react";
import getCurrentWeather from "./services/api";

const cities = [
  { id: "2", name: "Chicago", lat: 41.8781, lon: -87.6298 },
  { id: "3", name: "Seoul", lat: 37.5665, lon: 126.978 },
  { id: "4", name: "Herat", lat: 34.3482, lon: 62.1997 },
  { id: "5", name: "Kabul", lat: 34.5439, lon: 69.1607 },
  { id: "6", name: "Shanghai", lat: 31.2304, lon: 121.4737 },
  { id: "9", name: "Edinburgh", lat: 55.9533, lon: -3.1883 },
];

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = async (e) => {
    const { value } = e.target;
    if (!value) return;

    const { lat, lon } = JSON.parse(value);

    try {
      setLoading(true);
      setError("");
      const data = await getCurrentWeather({ lat, lon });
      setWeather(data);
    } catch (err) {
      setError("Error for catching data");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      <h1 className="text-3xl text-blue-500 font-bold">Weather App</h1>

      <select
        onChange={handleChange}
        defaultValue=""
        className="p-6 text-2xl text-red-500"
      >
        <option value="" disabled>
          Select a city
        </option>
        {cities.map((item) => (
          <option key={item.id} value={JSON.stringify(item)}>
            {item.name}
          </option>
        ))}
      </select>

      {loading && <p>Loading ...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {weather && (
        <div className="text-xl text-center">
          <p>{weather.name}</p>
          <p>{Math.round(weather.main.temp)}°C</p>
          <p>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
