import React, { useState } from "react";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
   // ...existing code...
   
<nav className="w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 border-b border-pink-300 shadow-lg">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      {/* Brand */}
      <div className="flex-shrink-0">
        <a href="/">
          <img
  src={logo}
  alt="Swift Cell Logo"
  className="h-16 w-full object-cover"/>
        </a>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-8">
        <a
          href="/popular-brands"
          className="text-white font-semibold hover:text-yellow-300 transition-colors"
        >
          Popular Brands
        </a>
        <a
          href="/device-categories"
          className="text-white font-semibold hover:text-green-300 transition-colors"
        >
          Device Categories
        </a>
        <a
          href="/sell-your-device"
          className="text-white font-semibold hover:text-orange-300 transition-colors"
        >
          Sell Your Device
        </a>
      </div>

      {/* Search Bar (Desktop) */}
      <div className="hidden md:flex items-center ml-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search smartphones..."
            className="pl-10 pr-3 py-2 w-64 border border-pink-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 bg-white text-gray-800"
          />
          {/* Search Icon */}
          <svg
            className="absolute left-3 top-2.5 h-4 w-4 text-pink-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
            />
          </svg>
        </div>
      </div>

      {/* Mobile Hamburger */}
      <div className="flex md:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-yellow-300 hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? (
            // Close Icon
            <svg
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Hamburger Icon
            <svg
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  </div>

  {/* Mobile Menu */}
  {mobileMenuOpen && (
    <div className="md:hidden border-t border-pink-300 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 shadow-md">
      <div className="px-4 pt-4 pb-3 space-y-3">
        <a
          href="/popular-brands"
          className="block text-white font-semibold hover:text-yellow-300"
        >
          Popular Brands
        </a>
        <a
          href="/device-categories"
          className="block text-white font-semibold hover:text-green-300"
        >
          Device Categories
        </a>
        <a
          href="/sell-your-device"
          className="block text-white font-semibold hover:text-orange-300"
        >
          Sell Your Device
        </a>

        {/* Mobile Search */}
        <div className="mt-4">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-3 py-2 border border-yellow-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 bg-white text-gray-800"
          />
        </div>
      </div>
    </div>
  )}
</nav>
// ...existing code...
  );
};

export default Navbar;
