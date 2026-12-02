import {
  CloudSun,
  Droplets,
  Wind,
} from "lucide-react";

export default function WeatherCard({ weather }) {

  if (!weather) {
    return (
      <div className="card flex min-h-44 items-center justify-center p-5 text-sm text-[#8b817a]">
        Weather data is not available.
      </div>
    );
  }

  return (

    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#604238] to-[#987765] p-5 text-white shadow-lg">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-xs text-white/70">
            WEATHER TODAY
          </p>

          <h3 className="mt-1 text-lg font-bold">
            {weather.name}, {weather.sys.country}
          </h3>
        </div>

        <CloudSun size={30} className="text-[#f5d9a7]" />

      </div>

      <div className="mt-4 flex items-center gap-3">

        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="Weather"
          className="h-16 w-16"
        />

        <div>
          <p className="text-4xl font-extrabold">
            {Math.round(weather.main.temp)}°C
          </p>

          <p className="text-xs capitalize text-white/75">
            {weather.weather[0].description}
          </p>
        </div>

      </div>

      <div className="mt-4 flex gap-5 border-t border-white/15 pt-3 text-xs text-white/80">

        <span className="flex items-center gap-2">
          <Droplets size={14} />
          {weather.main.humidity}%
        </span>

        <span className="flex items-center gap-2">
          <Wind size={14} />
          {weather.wind.speed} m/s
        </span>

      </div>

    </div>
  );
}