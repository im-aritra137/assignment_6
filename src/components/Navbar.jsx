import React from 'react';

export default function Navbar({ cartCount }) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-black tracking-tight">
          <span className="text-gray-900">Digi</span>
          <span className="text-indigo-600">Tools.</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-600">
          <a href="#tools" className="hover:text-indigo-600 transition">Products</a>
          <a href="#" className="hover:text-indigo-600 transition">Features</a>
          <a href="#pricing" className="hover:text-indigo-600 transition">Pricing</a>
          <a href="#" className="hover:text-indigo-600 transition">Testimonials</a>
          <a href="#" className="hover:text-indigo-600 transition">FAQ</a>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center">
            <svg
              className="w-6 h-6 text-gray-700 hover:text-indigo-600 transition cursor-pointer"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-0.4 2M7 13l0.4 2"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-black px-2 py-0.5 rounded-full min-w-max">
                {cartCount}
              </span>
            )}
          </div>
          <button className="px-6 py-2 text-gray-700 font-bold text-sm hover:text-indigo-600 transition">
            Login
          </button>
          <button className="inline-flex items-center justify-center px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm rounded-2xl hover:shadow-lg hover:-translate-y-0.5 transition">
            Get Started ↗
          </button>
        </div>
      </nav>
    </header>
  );
}








