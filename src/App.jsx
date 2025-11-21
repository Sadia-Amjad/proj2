import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Listings from "./pages/Listings";
import Property from "./pages/Property";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/listings" element={<Listings />} />
  <Route path="/property/:id" element={<Property />} />
  <Route path="/contact" element={<Contact />} />
</Routes>

      </main>
      <Footer />
    </div>
  );
}
