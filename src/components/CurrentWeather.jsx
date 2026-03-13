import React from 'react'

function CurrentWeather({ data }) {
  const getWeatherIcon = (condition) => {
    const icons = {
      'Partly Cloudy': '⛅',
      'Sunny': '☀️',
      'Cloudy': '☁️',
      'Rainy': '🌧️',
      'Stormy': '⛈️'
    }
    return icons[condition] || '🌤️'
  }

  return (
    <div className="glass-card-strong rounded-3xl p-8 md:p-12 mb-8 animate-fade-in-up stagger-2">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-6 md:mb-0">
          <div className="flex items-center gap-3 mb-4">
            <svg className="w-6 h-6 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white">
              {data.city}
            </h2>
          </div>
          
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-7xl md:text-8xl lg:text-9xl font-display font-bold text-white leading-none">
              {data.temperature}°
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-white/90">
            <span className="text-xl md:text-2xl font-medium">
              {data.condition}
            </span>
          </div>
          
          <div className="flex items-center gap-6 mt-6 text-white/80 text-lg">
            <div className="flex items-center gap-2">
              <span className="font-medium">H:</span>
              <span className="font-semibold">{data.high}°</span>
            </div>
            <div className="w-px h-6 bg-white/30"></div>
            <div className="flex items-center gap-2">
              <span className="font-medium">L:</span>
              <span className="font-semibold">{data.low}°</span>
            </div>
          </div>
        </div>
        
        <div className="animate-float">
          <div className="text-9xl md:text-[12rem] leading-none opacity-90">
            {getWeatherIcon(data.condition)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather