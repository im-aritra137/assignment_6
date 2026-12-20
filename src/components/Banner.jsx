import React from "react";

export default function Banner() {
  return (
    <section id="banner" className="pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full mb-4">
              <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
              <span className="text-xs font-black uppercase tracking-widest">
                New: AI-Powered Tools Available
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-gray-900 mb-6 leading-tight">
              Supercharge Your Digital Workflow
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-md">
              Access premium AI tools, design assets, templates, and
              productivity software—all in one place. Start creating faster
              today. <br></br>Explore Products
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-2xl hover:shadow-xl hover:-translate-y-1 transition">
                Explore Products →
              </button>
              <button className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition border-2 border-indigo-600 px-6 py-3 rounded-2xl hover:border-indigo-700 hover:bg-indigo-50">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Demo
              </button>
            </div>
          </div>
          <div className="hidden md:flex items-center justify-center">
            <img
              src="assets/banner.png"
              alt="Banner"
              className="w-[600px] h-[600px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
