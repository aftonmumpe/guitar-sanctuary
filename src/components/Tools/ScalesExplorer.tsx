import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';

const scales = [
  { name: 'Major', intervals: [0, 2, 4, 5, 7, 9, 11, 12] },
  { name: 'Minor Natural', intervals: [0, 2, 3, 5, 7, 8, 10, 12] },
  { name: 'Pentatonic Major', intervals: [0, 2, 4, 7, 9, 12] },
  { name: 'Pentatonic Minor', intervals: [0, 3, 5, 7, 10, 12] },
  { name: 'Blues', intervals: [0, 3, 5, 6, 7, 10, 12] },
  { name: 'Dorian', intervals: [0, 2, 3, 5, 7, 9, 10, 12] },
];

const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export default function ScalesExplorer() {
  const { isDarkMode } = useThemeStore();
  const [selectedScale, setSelectedScale] = useState('Major');
  const [selectedRoot, setSelectedRoot] = useState('C');

  const currentScale = scales.find(s => s.name === selectedScale);

  return (
    <div className={`p-8 rounded-2xl glass ${
      isDarkMode ? 'bg-golden/5' : 'bg-light-brown/10'
    }`}>
      <div className="space-y-8">
        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Scale Selector */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-cream' : 'text-dark-wood'}`}>
              Select Scale
            </h3>
            <div className="space-y-2">
              {scales.map((scale) => (
                <button
                  key={scale.name}
                  onClick={() => setSelectedScale(scale.name)}
                  className={`w-full p-3 rounded-lg text-left transition-all ${
                    selectedScale === scale.name
                      ? isDarkMode
                        ? 'bg-golden/20 border-2 border-golden'
                        : 'bg-light-brown/30 border-2 border-light-brown'
                      : isDarkMode
                      ? 'bg-dark-wood/50 hover:bg-dark-wood/70'
                      : 'bg-warm-beige/30 hover:bg-warm-beige/50'
                  }`}
                >
                  {scale.name}
                </button>
              ))}
            </div>
          </div>

          {/* Root Note Selector */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-cream' : 'text-dark-wood'}`}>
              Root Note
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {notes.map((note) => (
                <button
                  key={note}
                  onClick={() => setSelectedRoot(note)}
                  className={`p-3 rounded-lg font-semibold transition-all ${
                    selectedRoot === note
                      ? isDarkMode
                        ? 'bg-golden text-dark-wood'
                        : 'bg-light-brown text-cream'
                      : isDarkMode
                      ? 'bg-dark-wood/50 text-cream hover:bg-dark-wood/70'
                      : 'bg-warm-beige/30 text-dark-wood hover:bg-warm-beige/50'
                  }`}
                >
                  {note}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scale Display */}
        {currentScale && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-xl ${isDarkMode ? 'bg-dark-wood/50' : 'bg-warm-beige/30'}`}
          >
            <h3 className={`text-xl font-serif font-bold mb-4 ${isDarkMode ? 'text-cream' : 'text-dark-wood'}`}>
              {selectedRoot} {selectedScale} Scale
            </h3>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {currentScale.intervals.map((interval, i) => {
                const noteIndex = (notes.indexOf(selectedRoot) + interval) % 12;
                const note = notes[noteIndex];
                const isRoot = interval === 0;

                return (
                  <motion.div
                    key={i}
                    className={`p-4 rounded-lg text-center font-semibold transition-all ${
                      isRoot
                        ? isDarkMode
                          ? 'bg-golden text-dark-wood'
                          : 'bg-light-brown text-cream'
                        : isDarkMode
                        ? 'bg-golden/20 text-golden'
                        : 'bg-light-brown/30 text-light-brown'
                    }`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {note}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Fretboard Visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`p-6 rounded-xl ${isDarkMode ? 'bg-dark-wood/50' : 'bg-warm-beige/30'}`}
        >
          <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-cream' : 'text-dark-wood'}`}>
            Fretboard Pattern
          </h3>
          <div className="space-y-2">
            {[...Array(6)].map((_, stringIdx) => (
              <div key={stringIdx} className="flex gap-1">
                {[...Array(15)].map((_, fretIdx) => {
                  const rootNote = ['E', 'A', 'D', 'G', 'B', 'E'][stringIdx];
                  const noteOnFret = notes[(notes.indexOf(rootNote) + fretIdx) % 12];
                  const isScaleTone = currentScale?.intervals.includes(
                    (notes.indexOf(noteOnFret) - notes.indexOf(selectedRoot) + 12) % 12
                  );

                  return (
                    <div
                      key={fretIdx}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        isScaleTone
                          ? isDarkMode
                            ? 'bg-golden text-dark-wood'
                            : 'bg-light-brown text-cream'
                          : isDarkMode
                          ? 'bg-dark-wood/70 text-cream/30'
                          : 'bg-light-brown/10 text-dark-wood/30'
                      }`}
                    >
                      {isScaleTone ? noteOnFret : '-'}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
