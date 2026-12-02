import { useState } from "react";

import {
  Search,
  CloudSun,
  Droplets,
  Wind,
  Thermometer,
  MapPin,
} from "lucide-react";

import { getWeatherByCity } from "../Service/weatherService";

import Loader from "../component/Loader";

export default function Weather() {

  const [city, setCity] = useState("Kozhikode");

  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const searchWeather = async (e) => {

    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {

      setLoading(true);

      setError("");

      const result = await getWeatherByCity(city.trim());

      setWeather(result);

    } catch (err) {

      setWeather(null);

      setError(
        err.response?.status === 404
          ? "City not found. Please check the spelling."
          : err.message || "Unable to fetch weather."
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="mx-auto max-w-5xl space-y-6">

      <div>

        <h2 className="page-title">
          Weather Information
        </h2>

        <p className="muted mt-1">
          Search any city to get live weather updates.
        </p>

      </div>

      {/* SEARCH */}

      <form
        onSubmit={searchWeather}
        className="card flex flex-col gap-3 p-4 sm:flex-row"
      >

        <div className="relative flex-1">

          <MapPin
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b8b80]"
          />

          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="input pl-10"
          />

        </div>

        <button
          disabled={loading}
          className="btn-primary"
        >
          <Search size={16} />
          Search Weather
        </button>

      </form>

      {error && (
        <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {loading && (
        <Loader label="Fetching live weather..." />
      )}

      {/* WEATHER RESULT */}

      {weather && !loading && (

        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#3b2923] via-[#795548] to-[#a98570] p-6 text-white shadow-xl sm:p-9">

          <div className="flex flex-wrap items-start justify-between gap-4">

            <div>

              <p className="text-xs font-bold uppercase tracking-widest text-white/60">
                Current Weather
              </p>

              <h3 className="mt-2 text-3xl font-bold">
                {weather.name}, {weather.sys.country}
              </h3>

              <p className="mt-1 capitalize text-white/70">
                {weather.weather[0].description}
              </p>

            </div>

            <img
              alt="Weather"
              className="h-24 w-24"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
            />

          </div>

          <div className="my-7 flex items-center gap-3">

            <p className="text-6xl font-extrabold">
              {Math.round(weather.main.temp)}°
            </p>

            <span className="text-lg text-white/70">
              C
            </span>

          </div>

          {/* WEATHER DETAILS */}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

            {[
              [
                Thermometer,
                "Feels Like",
                `${Math.round(weather.main.feels_like)}°C`,
              ],
              [
                Droplets,
                "Humidity",
                `${weather.main.humidity}%`,
              ],
              [
                Wind,
                "Wind Speed",
                `${weather.wind.speed} m/s`,
              ],
              [
                CloudSun,
                "Min / Max",
                `${Math.round(weather.main.temp_min)}° / ${Math.round(weather.main.temp_max)}°`,
              ],
            ].map(([Icon, label, value]) => (

              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/10 p-4"
              >

                <Icon
                  size={19}
                  className="mb-3 text-[#f0d5b9]"
                />

                <p className="text-xs text-white/60">
                  {label}
                </p>

                <p className="mt-1 text-lg font-bold">
                  {value}
                </p>

              </div>

            ))}

          </div>

        </div>

      )}

      {!weather && !loading && !error && (

        <div className="card flex min-h-64 flex-col items-center justify-center p-8 text-center">

          <CloudSun size={45} className="text-[#a98570]" />

          <h3 className="mt-3 font-bold">
            Your Weather, At A Glance
          </h3>

          <p className="mt-1 text-sm text-[#8b817a]">
            Search for a city to view its current weather information.
          </p>

        </div>

      )}

    </div>
  );
}
