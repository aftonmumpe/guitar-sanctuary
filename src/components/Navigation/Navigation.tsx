import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';
import MobileMenu from './MobileMenu';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useThemeStore();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'History', path: '/history' },
    { name: 'Biblical', path: '/biblical' },
    { name: 'Tools', path: '/tools' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 ${
        isDarkMode ? 'bg-dark-wood/80' : 'bg-cream/80'
      } backdrop-blur-md border-b ${
        isDarkMode ? 'border-golden/10' : 'border-light-brown/10'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="text-2xl font-serif font-bold text-golden">🎸</div>
              <span className={`text-xl font-serif font-bold hidden sm:inline ${
                isDarkMode ? 'text-cream' : 'text-dark-wood'
              }`}>
                Guitar Sanctuary
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm font-medium transition-colors ${
                    isDarkMode ? 'text-cream hover:text-golden' : 'text-dark-wood hover:text-light-brown'
                  }`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-golden transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* Right Side Controls */}
            <div className="flex items-center space-x-4">
              {/* Dark Mode Toggle */}
              <motion.button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full ${
                  isDarkMode ? 'bg-golden/20 text-golden' : 'bg-light-brown/20 text-light-brown'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? '☀️' : '🌙'}
              </motion.button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2"
                aria-label="Toggle menu"
              >
                <span className={`block h-6 w-6 relative ${
                  isDarkMode ? 'text-cream' : 'text-dark-wood'
                }`}>
                  <span className={`absolute h-0.5 w-full ${
                    isDarkMode ? 'bg-cream' : 'bg-dark-wood'
                  } transition-all ${
                    mobileMenuOpen ? 'rotate-45 top-2.5' : 'top-1.5'
                  }`} />
                  <span className={`absolute h-0.5 w-full ${
                    isDarkMode ? 'bg-cream' : 'bg-dark-wood'
                  } top-3 transition-all ${
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`} />
                  <span className={`absolute h-0.5 w-full ${
                    isDarkMode ? 'bg-cream' : 'bg-dark-wood'
                  } transition-all ${
                    mobileMenuOpen ? '-rotate-45 top-2.5' : 'top-4.5'
                  }`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
