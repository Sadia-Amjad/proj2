import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About / Brand */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">RealEstate Demo</h2>
          <p className="text-gray-400">
            Your trusted platform to find the perfect home across Pakistan. Explore listings, save favorites, and contact agents directly.
          </p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-white transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-white transition"><FaTwitter /></a>
            <a href="#" className="hover:text-white transition"><FaInstagram /></a>
            <a href="#" className="hover:text-white transition"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-white mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/listings" className="hover:text-white transition">Listings</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-white mb-2">Contact Info</h3>
          <p>Email: <a href="mailto:info@realestate.com" className="hover:text-white transition">info@realestate.com</a></p>
          <p>Phone: <a href="tel:+923001234567" className="hover:text-white transition">+92 300 1234567</a></p>
          <p>Address: 123 Main Street, Islamabad, Pakistan</p>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-8 text-center text-gray-500 py-4 text-sm">
        © {new Date().getFullYear()} RealEstate Demo. Built with ❤️ using React + Vite + Tailwind.
      </div>
    </footer>
  );
}
