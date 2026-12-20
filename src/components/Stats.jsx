import React from 'react';

export default function Stats() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-purple-700 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-0">
          <div className="flex-1 text-center py-6">
            <div className="text-4xl md:text-5xl font-black tracking-tight mb-2">50K+</div>
            <div className="text-xs font-bold opacity-80 uppercase tracking-wide">Active Users</div>
          </div>
          <div className="hidden md:block w-px h-16 bg-white opacity-30"></div>
          <div className="flex-1 text-center py-6">
            <div className="text-4xl md:text-5xl font-black tracking-tight mb-2">200+</div>
            <div className="text-xs font-bold opacity-80 uppercase tracking-wide">Premium Tools</div>
          </div>
          <div className="hidden md:block w-px h-16 bg-white opacity-30"></div>
          <div className="flex-1 text-center py-6">
            <div className="text-4xl md:text-5xl font-black tracking-tight mb-2">4.9/5</div>
            <div className="text-xs font-bold opacity-80 uppercase tracking-wide">User Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}



