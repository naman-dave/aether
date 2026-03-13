import React from 'react'

function DetailCards({ details }) {
  const cards = [
    {
      label: 'Humidity',
      value: `${details.humidity}%`,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
        </svg>
      ),
    },
    {
      label: 'Wind Speed',
      value: `${details.wind} mph`,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      ),
    },
    {
      label: 'UV Index',
      value: details.uv,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M7.05 7.05A7 7 0 1019 12h-2a5 5 0 10-1.636-3.636" />
        </svg>
      ),
    },
    {
      label: 'Visibility',
      value: `${details.visibility} mi`,
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
      {cards.map((card, index) => (
        <div
          key={card.label}
          className="group relative overflow-hidden rounded-2xl transition-transform duration-300 hover:scale-105"
          style={{ animationDelay: `${0.3 + index * 0.05}s` }}
        >
          <div className="absolute inset-0 bg-white/15 backdrop-blur-xl"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          <div className="relative p-6 border border-white/30 rounded-2xl shadow-xl">
            <div className="text-white/70 mb-4 group-hover:text-white transition-colors duration-300">
              {card.icon}
            </div>
            <div className="text-white/70 text-sm font-body uppercase tracking-wide mb-2">
              {card.label}
            </div>
            <div className="font-display text-white text-3xl font-bold">
              {card.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default DetailCards