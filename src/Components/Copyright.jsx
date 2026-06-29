import React from 'react';
import { Compass, ChevronUp } from 'lucide-react'; 

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white text-gray-600 font-sans border-t border-gray-100 relative">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-xl text-white flex items-center justify-center shadow-md shadow-indigo-100">
            <Compass className="w-5 h-5 transform rotate-45" />
          </div>
          <span className="text-xl font-semibold text-gray-800 tracking-tight">Restaurant</span>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-8 text-sm font-medium text-gray-500">
          <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
          <a href="#services" className="hover:text-indigo-600 transition-colors">Services</a>
          <a href="#team" className="hover:text-indigo-600 transition-colors">Team</a>
          <a href="#faq" className="hover:text-indigo-600 transition-colors">FAQ</a>
        </nav>

        {/* Social Icons (Replaced with custom SVGs to fix the Lucide export error) */}
        <div className="flex items-center gap-5 text-gray-400">
          {/* Discord */}
          <a href="#" className="hover:text-indigo-600 transition-colors" aria-label="Discord">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 127.14 96.36">
              <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a74.37,74.37,0,0,0,6.72-11A68.21,68.21,0,0,1,28,80.31c.85-.63,1.69-1.29,2.5-2a75.45,75.45,0,0,0,66.08,0c.81.68,1.65,1.34,2.5,2a68.21,68.21,0,0,1-10.74,5,74.37,74.37,0,0,0,6.72,11,105.73,105.73,0,0,0,31-18.83C130,50,123.85,27.22,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
            </svg>
          </a>

          {/* X / Twitter */}
          <a href="#" className="hover:text-indigo-600 transition-colors" aria-label="X (Twitter)">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>

          {/* GitHub */}
          <a href="#" className="hover:text-indigo-600 transition-colors" aria-label="GitHub">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Thin Divider */}
      <div className="w-full border-t border-gray-100" />

      {/* Bottom Footer Section */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-center text-xs text-gray-500 gap-1 relative">
        <span>©2026 <a href="#" className="text-indigo-600 hover:underline font-medium">Resturant</a>,</span>
        <span className="flex items-center gap-1">
          Made With <span className="text-rose-500 animate-pulse">❤️</span> for better experience
        </span>
        <span className="hidden sm:inline mx-1">•</span>
        <span>
          Designed by <a href="#" className="text-indigo-600 hover:underline font-medium">Tanmay Karmakar</a>
        </span>

        {/* Scroll to Top Button */}
        <button 
          onClick={scrollToTop}
          className="absolute cursor-pointer right-6 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-100 hover:bg-indigo-600 text-gray-600 hover:text-white transition-all duration-200 shadow-sm"
          aria-label="Scroll to topr"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}