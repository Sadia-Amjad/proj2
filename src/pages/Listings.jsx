import React, { useState } from "react";
import properties from "../data/properties";
import PropertyCard from "../components/PropertyCard";

export default function Listings() {
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('re_favs') || '[]') } catch { return [] }
  });
  const [sortOrder, setSortOrder] = useState("");

  const toggleFav = (id) => {
    const updated = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('re_favs', JSON.stringify(updated));
  };

  const sorted = [...properties].sort((a, b) => {
    if(sortOrder === "asc") return a.price - b.price;
    if(sortOrder === "desc") return b.price - a.price;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Property Listings</h1>
      
      <div className="flex justify-end mb-6 gap-2">
        <select 
          className="px-4 py-2 border rounded focus:outline-none"
          value={sortOrder} 
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="">Sort by Price</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sorted.map(p => (
          <PropertyCard 
            key={p.id} 
            property={p} 
            toggleFav={toggleFav} 
            isFav={favorites.includes(p.id)}
          />
        ))}
      </div>
    </div>
  )
}
