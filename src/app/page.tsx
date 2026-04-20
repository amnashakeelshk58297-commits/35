"use client";

import { useState } from "react";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<string>("");

  const getWeather = () => {
    // simple demo (no API)
    if (!city) return;

    if (city.toLowerCase() === "lahore") {
      setWeather("🌤️ Sunny - 32°C");
    } else if (city.toLowerCase() === "karachi") {
      setWeather("🌧️ Rainy - 28°C");
    } else {
      setWeather("🌍 Weather data not available (demo)");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🌤️ Simple Weather App</h1>

      <input
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={getWeather} style={{ padding: "8px" }}>
        Check Weather
      </button>

      <h2 style={{ marginTop: "20px" }}>{weather}</h2>
    </div>
  );
}