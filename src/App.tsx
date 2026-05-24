import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation/Navigation';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import GuitarHistory from './pages/GuitarHistory';
import BiblicalFoundation from './pages/BiblicalFoundation';
import ToolsHub from './pages/ToolsHub';
import { useThemeStore } from './stores/themeStore';

export default function App() {
  const { isDarkMode } = useThemeStore();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? 'bg-dark-wood text-cream' : 'bg-cream text-dark-wood'
      }`}>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<GuitarHistory />} />
          <Route path="/biblical" element={<BiblicalFoundation />} />
          <Route path="/tools" element={<ToolsHub />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
