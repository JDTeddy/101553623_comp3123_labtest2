import React, { useEffect, useState } from 'react';
import './App.css';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import { getWeather$ } from './services/weatherService';

function App() {
  const [city] = useState('Toronto');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [demo, setDemo] = useState(false);


  useEffect(() => {
    setLoading(true);
    setError('');

    const subscription = getWeather$(city).subscribe((result) => {
      if (result.error) {
        setError(result.error);
      } else {
        setWeather(result.current);
        setDemo(Boolean(result.demo));
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [city]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          Weather <strong>Forecast</strong>
        </h1>
      </header>

      {demo && (
        <p className="notice">
          Demo mode: no API key found, showing the sample response. Add
          REACT_APP_OPENWEATHER_API_KEY to .env to load live data.
        </p>
      )}
      {error && <p className="notice error">{error}</p>}

      {weather && (
        <main className={`panel ${loading ? 'is-loading' : ''}`}>
          <WeatherCard weather={weather} unit="C" />
          <section className="panel-right">
          <WeatherDetails weather={weather} unit="C" />
          </section>
        </main>
      )}

      {!weather && loading && <p className="notice">Loading weather…</p>}
    </div>
  );
}

export default App;