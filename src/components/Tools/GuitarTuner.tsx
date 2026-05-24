import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';

const tunings = [
  { name: 'Standard', strings: ['E', 'A', 'D', 'G', 'B', 'E'] },
  { name: 'Drop D', strings: ['D', 'A', 'D', 'G', 'B', 'E'] },
  { name: 'Open G', strings: ['D', 'G', 'D', 'G', 'B', 'D'] },
  { name: 'DADGAD', strings: ['D', 'A', 'D', 'G', 'A', 'D'] },
];

export default function GuitarTuner() {
  const { isDarkMode } = useThemeStore();
  const [selectedTuning, setSelectedTuning] = useState('Standard');
  const [isListening, setIsListening] = useState(false);

  return (
    <div className={`p-8 rounded-2xl glass ${
      isDarkMode ? 'bg-golden/5' : 'bg-light-brown/10'
    }`}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left - Tuning Selector */}
        <div>
          <h2 className={`text-2xl font-serif font-bold mb-6 ${
            isDarkMode ? 'text-cream' : 'text-dark-wood'
          }`}>
            Select Tuning
          </h2>
          <div className="space-y-3">
            {tunings.map((tuning) => (
              <motion.button
                key={tuning.name}
                onClick={() => setSelectedTuning(tuning.name)}
                className={`w-full p-4 rounded-lg text-left transition-all ${
                  selectedTuning === tuning.name
                    ? isDarkMode
                      ? 'bg-golden/20 border-2 border-golden'
                      : 'bg-light-brown/30 border-2 border-light-brown'
                    : isDarkMode
                    ? 'bg-dark-wood/50 hover:bg-dark-wood/70'
                    : 'bg-warm-beige/30 hover:bg-warm-beige/50'
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <p className={`font-semibold ${isDarkMode ? 'text-cream' : 'text-dark-wood'}`}>
                  {tuning.name}
                </p>
                <p className={`text-sm ${isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}`}>
                  {tuning.strings.join(' - ')}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right - Tuning Display */}
        <div className="lg:col-span-2">
          <h2 className={`text-2xl font-serif font-bold mb-6 ${
            isDarkMode ? 'text-cream' : 'text-dark-wood'
          }`}>
            Microphone Input
          </h2>

          <div className="space-y-6">
            {/* Recording Button */}
            <motion.button
              onClick={() => setIsListening(!isListening)}
              className={`w-full py-6 rounded-xl font-semibold text-lg transition-all ${
                isListening
                  ? isDarkMode
                    ? 'bg-red-500/70 hover:bg-red-600 text-cream'
                    : 'bg-red-500 hover:bg-red-600 text-cream'
                  : isDarkMode
                  ? 'bg-golden text-dark-wood hover:bg-golden/90'
                  : 'bg-light-brown text-cream hover:bg-light-brown/90'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isListening ? '🔴 Stop Listening' : '🎤 Start Listening'}
            </motion.button>

            {/* Tuning Meter */}
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-lg ${isDarkMode ? 'bg-dark-wood/50' : 'bg-warm-beige/30'}`}
              >
                <div className="text-center mb-4">
                  <p className={`text-4xl font-bold ${isDarkMode ? 'text-golden' : 'text-light-brown'}`}>
                    A#
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}`}>
                    Detected: 57.7 Hz
                  </p>
                </div>

                {/* Tuning Accuracy Meter */}
                <div className={`h-8 rounded-full ${isDarkMode ? 'bg-dark-wood' : 'bg-light-brown'} overflow-hidden`}>
                  <motion.div
                    className={`h-full ${isDarkMode ? 'bg-golden' : 'bg-green-500'}`}
                    initial={{ width: '35%' }}
                    animate={{ width: '65%' }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <p className={`text-center mt-2 text-sm ${isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}`}>
                  Tune slightly sharp
                </p>
              </motion.div>
            )}

            {/* String Reference */}
            <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-dark-wood/50' : 'bg-warm-beige/30'}`}>
              <p className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-cream' : 'text-dark-wood'}`}>
                String Reference Notes
              </p>
              <div className="grid grid-cols-3 gap-2">
                {tunings.find(t => t.name === selectedTuning)?.strings.map((note, i) => (
                  <motion.div
                    key={i}
                    className={`p-3 rounded text-center text-sm font-semibold ${
                      isDarkMode ? 'bg-golden/10 text-golden' : 'bg-light-brown/20 text-light-brown'
                    }`}
                    whileHover={{ scale: 1.05 }}
                  >
                    String {i + 1}: <br /> {note}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
