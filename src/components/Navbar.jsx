import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-to-r from-indigo-500 to-pink-500 rounded flex items-center justify-center text-white font-bold shadow-lg">
              RE
            </div>
            <div className="text-xl font-semibold text-gray-800 hover:text-indigo-600 transition">RealEstate</div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink 
              to="/" 
              className={({isActive}) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600 transition"}
            >
              Home
            </NavLink>
            <NavLink 
              to="/listings" 
              className={({isActive}) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600 transition"}
            >
              Listings
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({isActive}) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600 transition"}
            >
              Contact
            </NavLink>

            {/* Search Bar */}
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search properties..." 
                className="px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64 transition"
              />
              <svg className="w-5 h-5 absolute right-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"/>
              </svg>
            </div>

            {/* Notifications */}
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
              </svg>
              <span className="absolute top-0 right-0 inline-block w-2 h-2 bg-red-600 rounded-full"></span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                Sign In
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 z-50">
                  <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition">Profile</Link>
                  <Link to="/settings" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition">Settings</Link>
                  <Link to="/logout" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition">Logout</Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              className="text-gray-800 hover:text-indigo-600 focus:outline-none" 
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <NavLink 
            to="/" 
            className="block px-4 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition" 
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink 
            to="/listings" 
            className="block px-4 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition" 
            onClick={() => setMenuOpen(false)}
          >
            Listings
          </NavLink>
          <NavLink 
  to="/contact" 
  className={({isActive}) => isActive ? "text-indigo-600 font-semibold" : "text-gray-600 hover:text-indigo-600 transition"}
>
  Contact
</NavLink>


          {/* Mobile Search */}
          <div className="px-4 py-3">
            <input 
              type="text" 
              placeholder="Search properties..." 
              className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          {/* Notifications */}
          <div className="px-4 py-2 flex items-center gap-2">
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
              </svg>
              <span className="absolute top-0 right-0 inline-block w-2 h-2 bg-red-600 rounded-full"></span>
            </button>
            <span className="text-gray-700 font-semibold">Notifications</span>
          </div>

          {/* Profile Dropdown */}
          <div className="px-4 py-2 border-t">
            <button 
              className="w-full text-left px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              Sign In / Profile
            </button>
            {profileOpen && (
              <div className="mt-2 bg-white border rounded-lg shadow-lg">
                <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition">Profile</Link>
                <Link to="/settings" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition">Settings</Link>
                <Link to="/logout" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition">Logout</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
