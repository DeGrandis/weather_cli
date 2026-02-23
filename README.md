<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/US-NationalWeatherService-Logo.svg/3840px-US-NationalWeatherService-Logo.svg.png" alt="National Weather Service" width="400">
</p>

# 🌤️ National Weather Service CLI

Command-line tool for getting current weather conditions and detailed forecasts for any US location using the official National Weather Service API. 🇺🇸

## 📦 Installation

```bash
npx skills add DeGrandis/weather_cli
```

No dependencies required - uses only Node.js built-in modules (`https`).

## Usage

```bash
# Get weather for a city
node index.js "Malvern, PA"

# Get full week forecast
node index.js "Philadelphia" "week"

# Get limited forecast periods
node index.js "New York, NY" "3"

# Full address lookup
node index.js "123 Main St, Anytown, USA"
```

## Parameters

- **location** (required): City name, city + state, or full address
- **limit** (optional): Number of forecast periods
  - Default: `5` periods
  - `full` or `week`: All available periods (~14)
  - Any number: Specific number of periods

## Output

Returns:
- **Current Conditions**: Temperature, weather description, wind
- **Forecast Periods**: Detailed day/night forecasts
- **Temperature Trends**: High/low temperatures
- **Weather Details**: Precipitation, wind speed/direction, humidity
- **Extended Outlook**: Multi-day forecast

## Examples

```bash
# Basic weather check 🌡️
node index.js "Malvern, PA"

# Get week forecast 📅
node index.js "Boston, MA" "week"

# Check specific location 📍
node index.js "40.0374,-75.5131"

# Get next 3 periods ⏰
node index.js "Denver, CO" "3"
```

## Features

- ✅ **Accurate Data**: Official NWS weather information
- 🌡️ **Current Conditions**: Real-time weather updates
- 📊 **Detailed Forecasts**: Multi-day predictions
- 🗺️ **Any US Location**: City, address, or coordinates
- 🎛️ **Flexible Periods**: Customize forecast length
- 🔓 **No API Key**: Free public NWS API

## Forecast Periods

Each period includes:
- Time period (e.g., "Tonight", "Monday", "Tuesday Night")
- Temperature (high or low)
- Weather description
- Wind speed and direction
- Detailed forecast text

## Technical Details

- **Zero dependencies**: Uses only Node.js built-in `https` module
- **Data Source**: National Weather Service API (weather.gov)
- **Geocoding**: Uses NWS geocoding for location lookup
- **Coverage**: United States only
- **Update Frequency**: Real-time NWS data
- **No authentication required**: Public API

## Location Formats

Supported location formats:
- City name: `"Philadelphia"`
- City, State: `"Malvern, PA"`
- Full address: `"123 Main St, Malvern, PA 19355"`
- Coordinates: `"40.0374,-75.5131"`

## Notes

- Only works for US locations (NWS coverage area)
- Forecasts typically include ~14 periods (7 days)
- Each period represents either day or night
- Temperature units are Fahrenheit
- Wind speeds in mph
- Forecast updates regularly from NWS

## Use Cases

- 📅 Daily weather checking
- 🚗 Trip planning
- 🎉 Event scheduling
- 🏃 Outdoor activity planning
- 📈 Weather trend monitoring
- 🌡️ Current conditions lookup

## Error Handling

- Invalid location: Returns error with suggestions
- Network issues: Displays error message
- No forecast available: Shows current conditions only

## License

MIT License

Copyright (c) 2026 DeGrandis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
