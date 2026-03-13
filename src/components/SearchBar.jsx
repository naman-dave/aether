import React from 'react'

function SearchBar({ value, onChange, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(value)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 animate-fade-in-up stagger-1">
      <div className="relative max-w-2xl">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search for a city..."
          className="search-input w-full px-6 py-4 rounded-2xl text-white text-lg font-medium placeholder:font-normal"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 glass-card px-6 py-2 rounded-xl text-white font-semibold hover:bg-white/30 transition-all duration-300"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </form>
  )
}

export default SearchBar