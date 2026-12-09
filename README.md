# Weather App

A simple weather app built with React. Select a city from the dropdown and the app shows its current temperature and weather conditions using the OpenWeatherMap API.

## Features

- City selector (California, Chicago, Seoul, Herat, Kabul, Shanghai, Taipei, Hong Kong, Edinburgh, Panjshir)
- Current temperature in Celsius and a short weather description
- Loading and error states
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

## Project Structure

```
src/
├── App.jsx            # Main component: city selector and weather display
└── services/
    └── api.js         # Axios client and getCurrentWeather function
```

## Adding a City

Add a new object to the `cities` array in `src/App.jsx`:

```javascript
{ id: "11", name: "City Name", lat: 0.0, lon: 0.0 }
```

Longitude is negative for the western hemisphere (for example, Chicago is `-87.6298`).

## Build for Production

```bash
npm run build
```

When deploying (Vercel, Netlify, etc.), add `VITE_WEATHER_API_KEY` to the service's environment variables.

## License

MIT
