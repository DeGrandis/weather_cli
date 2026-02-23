const https = require('https');

const UA = 'OpenClaw/1.0 (contact@openclaw.ai)';

function request(url, callback) {
  const options = {
    headers: { 'User-Agent': UA }
  };
  https.get(url, options, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
      try {
        if (res.statusCode >= 400) {
           callback(new Error(`HTTP ${res.statusCode}: ${data}`));
           return;
        }
        const json = JSON.parse(data);
        callback(null, json);
      } catch (e) {
        callback(e);
      }
    });
  }).on('error', (err) => callback(err));
}

const city = process.argv[2];
const limitArg = process.argv[3];

if (!city) {
  console.log("Usage: node index.js <city> [limit/full]");
  console.log("  limit: number of forecast periods (default: 5)");
  console.log("  full or week: show all available periods (~14)");
  process.exit(1);
}

// Default to 5 periods (combines best of both scripts)
// "full" or "week" gets everything (~14 periods)
// A number gets that many periods
let limit = 5;
if (limitArg) {
  if (limitArg === 'full' || limitArg === 'week') {
    limit = 20; // Enough for the full 7-day array
  } else {
    limit = parseInt(limitArg, 10) || 5;
  }
}

// Step 1: Geocode (Nominatim)
const geocodeUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(city)}&format=json&limit=1`;
console.log(`Looking up ${city}...`);

request(geocodeUrl, (err, geoData) => {
  if (err) return console.error("Geocoding error:", err.message);
  if (!geoData || geoData.length === 0) return console.error("City not found.");

  const lat = parseFloat(geoData[0].lat).toFixed(4);
  const lon = parseFloat(geoData[0].lon).toFixed(4);
  const displayName = geoData[0].display_name;
  
  console.log(`Found: ${displayName} (${lat}, ${lon})`);

  // Step 2: Get Grid Points (NWS)
  const pointsUrl = `https://api.weather.gov/points/${lat},${lon}`;
  
  request(pointsUrl, (err, pointData) => {
    if (err) return console.error("NWS Points error:", err.message);
    
    if (!pointData.properties || !pointData.properties.forecast) {
      console.error("No forecast grid found. This API only works for US locations.");
      return;
    }

    const forecastUrl = pointData.properties.forecast;
    const hourlyUrl = pointData.properties.forecastHourly;

    // Step 3: Get Hourly Forecast (for "Current" conditions)
    request(hourlyUrl, (err, hourlyData) => {
      if (err) {
        console.error("Hourly forecast error:", err.message);
        console.log(""); // Add spacing before forecast
      } else if (hourlyData.properties && hourlyData.properties.periods && hourlyData.properties.periods[0]) {
        const current = hourlyData.properties.periods[0];
        console.log(`\nCURRENT CONDITIONS (${current.startTime}):`);
        console.log(`${current.temperature}°${current.temperatureUnit} - ${current.shortForecast}`);
        console.log(`Wind: ${current.windSpeed} ${current.windDirection}`);
        if (current.relativeHumidity && current.relativeHumidity.value) {
          console.log(`Humidity: ${current.relativeHumidity.value}%`);
        }
      }

      // Step 4: Get Daily Forecast
      request(forecastUrl, (err, forecastData) => {
        if (err) return console.error("Forecast error:", err.message);
        
        const periods = forecastData.properties.periods;
        console.log(`\nFORECAST:`);
        console.log("-".repeat(50));
        
        // Show configurable number of periods
        periods.slice(0, limit).forEach(p => {
          console.log(`${p.name.toUpperCase()}: ${p.temperature}°${p.temperatureUnit} - ${p.shortForecast}`);
          console.log(`  ${p.detailedForecast}\n`);
        });
      });
    });
  });
});
