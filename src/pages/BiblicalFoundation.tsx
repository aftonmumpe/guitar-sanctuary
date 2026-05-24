import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/stores/themeStore';

const scriptures = [
  {
    reference: 'Psalm 150',
    text: 'Praise the LORD. Praise God in his sanctuary... Praise him with the harp and lyre.',
    theme: 'Praise & Worship',
    color: 'from-golden to-warm-beige',
  },
  {
    reference: 'Psalm 33:2-3',
    text: 'Praise the LORD with the harp; make music to him on the ten-stringed lyre. Sing to him a new song...',
    theme: 'Musical Worship',
    color: 'from-earthy-green to-light-brown',
  },
  {
    reference: '1 Samuel 16:23',
    text: 'Whenever the spirit from God came on Saul, David would take up his lyre and play... and Saul would feel better.',
    theme: 'Healing Through Music',
    color: 'from-warm-beige to-golden',
  },
  {
    reference: 'Colossians 3:16',
    text: 'Let the message of Christ dwell among you richly as you teach and admonish one another with all wisdom through psalms, hymns, and songs from the Spirit.',
    theme: 'Teaching & Community',
    color: 'from-light-brown to-earthy-green',
  },
];

export default function BiblicalFoundation() {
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
            Biblical Foundation for <span className="text-golden">Music</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto ${
            isDarkMode ? 'text-cream/70' : 'text-dark-wood/70'
          }`}>
            Discover the spiritual roots of music through Scripture and understand music's eternal role in worship, 
            healing, and community.
          </p>
        </motion.div>

        {/* Scripture Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {scriptures.map((scripture, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl glass border-l-4 ${
                isDarkMode
                  ? 'border-l-golden bg-gradient-to-br from-golden/10 to-transparent hover:from-golden/20'
                  : 'border-l-light-brown bg-gradient-to-br from-light-brown/10 to-transparent hover:from-light-brown/20'
              } transition-all group`}
            >
              <motion.div
                className="flex items-start justify-between mb-4"
                whileHover={{ x: 5 }}
              >
                <div>
                  <span className={`text-sm font-semibold ${
                    isDarkMode ? 'text-golden' : 'text-light-brown'
                  }`}>
                    {scripture.reference}
                  </span>
                  <span className={`ml-3 text-xs px-3 py-1 rounded-full ${
                    isDarkMode ? 'bg-golden/10 text-golden' : 'bg-light-brown/20 text-light-brown'
                  }`}>
                    {scripture.theme}
                  </span>
                </div>
              </motion.div>
              <p className={`text-lg leading-relaxed italic ${
                isDarkMode ? 'text-cream/80' : 'text-dark-wood/80'
              }`}>
                "{scripture.text}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* Themes Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div className={`p-8 rounded-2xl glass ${
            isDarkMode ? 'bg-golden/5' : 'bg-light-brown/10'
          }`}>
            <h2 className={`text-3xl font-serif font-bold mb-6 ${
              isDarkMode ? 'text-cream' : 'text-dark-wood'
            }`}>
              Key Biblical Themes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: '🎵 Worship & Praise',
                  description: 'Music as a primary expression of worship and adoration toward God.',
                },
                {
                  title: '💔 Healing & Restoration',
                  description: 'Music\'s therapeutic power to comfort, heal, and restore the soul.',
                },
                {
                  title: '🤝 Community & Fellowship',
                  description: 'Singing together builds connection, strengthens bonds, and unifies believers.',
                },
                {
                  title: '📖 Teaching & Truth',
                  description: 'Music carries doctrine, theology, and spiritual truth in memorable ways.',
                },
              ].map((theme, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className={`text-xl font-serif font-bold mb-2 ${
                    isDarkMode ? 'text-cream' : 'text-dark-wood'
                  }`}>
                    {theme.title}
                  </h3>
                  <p className={isDarkMode ? 'text-cream/60' : 'text-dark-wood/60'}>
                    {theme.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Closing Reflection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`p-8 rounded-2xl border-2 ${
              isDarkMode
                ? 'border-golden/30 bg-gradient-to-r from-golden/5 to-transparent'
                : 'border-light-brown/30 bg-gradient-to-r from-light-brown/10 to-transparent'
            }`}
          >
            <h3 className={`text-2xl font-serif font-bold mb-4 ${
              isDarkMode ? 'text-cream' : 'text-dark-wood'
            }`}>
              A Sanctuary for Worship
            </h3>
            <p className={`text-lg leading-relaxed ${
              isDarkMode ? 'text-cream/70' : 'text-dark-wood/70'
            }`}>
              Guitar Sanctuary exists to honor this sacred tradition. Whether you're leading worship in a church, 
              studying music theory, or simply exploring your creativity, know that your musical journey is part of 
              a long, beautiful legacy of faith, expression, and connection. As you play, teach, and learn, you're 
              participating in something far greater than yourself—the timeless, transformative power of music in worship.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
