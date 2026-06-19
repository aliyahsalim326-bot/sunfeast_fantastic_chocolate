import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import Reveal from './Reveal'

const TILES = [
  { color: '#5c3a24', h: 240, handle: '@chocolate.diaries' },
  { color: '#9c3329', h: 300, handle: '@dessert.with.dee' },
  { color: '#c68e17', h: 200, handle: '@sweettoothsara' },
  { color: '#3a241a', h: 280, handle: '@thecocoatrail' },
  { color: '#7a4a28', h: 220, handle: '@fantastik_fan' },
  { color: '#4b2e1f', h: 260, handle: '@baking.with.rhea' },
  { color: '#8a5a32', h: 240, handle: '@cravingschocolate' },
  { color: '#6e221b', h: 300, handle: '@indulge.daily' },
]

export default function InstagramGallery() {
  return (
    <section style={{ background: 'var(--cream)', padding: '110px 0' }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              #FantastikMoments
            </p>
            <h2 className="section-heading">From Our Community</h2>
          </div>
        </Reveal>

        <div
          style={{
            columnCount: 4,
            columnGap: 16,
          }}
          className="masonry"
        >
          {TILES.map((t, i) => (
            <Reveal key={i} delay={Math.min(i * 0.04, 0.24)}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                style={{
                  position: 'relative',
                  breakInside: 'avoid',
                  marginBottom: 16,
                  borderRadius: 16,
                  overflow: 'hidden',
                  height: t.h,
                  background: `linear-gradient(160deg, ${t.color}, #2a140c)`,
                  cursor: 'pointer',
                }}
                className="ig-tile"
              >
                <div
                  className="ig-overlay"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(42,20,12,0.0)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 14,
                    transition: 'background 0.3s ease',
                  }}
                >
                  <span
                    className="ig-handle"
                    style={{
                      color: 'var(--cream)',
                      fontSize: 12.5,
                      fontWeight: 600,
                      opacity: 0,
                      transform: 'translateY(6px)',
                      transition: 'opacity 0.3s ease, transform 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <Instagram size={13} /> {t.handle}
                  </span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .ig-tile:hover .ig-overlay { background: rgba(42,20,12,0.45) !important; }
        .ig-tile:hover .ig-handle { opacity: 1 !important; transform: translateY(0) !important; }
        @media (max-width: 980px) { .masonry { column-count: 3 !important; } }
        @media (max-width: 680px) { .masonry { column-count: 2 !important; } }
      `}</style>
    </section>
  )
}
