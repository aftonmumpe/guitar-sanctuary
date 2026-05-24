import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';
import GuitarModel from '@/components/Guitar3D/GuitarModel';

export default function Home() {
  const { isDarkMode, animationIntensity } = useThemeStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: animationIntensity === 'high' ? 0.1 : 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <main className="pt-20 overflow-hidden">
      {/* Hero Section */}
      <section className={`min-h-screen flex items-center justify-center relative overflow-hidden ${
        isDarkMode ? 'bg-gradient-to-b from-dark-wood to-dark-wood/90' : 'bg-gradient-to-b from-cream via-warm-beige to-cream'
      }`}>
        {/* Floating Leaves Background */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl opacity-20"
            animate={{
              x: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              y: [Math.random() * 100 - 50, Math.random() * 100 - 50],
              rotate: 360,
            }}
            transition={{
              duration: 20 + i * 5,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            🍂
          </motion.div>
        ))}

        {/* Sun Glow Effect */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-golden/10 rounded-full blur-3xl animate-breathe" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              <motion.h1
                className={`text-5xl md:text-7xl font-serif font-bold leading-tight ${
                  isDarkMode ? 'text-cream' : 'text-dark-wood'
                }`}
                variants={itemVariants}
              >
                Welcome to Guitar <span className="text-golden">Sanctuary</span>
              </motion.h1>

              <motion.p
                className={`text-lg md:text-xl font-light leading-relaxed ${
                  isDarkMode ? 'text-cream/80' : 'text-dark-wood/70'
                }`}
                variants={itemVariants}
              >
                Discover the art of guitar through immersive learning, beautiful tools, and spiritual inspiration. 
                Whether you're a beginner, worship musician, or seasoned professional—this is your sanctuary.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.a
                  href="/tools"
                  className={`px-8 py-4 rounded-lg font-semibold text-center transition-all ${
                    isDarkMode
                      ? 'bg-golden text-dark-wood hover:bg-golden/90 shadow-lg'
                      : 'bg-light-brown text-cream hover:bg-light-brown/90 shadow-lg'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Tools
                </motion.a>

                <motion.a
                  href="/history"
                  className={`px-8 py-4 rounded-lg font-semibold border-2 text-center transition-all ${
                    isDarkMode
                      ? 'border-golden text-golden hover:bg-golden/10'
                      : 'border-light-brown text-light-brown hover:bg-light-brown/10'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn History
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right - 3D Guitar */}
            <motion.div
              variants={itemVariants}
              className="h-96 md:h-full min-h-96 glass rounded-2xl overflow-hidden"
            >
              <GuitarModel />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Features */}
      <section className={`py-20 ${
        isDarkMode ? 'bg-dark-wood/50' : 'bg-warm-beige/30'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className={`text-4xl font-serif font-bold text-center mb-16 ${
              isDarkMode ? 'text-cream' : 'text-dark-wood'
            }`}
            viewport={{ once: true }}
          >
            What You'll Find Here
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎸',
                title: 'Interactive Tools',
                description: 'Guitar tuner, scales, chords, and more at your fingertips.',
              },
              {
                icon: '📚',
                title: 'Music Education',
                description: 'Learn guitar history, theory, and worship music foundations.',
              },
              {
                icon: '🎵',
                title: 'Spiritual Inspiration',
                description: 'Explore biblical foundations and the role of music in worship.',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className={`p-8 rounded-2xl glass ${
                  isDarkMode ? 'hover:bg-golden/10' : 'hover:bg-light-brown/20'
                }`}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className={`text-xl font-serif font-bold mb-3 ${
                  isDarkMode ? 'text-cream' : 'text-dark-wood'
                }`}>
                  {feature.title}
                </h3>
                <p className={isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 ${
        isDarkMode ? 'bg-dark-wood' : 'bg-light-brown/30'
      }`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className={`text-4xl md:text-5xl font-serif font-bold ${
              isDarkMode ? 'text-cream' : 'text-dark-wood'
            }`}>
              Ready to Begin Your Musical Journey?
            </h2>
            <p className={`text-lg ${
              isDarkMode ? 'text-cream/70' : 'text-dark-wood/70'
            }`}>
              Start learning, creating, and growing as a musician today.
            </p>
            <motion.a
              href="/tools"
              className={`inline-block px-12 py-4 rounded-lg font-semibold text-center transition-all ${
                isDarkMode
                  ? 'bg-golden text-dark-wood hover:bg-golden/90'
                  : 'bg-light-brown text-cream hover:bg-light-brown/90'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Tools Now
            </motion.a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
