import React from 'react'

function Forecast({ forecast }) {
  const getWeatherIcon = (condition) => {
    const icons = {
      sunny: '☀️',
      clear: '🌙',
      cloudy: '☁️',
      rainy: '🌧️',
      'partly cloudy': '⛅',
      default: '🌤️'
    }
    return icons[condition?.toLowerCase()] || icons.default
  }

  return (
    <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <h3 className="font-display text-white text-2xl font-bold mb-4 px-2">5-Day Forecast</h3>
      
      <div className="relative overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-white/15 backdrop-blur-2xl"></div>
        
        <div className="relative border border-white/30 rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-5 divide-x divide-white/20">
            {forecast.map((day, index) => (
              <div
                key={day.day}
                className="group relative p-6 hover:bg-white/10 transition-all duration-300"
                style={{ animationDelay: `${0.4 + index * 0.05}s` }}
              >
                <div className="text-center">
                  <div className="font-body text-white/80 text-sm uppercase tracking-wide mb-3 group-hover:text-white transition-colors">
                    {day.day}
                  </div>
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {getWeatherIcon(day.condition)}
                  </div>
                  <div className="font-display text-white text-xl font-semibold mb-1">
                    {day.high}°
                  </div>
                  <div className="font-body text-white/60 text-lg">
                    {day.low}°
                  </div>
                  <div className="font-body text-white/70 text-xs mt-3 capitalize">
                    {day.condition}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Forecast