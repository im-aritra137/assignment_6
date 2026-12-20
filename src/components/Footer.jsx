import React from 'react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          <div>
            <div className="text-2xl font-black tracking-tight mb-4">
              <span className="text-gray-400">Digi</span>
              <span className="text-indigo-400">Tools.</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of powerful tools.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">Product</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Features</a></li>
              <li><a href="#pricing" className="text-sm text-gray-400 hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Templates</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Integrations</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">About</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Blog</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Careers</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Documentation</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Community</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-4">Social Links</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition" title="X (Twitter)">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.07-6.614-5.848 6.614H2.42l7.75-8.835L.391 2.25h6.737l4.59 6.067L17.464 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition" title="Instagram">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="2.17" y="2.17" width="19.66" height="19.66" rx="4.54" ry="4.54" fill="none" stroke="currentColor" strokeWidth="1.41"/>
                  <circle cx="12" cy="12" r="3.56" fill="none" stroke="currentColor" strokeWidth="1.41"/>
                  <circle cx="18.5" cy="5.5" r="1.3" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition" title="Facebook">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <span>© 2026 DigiTools. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


