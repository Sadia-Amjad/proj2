import React, { useState } from "react";

export default function PropertyCard({ property, toggleFav, isFav }) {
  const [showLightbox, setShowLightbox] = useState(false);

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer">
      <img 
        src={property.featured_image} 
        alt={property.title} 
        className="w-full h-64 object-cover transform hover:scale-105 transition duration-500"
        onClick={() => setShowLightbox(true)}
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
        <h3 className="font-bold text-lg">{property.title}</h3>
        <p className="text-sm">{property.location}</p>
        <p className="font-semibold mt-1">PKR {property.price.toLocaleString()}</p>
      </div>
      <div 
        className="absolute top-3 right-3 bg-white/80 rounded-full p-2 cursor-pointer"
        onClick={() => toggleFav(property.id)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${isFav ? 'text-red-600' : 'text-gray-800'}`} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>

      {/* Lightbox */}
      {showLightbox && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setShowLightbox(false)}
        >
          <img src={property.featured_image} alt={property.title} className="max-h-[90%] max-w-[90%] rounded-lg shadow-xl"/>
        </div>
      )}
    </div>
  )
}
