"use client";
import { useState } from "react";
import { Send, Mail, Phone, MapPin } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can integrate EmailJS, Firestore, or your API here
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="w-full flex flex-col items-center py-12 bg-gray-50 px-5"
    >
      <h1 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">
        Get In Touch
      </h1>
      <p className="text-sm md:text-base text-gray-600 mb-8 text-center max-w-md">
        We'd love to hear from you! Fill out the form below or reach us directly
        through email or phone.
      </p>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Left Side: Contact Info */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Mail className="text-[#ff6d4d]" />
            <p className="text-sm md:text-base text-gray-700">
              anupparyal@gmail.com
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-[#ff6d4d]" />
            <p className="text-sm md:text-base text-gray-700">+977 01-234234</p>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="text-[#ff6d4d]" />
            <p className="text-sm md:text-base text-gray-700">
              Kathmandu, Nepal
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow-md mt-6">
            <h3 className="text-base md:text-lg font-semibold mb-2">
              Subscribe to our Newsletter
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Join now and get <span className="text-[#ff6d4d]">25% OFF</span> your first purchase!
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:border-[#ff6d4d]"
              />
              <button className="bg-[#ff6d4d] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#e65a3a] transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Message Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-[#ff6d4d]"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-[#ff6d4d]"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="4"
            placeholder="Your Message"
            required
            className="border px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-[#ff6d4d]"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-[#ff6d4d] text-white py-2 rounded-lg text-sm hover:bg-[#e65a3a] transition"
          >
            <Send size={16} />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
