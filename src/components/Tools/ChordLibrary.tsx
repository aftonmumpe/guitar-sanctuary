import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';

const chords = [
  { name: 'A Major', positions: [0, 0, 2, 2, 2, 0], difficulty: 'Beginner' },
  { name: 'E Major', positions: [0, 2, 2, 1, 0, 0], difficulty: 'Beginner' },
  { name: 'D Major', positions: [2, 3, 2, 0, 0, 0], difficulty: 'Beginner' },
  { name: 'G Major', positions: [3, 2, 0, 0, 0, 3], difficulty: 'Beginner' },
  { name: 'C Major', positions: [0, 3, 2, 0, 1, 0], difficulty: 'Intermediate' },
  { name: 'F Major', positions: [1, 3, 3, 2, 1, 1], difficulty: 'Intermediate' },
];

export default function ChordLibrary() {
  const { isDarkMode } = useThemeStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredChords = chords.filter(chord =>
    chord.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`p-8 rounded-2xl glass ${
      isDarkMode ? 'bg-golden/5' : 'bg-light-brown/10'
    }`}>
      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search chords..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`w-full px-6 py-3 rounded-lg border-2 ${
            isDarkMode
              ? 'border-golden/20 bg-dark-wood/50 text-cream placeholder-cream/50'
              : 'border-light-brown/20 bg-warm-beige/30 text-dark-wood placeholder-dark-wood/50'
          } focus:outline-none focus:border-golden transition-colors`}
        />
      </div>

      {/* Chords Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredChords.map((chord, i) => (
          <motion.div
            key={chord.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`p-6 rounded-xl border-2 transition-all ${
              isDarkMode
                ? 'border-golden/20 bg-dark-wood/30 hover:border-golden/50 hover:bg-dark-wood/50'
                : 'border-light-brown/20 bg-warm-beige/20 hover:border-light-brown/50 hover:bg-warm-beige/40'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className={`text-xl font-serif font-bold ${
                  isDarkMode ? 'text-cream' : 'text-dark-wood'
                }`}>
                  {chord.name}
                </h3>
                <span className={`text-xs px-2 py-1 rounded mt-2 inline-block ${
                  isDarkMode ? 'bg-golden/20 text-golden' : 'bg-light-brown/30 text-light-brown'
                }`}>
                  {chord.difficulty}
                </span>
              </div>
              <button
                onClick={() => setFavorites(
                  favorites.includes(chord.name)
                    ? favorites.filter(f => f !== chord.name)
                    : [...favorites, chord.name]
                )}
                className="text-2xl transition-transform hover:scale-125"
              >
                {favorites.includes(chord.name) ? '❤️' : '🤍'}
              </button>
            </div>

            {/* Fretboard */}
            <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-dark-wood/70' : 'bg-light-brown/20'} mb-4`}>
              <div className="flex justify-between items-center mb-2">
                {chord.positions.map((pos, i) => (
                  <div key={i} className="text-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                      pos === 0
                        ? isDarkMode ? 'bg-dark-wood text-cream border-2 border-golden/30' : 'bg-light-brown/30 text-dark-wood'
                        : isDarkMode ? 'bg-golden text-dark-wood' : 'bg-light-brown text-cream'
                    }`}>
                      {pos}
                    </div>
                    <p className={`text-xs mt-1 ${isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}`}>
                      {['E', 'A', 'D', 'G', 'B', 'E'][i]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button className={`w-full py-2 rounded-lg font-semibold transition-all ${
              isDarkMode
                ? 'bg-golden/20 text-golden hover:bg-golden/40'
                : 'bg-light-brown/30 text-light-brown hover:bg-light-brown/50'
            }`}>
              ▶️ Play
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
