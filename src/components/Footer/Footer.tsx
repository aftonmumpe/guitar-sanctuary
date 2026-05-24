import React from 'react';
import { useThemeStore } from '@/stores/themeStore';

export default function Footer() {
  const { isDarkMode } = useThemeStore();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${
      isDarkMode ? 'bg-dark-wood border-t border-golden/10' : 'bg-light-brown/20 border-t border-light-brown/20'
    } py-12 mt-20`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className={`text-lg font-serif font-bold mb-4 ${
              isDarkMode ? 'text-golden' : 'text-light-brown'
            }`}>
              Guitar Sanctuary
            </h3>
            <p className={`text-sm ${
              isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'
            }`}>
              Premium guitar education and interactive tools for musicians of all levels.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={`text-sm font-semibold mb-4 ${
              isDarkMode ? 'text-cream' : 'text-dark-wood'
            }`}>
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'History', 'Biblical', 'Tools'].map((link) => (
                <li key={link}>
                  <a href={link === 'Home' ? '/' : `/${link.toLowerCase()}`} 
                     className={`transition-colors ${
                       isDarkMode ? 'text-cream/60 hover:text-golden' : 'text-dark-wood/60 hover:text-light-brown'
                     }`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className={`text-sm font-semibold mb-4 ${
              isDarkMode ? 'text-cream' : 'text-dark-wood'
            }`}>
              Resources
            </h4>
            <ul className="space-y-2 text-sm">
              {['Tools', 'Chords', 'Scales', 'Tuner'].map((link) => (
                <li key={link}>
                  <a href="#" className={`transition-colors ${
                    isDarkMode ? 'text-cream/60 hover:text-golden' : 'text-dark-wood/60 hover:text-light-brown'
                  }`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className={`text-sm font-semibold mb-4 ${
              isDarkMode ? 'text-cream' : 'text-dark-wood'
            }`}>
              Connect
            </h4>
            <div className="flex space-x-4">
              {['📧', '🐦', '📱', '🎵'].map((icon) => (
                <a key={icon} href="#" 
                   className={`text-2xl transition-transform hover:scale-125`}>
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`h-px ${
          isDarkMode ? 'bg-golden/10' : 'bg-light-brown/20'
        } mb-8`} />

        {/* Bottom */}
        <div className={`flex flex-col md:flex-row justify-between items-center text-sm ${
          isDarkMode ? 'text-cream/40' : 'text-dark-wood/40'
        }`}>
          <p>&copy; {currentYear} Guitar Sanctuary. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-golden transition-colors">Privacy</a>
            <a href="#" className="hover:text-golden transition-colors">Terms</a>
            <a href="#" className="hover:text-golden transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
