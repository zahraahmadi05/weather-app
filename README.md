# Weather App

A simple weather app built with React. Type the name of any city and the app shows its current temperature and weather conditions using the OpenWeatherMap API.

## Features

- Search for any city by name (press Enter or click Search)
- Current temperature in Celsius and a short weather description
- Country code shown next to the city name to tell same-name cities apart
- Loading state, "City not found" message and general error handling
- Styled with Tailwind CSS

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)
- [OpenWeatherMap API](https://openweathermap.org/current)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/USERNAME/weather-app.git
cd weather-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your API key

Create a free account on [OpenWeatherMap](https://openweathermap.org/api) and generate an API key.

Create a `.env` file in the project root:

```
VITE_WEATHER_API_KEY=your_api_key_here
```

> The `.env` file is listed in `.gitignore`, so your key will not be committed.

### 4. Run the app

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

## Usage

1. Type a city name in the input field, for example `Tehran`.
2. Press Enter or click **Search**.
3. The city name, temperature and weather description appear below.

Tips:

- Use English city names (`Tehran`, not `تهران`).
- To avoid mix-ups between cities with the same name, add a country code: `Paris,FR` or `London,GB`.

## Project Structure

```
src/
├── App.jsx            # Main component: search form and weather display
└── services/
    └── api.js         # Axios client and getCurrentWeather(city) function
```

## How It Works

`getCurrentWeather(city)` in `src/services/api.js` calls the OpenWeatherMap
`/weather` endpoint with the city name (`q` parameter) and `units=metric`.
`App.jsx` keeps the input, loading, error and weather data in React state and
renders them.

## Build for Production

```bash
npm run build
```

When deploying (Vercel, Netlify, etc.), add `VITE_WEATHER_API_KEY` to the service's environment variables.

## License

MIT
