import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => setSubmitted(false), 3000); // hide success message after 3 sec
  };

  return (
    <div className="min-h-screen bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4">

        {/* Page Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800">Get in Touch</h1>
          <p className="mt-4 text-gray-600 text-lg">
            We're here to help! Contact us for any inquiries or property questions.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* Left: Contact Info */}
          <div className="flex flex-col justify-center gap-8">
            <div className="bg-white shadow-xl rounded-2xl p-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">Contact Info</h2>
              <p className="text-gray-600 mb-6">Reach out via email, phone, or visit us at our office.</p>

              <div className="space-y-4 text-gray-700">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 2H8a2 2 0 00-2 2v16l8-5 8 5V4a2 2 0 00-2-2z" />
                  </svg>
                  <span>contact@realestate-demo.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h2l2 7 2-4 2 6 2-5 2 5 2-3 2 4 2-5 2 7h2" />
                  </svg>
                  <span>+92 300 1234567</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v10H3V10a2 2 0 012-2h2M12 12v4M9 16h6" />
                  </svg>
                  <span>123 RealEstate Ave, Islamabad, Pakistan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            {submitted && (
              <div className="mb-4 p-3 bg-green-100 text-green-700 rounded font-semibold transition">
                Message sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
              <textarea
                placeholder="Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                rows="6"
                required
              ></textarea>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
