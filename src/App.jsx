import { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const fetchWeather = async () => {
    setError('');
    setWeather(null);
    if (!city) return setError('City cannot be empty');
    try {
      const response = await fetch(`https://weatherappbackend-pt85.onrender.com/weather?city=${city}`);
      const data = await response.json();
      if (data.error) {
        setError(data.error);
      } else {
        setWeather(data);
      }
    } catch {
      setError('Failed to fetch data');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-teal-200">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-6 text-center">Weather App</h1>
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
          <input
            type="text"
            value={city}
            onChange={e => setCity(e.target.value)}
            placeholder="Enter city name"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-400 text-gray-800 bg-gray-100"
          />
          <button
            onClick={fetchWeather}
            className="px-6 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition duration-150"
          >
            Get Weather
          </button>
        </div>
        {error && <p className="text-center text-red-500 font-medium mt-2">{error}</p>}
        {weather && (
          <div className="mt-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="text-blue-500 text-2xl font-bold">{weather.name}</span>
              <span className="text-md text-gray-600">{weather.sys.country}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <div className="bg-blue-100 rounded-lg p-4 flex flex-col items-center">
                <span className="font-bold text-xl">{weather.main.temp}°C</span>
                <span className="text-sm text-blue-700">Temperature</span>
              </div>
              <div className="bg-yellow-100 rounded-lg p-4 flex flex-col items-center">
                <span className="font-bold text-xl capitalize">{weather.weather[0].description}</span>
                <span className="text-sm text-yellow-700">Condition</span>
              </div>
              <div className="bg-green-100 rounded-lg p-4 flex flex-col items-center">
                <span className="font-bold text-xl">{weather.main.humidity}%</span>
                <span className="text-sm text-green-700">Humidity</span>
              </div>
              <div className="bg-pink-100 rounded-lg p-4 flex flex-col items-center">
                <span className="font-bold text-xl">{weather.wind.speed} m/s</span>
                <span className="text-sm text-pink-700">Wind Speed</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
