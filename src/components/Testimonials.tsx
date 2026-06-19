import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react'
import Reveal from './Reveal'

const REVIEWS = [
  {
    name: 'Ananya Rao',
    initials: 'AR',
    rating: 5,
    review:
      'The Caramel Swirl bar has become a weekly ritual in our house. Rich without being too sweet — genuinely the best chocolate in this price range.',
    color: '#9c3329',
  },
  {
    name: 'Vikram Mehta',
    initials: 'VM',
    rating: 5,
    review:
      'Ordered the Festive Hamper for Diwali gifting and everyone asked where it was from. Packaging felt premium and the chocolate matched it.',
    color: '#4b2e1f',
  },
  {
    name: 'Priya Nair',
    initials: 'PN',
    rating: 4,
    review:
      'Dark 65% Intense is exactly what I look for — bold cocoa flavour, not overly bitter. Will be buying again.',
    color: '#7a4a28',
  },
  {
    name: 'Rohan Das',
    initials: 'RD',
    rating: 5,
    review:
      'My kids fight over the last piece of the Hazelnut Crunch bar every single time. Consistent quality, every batch.',
    color: '#c68e17',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), 6000)
    return () => clearInterval(id)
  }, [])

  const r = REVIEWS[index]

  return (
    <section style={{ background: 'var(--ivory)', padding: '110px 0' }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              Customer Love
            </p>
            <h2 className="section-heading">What Fantastik Fans Say</h2>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            style={{
              maxWidth: 700,
              margin: '0 auto',
              position: 'relative',
              background: 'var(--cream)',
              borderRadius: 24,
              padding: 'clamp(32px, 5vw, 52px)',
              textAlign: 'center',
            }}
          >
            <Quote
              size={36}
              color="var(--caramel)"
              fill="var(--caramel)"
              style={{ opacity: 0.25, margin: '0 auto 18px' }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(18px, 2.4vw, 22px)',
                    lineHeight: 1.55,
                    color: 'var(--cocoa-dark)',
                    marginBottom: 26,
                    fontWeight: 450,
                  }}
                >
                  "{r.review}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: r.color,
                      color: 'var(--cream)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    {r.initials}
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--cocoa-dark)' }}>
                        {r.name}
                      </span>
                      <BadgeCheck size={14} color="var(--gold)" fill="var(--gold)" style={{ opacity: 0.9 }} />
                    </div>
                    <div style={{ display: 'flex', gap: 2, marginTop: 2 }}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          color="var(--gold)"
                          fill={i < r.rating ? 'var(--gold)' : 'none'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 32 }}>
              <button
                aria-label="Previous testimonial"
                onClick={() => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: '1px solid rgba(75,46,31,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={17} />
              </button>
              <button
                aria-label="Next testimonial"
                onClick={() => setIndex((i) => (i + 1) % REVIEWS.length)}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: '1px solid rgba(75,46,31,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
