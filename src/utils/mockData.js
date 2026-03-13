export function getMockWeatherData(city = 'San Francisco') {
  const cityData = {
    'San Francisco': {
      current: {
        city: 'San Francisco',
        date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
        temp: 68,
        high: 72,
        low: 58,
        condition: 'Sunny',
      },
      details: {
        humidity: 65,
        wind: 12,
        uv: 6,
        visibility: 10,
      },
      forecast: [
        { day: 'Mon', high: 72, low: 58, condition: 'Sunny' },
        { day: 'Tue', high: 70, low: 56, condition: 'Partly Cloudy' },
        { day: 'Wed', high: 68, low: 55, condition: 'Cloudy' },
        { day: 'Thu', high: 66, low: 54, condition: 'Rainy' },
        { day: 'Fri', high: 71, low: 57, condition: 'Sunny' },
      ],
    },
  }

  const defaultData = {
    current: {
      city: city,
      date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
      temp: 75,
      high: 80,
      low: 65,
      condition: 'Clear',
    },
    details: {
      humidity: 55,
      wind: 8,
      uv: 7,
      visibility: 12,
    },
    forecast: [
      { day: 'Mon', high: 80, low: 65, condition: 'Clear' },
      { day: 'Tue', high: 78, low: 64, condition: 'Sunny' },
      { day: 'Wed', high: 76, low: 62, condition: 'Partly Cloudy' },
      { day: 'Thu', high: 74, low: 60, condition: 'Cloudy' },
      { day: 'Fri', high: 77, low: 63, condition: 'Sunny' },
    ],
  }

  return cityData[city] || defaultData
}