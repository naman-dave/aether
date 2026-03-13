import React, { useState } from 'react'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import DetailCards from './components/DetailCards'
import Forecast from './components/Forecast'
import { mockWeatherData } from './data/mockData'

function App() {
  const [weatherData, setWeatherData] = useState(mockWeatherData)
  const [searchValue, setSearchValue] = useState('')

  const handleSearch = (city) => {
    console.log('Searching for:', city)
    setWeatherData({
      ...mockWeatherData,
      city: city || mockWeatherData.city
    })
  }

  return (
    <div className="min-h-screen sky-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <header className="mb-8 md:mb-12 animate-fade-in-up">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 tracking-tight">
            Aether
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-medium">
            Premium weather at your fingertips
          </p>
        </header>

        <SearchBar 
          value={searchValue}
          onChange={setSearchValue}
          onSearch={handleSearch}
        />

        <CurrentWeather data={weatherData} />

        <DetailCards data={weatherData.details} />

        <Forecast forecast={weatherData.forecast} />
      </div>
    </div>
  )
}

export default App