import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FLOATERS = [
  { top: '18%', left: '8%', size: 46, delay: 0, dur: 7 },
  { top: '68%', left: '5%', size: 30, delay: 1.2, dur: 6 },
  { top: '14%', left: '88%', size: 38, delay: 0.6, dur: 8 },
  { top: '78%', left: '90%', size: 52, delay: 1.8, dur: 7.5 },
  { top: '40%', left: '93%', size: 22, delay: 0.3, dur: 5.5 },
  { top: '85%', left: '20%', size: 26, delay: 2.2, dur: 6.5 },
]

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background:
          'radial-gradient(ellipse 80% 60% at 50% 0%, #3a241a 0%, var(--cocoa-dark) 45%, var(--cocoa-deep) 100%)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Floating chocolate pieces */}
      {FLOATERS.map((f, i) => (
        <motion.div
          key={i}
          aria-hidden
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [0, -22, 0], opacity: 0.5 }}
          transition={{
            y: { duration: f.dur, repeat: Infinity, ease: 'easeInOut', delay: f.delay },
            opacity: { duration: 1.2, delay: f.delay },
          }}
          style={{
            position: 'absolute',
            top: f.top,
            left: f.left,
            width: f.size,
            height: f.size,
            borderRadius: '38% 62% 55% 45% / 45% 40% 60% 55%',
            background: 'linear-gradient(135deg, #7a4a28, #3a241a)',
            filter: 'blur(0.3px)',
            boxShadow: '0 8px 20px -4px rgba(0,0,0,0.5)',
            zIndex: 1,
          }}
        />
      ))}

      {/* Ambient glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 900,
          height: 600,
          background: 'radial-gradient(ellipse, rgba(212,175,55,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          paddingTop: 110,
          paddingBottom: 80,
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="eyebrow"
          style={{ marginBottom: 22, color: 'var(--gold)' }}
        >
          Sunfeast Fantastik
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 560,
            fontSize: 'clamp(40px, 7.5vw, 96px)',
            lineHeight: 1.04,
            color: 'var(--cream)',
            letterSpacing: '-0.02em',
            maxWidth: 920,
            margin: '0 auto',
          }}
        >
          Discover the{' '}
          <span style={{ position: 'relative', display: 'inline-block' }}>
            <em style={{ fontStyle: 'italic', color: 'var(--caramel)' }}>Fantastik</em>
            <PourUnderline />
          </span>{' '}
          World
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          style={{
            marginTop: 30,
            fontSize: 'clamp(15px, 1.6vw, 18px)',
            color: 'rgba(255, 248, 242, 0.7)',
            maxWidth: 540,
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: 1.65,
          }}
        >
          Rich cocoa, slow-melted and poured into every bar. A chocolate
          experience made for the curious, the indulgent, and the
          unapologetically sweet-toothed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          style={{
            marginTop: 44,
            display: 'flex',
            gap: 16,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <a href="#featured" className="btn btn-primary">
            Shop Now
          </a>
          <a href="#why" className="btn btn-outline">
            Explore Collection
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#featured"
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1, delay: 1.4 },
          y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 },
        }}
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'rgba(255,248,242,0.55)',
          zIndex: 2,
        }}
      >
        <ChevronDown size={26} strokeWidth={1.5} />
      </motion.a>
    </section>
  )
}

/** Signature element: an animated melted-chocolate ribbon that pours in
 * and settles as an underline beneath "Fantastik" on load. */
function PourUnderline() {
  return (
    <svg
      aria-hidden
      width="100%"
      height="22"
      viewBox="0 0 220 22"
      preserveAspectRatio="none"
      style={{ position: 'absolute', left: 0, bottom: -10, width: '100%', overflow: 'visible' }}
    >
      <motion.path
        d="M2 4 C 40 2, 80 14, 110 8 C 140 2, 180 14, 218 6"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.1, delay: 1.0, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.circle
        cx="218"
        cy="6"
        r="3.5"
        fill="var(--gold)"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.3, 1], opacity: 1 }}
        transition={{ duration: 0.4, delay: 2.05 }}
      />
    </svg>
  )
}
