import React from "react";

export default function Banner() {
  return (
    <header className="bg-[url('https://images.unsplash.com/photo-1505691723518-36a8f87b4b0a?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=9')] bg-cover bg-center py-20">
      <div className="max-w-6xl mx-auto px-4 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Find your perfect home</h1>
        <p className="mb-6 text-lg md:text-xl max-w-2xl">Browse top properties in major Pakistani cities. No signup required — demo dataset.</p>
      </div>
    </header>
  );
}
