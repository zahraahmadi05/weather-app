import axios from "axios";

const APIKey = "256017e9ca349e728d8c392e41f27a59";

const client = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

async function getCurrentWeather(city) {
  const response = await client.get("/weather", {
    params: {
      q: city,
      appid: APIKey,
      units: "metric",
    },
  });
  return response.data;
}

export default getCurrentWeather;
