import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';
import GuitarTuner from '@/components/Tools/GuitarTuner';
import ChordLibrary from '@/components/Tools/ChordLibrary';
import Metronome from '@/components/Tools/Metronome';
import ScalesExplorer from '@/components/Tools/ScalesExplorer';

type ToolTab = 'tuner' | 'chords' | 'metronome' | 'scales';

const tools = [
  { id: 'tuner', name: '🎸 Guitar Tuner', icon: '📡' },
  { id: 'chords', name: '🎵 Chord Library', icon: '🎼' },
  { id: 'metronome', name: '⏱️ Metronome', icon: '🥁' },
  { id: 'scales', name: '📊 Scales Explorer', icon: '🎶' },
];

export default function ToolsHub() {
  const { isDarkMode } = useThemeStore();
  const [activeTab, setActiveTab] = useState<ToolTab>('tuner');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={`pt-32 pb-20 ${isDarkMode ? 'bg-dark-wood' : 'bg-cream'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className={`text-5xl md:text-6xl font-serif font-bold mb-6 ${
            isDarkMode ? 'text-cream' : 'text-dark-wood'
          }`}>
            Interactive Guitar <span className="text-golden">Tools</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${
            isDarkMode ? 'text-cream/70' : 'text-dark-wood/70'
          }`}>
            Professional-grade utilities designed to enhance your playing, learning, and practice.
          </p>
        </motion.div>

        {/* Tool Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tools.map((tool) => (
            <motion.button
              key={tool.id}
              onClick={() => setActiveTab(tool.id as ToolTab)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tool.id
                  ? isDarkMode
                    ? 'bg-golden text-dark-wood'
                    : 'bg-light-brown text-cream'
                  : isDarkMode
                  ? 'glass text-cream hover:bg-golden/20'
                  : 'glass text-dark-wood hover:bg-light-brown/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mr-2">{tool.icon}</span>
              {tool.name}
            </motion.button>
          ))}
        </div>

        {/* Tool Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'tuner' && <GuitarTuner />}
          {activeTab === 'chords' && <ChordLibrary />}
          {activeTab === 'metronome' && <Metronome />}
          {activeTab === 'scales' && <ScalesExplorer />}
        </motion.div>
      </div>
    </main>
  );
}
