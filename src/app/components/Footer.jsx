import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white py-8 md:py-12 px-5 md:px-20">
      <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-0">
        {/* Logo */}
        <div className="flex justify-center md:justify-start">
          <img
            className="h-20 md:h-24 object-contain"
            src="images/logo2.png"
            alt="Logo"
          />
        </div>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 justify-center">
          <div className="flex items-center gap-3">
            <Phone size={20} className="text-[#ff6d4d]" />
            <span className="text-sm md:text-base">+977 01-2478445</span>
          </div>
          <div className="flex items-center gap-3">
            <Mail size={20} className="text-[#ff6d4d]" />
            <span className="text-sm md:text-base">anupparyal@gmail.com</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={20} className="text-[#ff6d4d]" />
            <span className="text-sm md:text-base">Kathmandu, Nepal</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 my-6 md:my-8" />

      {/* Bottom text */}
      <div className="text-center">
        <p className="text-xs md:text-sm text-gray-400">
          &copy; 2025 E-Commerce Pro Shopping. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
