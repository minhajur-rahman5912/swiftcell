import React from 'react';
import logo from '../../assets/logo.png';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm border-b border-gray-200">
      {/* Brand */}
      <div >
        <img src={logo} alt="Swift Cell Logo" className="h-10 w-auto" />

      </div>

      {/* Navigation Links */}
      <ul className="hidden md:flex sswiftcepace-x-6 text-gray-700 text-sm font-medium">
        <li><a href="/popular-brands" className="hover:text-blue-500">Popular Brands</a></li>
        <li><a href="/device-categories" className="hover:text-blue-500">Device Categories</a></li>
        <li><a href="/sell-your-device" className="hover:text-blue-500">Sell Your Device</a></li>
      </ul>

      {/* Search Bar */}
      <div className="flex items-center">
        <input
          type="text"
          placeholder="Search smartphones..."
          className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </nav>
  );
};

export default Navbar;