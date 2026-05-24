import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';

export default function Metronome() {
  const { isDarkMode } = useThemeStore();
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const timeSignatures = ['4/4', '3/4', '6/8', '2/4'];

  useEffect(() => {
    return () => {
      if (isPlaying && audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [isPlaying]);

  const playClick = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }

    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.value = 800;
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.1);
  };

  return (
    <div className={`p-8 rounded-2xl glass ${
      isDarkMode ? 'bg-golden/5' : 'bg-light-brown/10'
    }`}>
      <div className="max-w-md mx-auto space-y-8">
        {/* BPM Display */}
        <div className="text-center">
          <motion.div
            className={`text-7xl font-bold font-serif ${isDarkMode ? 'text-golden' : 'text-light-brown'}`}
            animate={{ scale: isPlaying ? 1.1 : 1 }}
            transition={{ duration: 0.5 }}
          >
            {bpm}
          </motion.div>
          <p className={`mt-2 text-lg ${isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}`}>
            BPM
          </p>
        </div>

        {/* BPM Slider */}
        <div>
          <input
            type="range"
            min="40"
            max="240"
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="w-full h-2 bg-golden/20 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between mt-2 text-sm">
            <span className={isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}>40</span>
            <span className={isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}>240</span>
          </div>
        </div>

        {/* Time Signature */}
        <div>
          <p className={`text-sm font-semibold mb-3 ${isDarkMode ? 'text-cream' : 'text-dark-wood'}`}>
            Time Signature
          </p>
          <div className="grid grid-cols-4 gap-2">
            {timeSignatures.map((sig) => (
              <button
                key={sig}
                className={`py-2 rounded-lg font-semibold transition-all ${
                  sig === '4/4'
                    ? isDarkMode
                      ? 'bg-golden text-dark-wood'
                      : 'bg-light-brown text-cream'
                    : isDarkMode
                    ? 'bg-dark-wood/50 text-cream hover:bg-dark-wood/70'
                    : 'bg-warm-beige/30 text-dark-wood hover:bg-warm-beige/50'
                }`}
              >
                {sig}
              </button>
            ))}
          </div>
        </div>

        {/* Play Button */}
        <motion.button
          onClick={() => {
            setIsPlaying(!isPlaying);
            if (!isPlaying) playClick();
          }}
          className={`w-full py-6 rounded-xl font-semibold text-lg transition-all ${
            isPlaying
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
          {isPlaying ? '⏸️ Stop' : '▶️ Start'}
        </motion.button>

        {/* Visual Beat */}
        {isPlaying && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 60 / bpm / 1000, repeat: Infinity }}
            className={`h-20 rounded-full mx-auto ${isDarkMode ? 'bg-golden/20' : 'bg-light-brown/20'}`}
          />
        )}
      </div>
    </div>
  );
}
