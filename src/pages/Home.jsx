import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import properties from '../data/properties'

export default function Home() {
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('re_favs') || '[]') } catch { return [] }
  })

  const toggleFav = (id) => {
    const updated = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id]
    setFavorites(updated)
    localStorage.setItem('re_favs', JSON.stringify(updated))
  }

  const featured = properties.slice(0, 6)
  const totalListings = properties.length
  const avgPrice = Math.round(properties.reduce((sum, p) => sum + p.price, 0) / totalListings)

  return (
    <div className="bg-gray-50 font-sans">

      {/* Hero Section */}
      <header className="relative h-[700px] flex items-center justify-center bg-gradient-to-r from-indigo-800/70 to-indigo-900/80 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80" 
          alt="luxury apartment" 
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-xl">Find Your Dream Home</h1>
          <p className="text-lg md:text-xl mb-6 drop-shadow-md">
            Explore luxurious apartments, villas, and condos across Pakistan.
          </p>
          {/* Search Form */}
          <div className="flex flex-col md:flex-row justify-center gap-2 md:gap-4 mb-6">
            <input type="text" placeholder="City or Neighborhood" className="px-4 py-3 rounded-md w-full md:w-1/3 text-black-800 focus:outline-none focus:ring-2 focus:ring-black-500 transition"/>
            <input type="number" placeholder="Max Price (PKR)" className="px-4 py-3 rounded-md w-full md:w-1/4 text-black-800 focus:outline-none focus:ring-2 focus:ring-black-500 transition"/>
            <select className="px-4 py-3 rounded-md w-full md:w-1/4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
              <option>Property Type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Condo</option>
            </select>
            <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-md font-semibold transition shadow-lg">Search</button>
          </div>
          <Link to="/listings" className="inline-block mt-2 px-6 py-3 bg-white text-indigo-600 rounded font-semibold hover:bg-gray-100 transition shadow">Browse All Listings</Link>
        </div>
      </header>

      {/* Featured Properties Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-10 text-center text-gray-800">Featured Properties</h2>
        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-gray-200">
          {featured.map(p => (
            <div key={p.id} className="min-w-[300px] flex-shrink-0 relative group">
              <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                <img src={p.featured_image} alt={p.title} className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"/>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                  <h3 className="font-bold text-lg">{p.title}</h3>
                  <p className="text-sm">{p.location}</p>
                  <p className="font-semibold mt-1">PKR {p.price.toLocaleString()}</p>
                </div>
                <div className="absolute top-3 right-3 bg-white/90 rounded-full p-2 cursor-pointer hover:scale-110 transition" onClick={() => toggleFav(p.id)}>
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${favorites.includes(p.id) ? 'text-red-600' : 'text-gray-800'}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Professional Real Estate Services</h2>
            <p className="text-gray-700 text-lg">
              We provide top-quality property listings across Pakistan. Whether you're looking for a luxurious villa, 
              a cozy apartment, or a city center condo, our platform makes finding your perfect home easy and enjoyable.
            </p>
            <p className="text-gray-700 text-lg">
              Save your favorite properties, explore detailed listings, and contact agents directly. 
              This client-side demo demonstrates a modern real estate website built with React and Tailwind CSS.
            </p>
            <Link 
              to="/listings" 
              className="inline-block mt-4 px-6 py-3 bg-indigo-600 text-white rounded hover:bg-indigo-700 font-semibold transition shadow"
            >
              Explore Listings
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {properties.slice(0,4).map((p, idx) => (
              <div key={idx} className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                <img 
                  src={p.featured_image} 
                  alt={p.title} 
                  className="w-full h-48 object-cover transform group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 rounded-xl"></div>
                <div className="absolute bottom-2 left-2 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition duration-500">
                  {p.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition flex flex-col items-center justify-center gap-2">
          <div className="text-4xl font-bold text-indigo-600">{totalListings}</div>
          <div className="text-gray-600 mt-2">Total Listings</div>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition flex flex-col items-center justify-center gap-2">
          <div className="text-4xl font-bold text-indigo-600">PKR {avgPrice.toLocaleString()}</div>
          <div className="text-gray-600 mt-2">Average Price</div>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition flex flex-col items-center justify-center gap-2">
          <div className="text-4xl font-bold text-indigo-600">100%</div>
          <div className="text-gray-600 mt-2">Client Satisfaction</div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-indigo-700 py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to find your dream home?</h2>
          <p className="text-gray-100 mb-8">Explore our listings or contact our agents for personalized assistance.</p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/listings" className="px-6 py-3 bg-white text-indigo-700 rounded hover:bg-gray-100 font-semibold transition shadow">Browse Listings</Link>
            <Link to="/contact" className="px-6 py-3 border border-white text-white rounded hover:bg-white hover:text-indigo-700 font-semibold transition shadow">Contact Us</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
