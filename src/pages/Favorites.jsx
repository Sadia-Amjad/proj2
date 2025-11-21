import React, { useState, useEffect } from "react";
import properties from "../data/properties";
import PropertyCard from "../components/PropertyCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try { setFavorites(JSON.parse(localStorage.getItem('re_favs') || '[]')) } catch {}
  }, []);

  const toggleFav = (id) => {
    const updated = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('re_favs', JSON.stringify(updated));
  };

  const favProperties = properties.filter(p => favorites.includes(p.id));

  if(favProperties.length === 0) return (
    <div className="text-center py-20 text-gray-700">No favorite properties yet.</div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">My Favorites</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {favProperties.map(p => (
          <PropertyCard key={p.id} property={p} toggleFav={toggleFav} isFav={true} />
        ))}
      </div>
    </div>
  )
}
