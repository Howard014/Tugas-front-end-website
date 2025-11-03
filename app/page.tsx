'use client';

import React, { useState } from 'react';

export default function Portfolio() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo dihapus */}
          <div className="hidden md:flex gap-8 text-gray-700">
            <a href="#about" className="hover:text-black transition-colors">About</a>
            <a href="#works" className="hover:text-black transition-colors">me</a>
          </div>
          <a
            href="#contact"
            className="px-6 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all duration-300 hover:scale-105"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
          {/* Profile */}
          <div
            className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            style={{ animation: 'slideUp 0.6s ease-out' }}
          >
            <div className="space-y-6 text-center">
              <div className="relative mx-auto w-48 h-48 rounded-3xl overflow-hidden bg-gradient-to-br from-blue-400 to-purple-500">
                <img
                  src="/assets/me.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-gray-500 uppercase tracking-wider">A Web Designer</p>
              <h1 className="text-4xl font-bold text-gray-900">
                Howard<br />Oei.
              </h1>
              <p className="text-gray-600">
                Halo! Saya Howard Oei, seorang web designer yang berfokus pada pembuatan desain menarik dan fungsional.
              </p>
            </div>
          </div>

          {/* About Me */}
          <div
            id="about"
            className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer relative overflow-hidden"
            onMouseEnter={() => setActiveCard('about')}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="flex flex-col justify-between h-full">
              <div className="space-y-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider">About Me</p>
                <h2 className="text-3xl font-bold text-gray-900">Keahlian Saya</h2>
                <p className="text-gray-600">
                  Saya memiliki ketertarikan dalam pengembangan antarmuka web yang sederhana namun elegan.
                </p>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💻</span>
                  <p className="text-gray-700 font-medium">HTML — Struktur halaman web</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⚡</span>
                  <p className="text-gray-700 font-medium">JavaScript — Logika dan interaktivitas</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎨</span>
                  <p className="text-gray-700 font-medium">CSS — Tampilan dan animasi</p>
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <div
                  className={`w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-300 ${
                    activeCard === 'about' ? 'bg-blue-600 scale-110' : ''
                  }`}
                >
                  <span
                    className={`text-2xl transition-colors ${
                      activeCard === 'about' ? 'text-white' : 'text-gray-600'
                    }`}
                  >
                    +
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact - GitHub Only */}
          <div
            id="contact"
            className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer relative overflow-hidden"
            onMouseEnter={() => setActiveCard('contact')}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="flex flex-col justify-between h-full">
              <div className="space-y-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider">contact</p>
                <h2 className="text-3xl font-bold text-gray-900">Hubungi Saya</h2>
              </div>

              <div className="flex justify-center mt-8">
                <a
                  href="https://github.com/Howard014"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 hover:text-blue-600 transition-colors text-xl font-semibold"
                >
                  <i className="bi bi-github mr-2"></i> GitHub Saya
                </a>
              </div>

              <div className="flex justify-end mt-6">
                <div
                  className={`w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-300 ${
                    activeCard === 'contact' ? 'bg-blue-600 scale-110' : ''
                  }`}
                >
                  <span
                    className={`text-2xl transition-colors ${
                      activeCard === 'contact' ? 'text-white' : 'text-gray-600'
                    }`}
                  >
                    +
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
