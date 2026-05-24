import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';

const timelineEvents = [
  {
    year: '1500s',
    title: 'The Vihuela Era',
    description: 'Spanish vihuela emerges as predecessor to the modern guitar, featuring 6 courses of strings.',
    icon: '🌍',
  },
  {
    year: '1600s',
    title: 'Classical Guitar Birth',
    description: 'The modern classical guitar takes shape in Spain with standardized 6-string design.',
    icon: '🎸',
  },
  {
    year: '1900s',
    title: 'Acoustic Refinement',
    description: 'Innovations in construction create the beloved acoustic guitars we know today.',
    icon: '📢',
  },
  {
    year: '1931',
    title: 'Electric Revolution',
    description: 'Fender Broadcaster and Gibson ES-150 revolutionize guitar music forever.',
    icon: '⚡',
  },
  {
    year: '1950s',
    title: 'Rock & Roll Boom',
    description: 'Electric guitars become the backbone of rock, blues, and popular music genres.',
    icon: '🎸',
  },
  {
    year: '1960s+',
    title: 'Modern Era',
    description: 'Bass guitars, synthesizers, and digital innovations expand musical possibilities.',
    icon: '🌟',
  },
];

export default function GuitarHistory() {
  const { isDarkMode } = useThemeStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={`pt-32 pb-20 ${isDarkMode ? 'bg-dark-wood' : 'bg-cream'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className={`text-5xl md:text-6xl font-serif font-bold mb-6 ${
            isDarkMode ? 'text-cream' : 'text-dark-wood'
          }`}>
            The Evolution of the <span className="text-golden">Guitar</span>
          </h1>
          <p className={`text-lg ${
            isDarkMode ? 'text-cream/70' : 'text-dark-wood/70'
          }`}>
            From ancient stringed instruments to modern masterpieces—discover how the guitar shaped music history.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className={`absolute left-0 md:left-1/2 top-0 bottom-0 w-1 ${
            isDarkMode ? 'bg-golden/20' : 'bg-light-brown/30'
          } transform md:-translate-x-1/2`} />

          {/* Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className={`flex ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-center gap-8 md:gap-12`}
              >
                {/* Content */}
                <div className="w-full md:w-1/2">
                  <div className={`p-6 rounded-xl glass border-l-4 ${
                    isDarkMode
                      ? 'border-l-golden bg-gradient-to-br from-golden/10 to-transparent hover:from-golden/20'
                      : 'border-l-light-brown bg-gradient-to-br from-light-brown/10 to-transparent hover:from-light-brown/20'
                  } transition-all group`}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className={`text-sm font-semibold ${
                          isDarkMode ? 'text-golden' : 'text-light-brown'
                        }`}>
                          {event.year}
                        </span>
                        <span className={`ml-3 text-xs px-3 py-1 rounded-full ${
                          isDarkMode ? 'bg-golden/10 text-golden' : 'bg-light-brown/20 text-light-brown'
                        }`}>
                          {event.title}
                        </span>
                      </div>
                    </div>
                    <h3 className={`text-2xl font-serif font-bold mb-2 ${
                      isDarkMode ? 'text-cream' : 'text-dark-wood'
                    }`}>
                      {event.title}
                    </h3>
                    <p className={isDarkMode ? 'text-cream/70' : 'text-dark-wood/70'}>
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <motion.div
                  className={`w-4 h-4 rounded-full border-4 ${
                    isDarkMode ? 'border-golden bg-dark-wood' : 'border-light-brown bg-cream'
                  } hidden md:block flex-shrink-0`}
                  whileInView={{ scale: 1.5 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mt-20 p-8 rounded-2xl glass ${
            isDarkMode ? 'bg-golden/5' : 'bg-light-brown/10'
          }`}
        >
          <h2 className={`text-2xl font-serif font-bold mb-4 ${
            isDarkMode ? 'text-cream' : 'text-dark-wood'
          }`}>
            The Guitar in Worship
          </h2>
          <p className={`text-lg leading-relaxed ${
            isDarkMode ? 'text-cream/70' : 'text-dark-wood/70'
          }`}>
            Throughout history, the guitar has held a special place in spiritual and worship music. 
            From traditional hymns to contemporary Christian music, the guitar's warm, expressive tones 
            make it a perfect instrument for conveying emotion, faith, and connection. Today, worship teams 
            around the world use the guitar as a primary instrument for leading congregational singing and 
            creating intimate moments of spiritual connection.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
