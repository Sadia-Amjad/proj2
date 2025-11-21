import React from "react";
import { useParams, Link } from "react-router-dom";
import properties from "../data/properties";

export default function Property() {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-semibold mb-4">Property not found</h2>
        <Link to="/listings" className="text-indigo-600 hover:underline">Back to listings</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">

      {/* Featured Image */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <img
          src={property.featured_image}
          alt={property.title}
          className="w-full h-96 object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 bg-gradient-to-t from-black/70 to-transparent w-full p-6 text-white">
          <h1 className="text-3xl font-bold">{property.title}</h1>
          <p className="text-lg">{property.location}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Left: Property Details */}
        <div className="md:col-span-2 space-y-6">

          {/* Image Gallery */}
          <div className="grid grid-cols-3 gap-3">
            {property.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${property.title} ${idx}`}
                className="w-full h-28 md:h-32 object-cover rounded-lg shadow hover:scale-105 transition-transform"
              />
            ))}
          </div>

          {/* Description & Info */}
          <div className="bg-white p-8 rounded-2xl shadow-xl space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">{property.title}</h2>
            <p className="text-gray-600">{property.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-gray-700 mt-4">
              <div>
                <strong>Price</strong>
                <div className="text-indigo-600 font-semibold">{property.currency} {property.price.toLocaleString()}</div>
              </div>
              <div>
                <strong>Location</strong>
                <div>{property.location}</div>
              </div>
              <div>
                <strong>Type</strong>
                <div>{property.type}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Sidebar */}
        <aside className="bg-white rounded-2xl shadow-xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="text-2xl font-bold text-indigo-600">{property.currency} {property.price.toLocaleString()}</div>
            <div className="text-gray-500">{property.location}</div>
          </div>

          <div className="mt-6 space-y-2 text-gray-700">
            <div><strong>Bedrooms:</strong> {property.bedrooms}</div>
            <div><strong>Bathrooms:</strong> {property.bathrooms}</div>
            <div><strong>Area:</strong> {property.area_sqft} sqft</div>
          </div>

          <button className="mt-8 w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition">
            Contact Agent
          </button>
        </aside>
      </div>

      {/* Back to Listings */}
      <div className="text-center mt-12">
        <Link to="/listings" className="text-indigo-600 hover:underline font-semibold">
          ← Back to Listings
        </Link>
      </div>
    </div>
  );
}
