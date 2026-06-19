import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface Slide {
  eyebrow: string
  title: string
  copy: string
  cta: string
  bg: string
}

const SLIDES: Slide[] = [
  {
    eyebrow: 'Limited Time',
    title: 'Festive Collection is Here',
    copy: 'Gift hampers, assorted boxes, and seasonal flavours — crafted for celebration.',
    cta: 'Shop Festive',
    bg: 'linear-gradient(120deg, #9c3329, #4b2e1f)',
  },
  {
    eyebrow: 'This Week Only',
    title: 'Buy 2, Get 1 Free',
    copy: 'Mix and match any bars from the Classic range. Ends Sunday.',
    cta: 'Shop the Offer',
    bg: 'linear-gradient(120deg, #4b2e1f, #2a140c)',
  },
  {
    eyebrow: 'Win Big',
    title: 'The Fantastik Recipe Contest',
    copy: 'Share your best Fantastik dessert for a chance to win a year of chocolate.',
    cta: 'Enter Contest',
    bg: 'linear-gradient(120deg, #7a4a28, #3a241a)',
  },
  {
    eyebrow: 'Rewards',
    title: 'Earn Points on Every Order',
    copy: 'Join the Fantastik Club and unlock exclusive flavours and birthday gifts.',
    cta: 'Join Now',
    bg: 'linear-gradient(120deg, #c68e17, #7a4a28)',
  },
]

function useCountdown(hours: number) {
  const [remaining, setRemaining] = useState(hours * 3600)
  useEffect(() => {
    const id = setInterval(() => setRemaining((r) => (r > 0 ? r - 1 : hours * 3600)), 1000)
    return () => clearInterval(id)
  }, [hours])
  const h = Math.floor(remaining / 3600)
  const m = Math.floor((remaining % 3600) / 60)
  const s = remaining % 60
  return { h, m, s }
}

export default function PromoCarousel() {
  const [index, setIndex] = useState(0)
  const { h, m, s } = useCountdown(36)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000)
    return () => clearInterval(id)
  }, [])

  const slide = SLIDES[index]

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section style={{ padding: '0 0 110px' }}>
      <div className="container">
        <div
          style={{
            position: 'relative',
            borderRadius: 28,
            overflow: 'hidden',
            minHeight: 320,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                position: 'absolute',
                inset: 0,
                background: slide.bg,
              }}
            />
          </AnimatePresence>

          <div
            style={{
              position: 'relative',
              zIndex: 1,
              minHeight: 320,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: 'clamp(36px, 6vw, 64px)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ maxWidth: 540 }}
              >
                <p
                  className="eyebrow"
                  style={{ color: 'var(--gold)', marginBottom: 14 }}
                >
                  {slide.eyebrow}
                </p>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 560,
                    fontSize: 'clamp(28px, 4vw, 40px)',
                    color: 'var(--cream)',
                    lineHeight: 1.1,
                    marginBottom: 16,
                  }}
                >
                  {slide.title}
                </h3>
                <p style={{ color: 'rgba(255,248,242,0.75)', fontSize: 15.5, lineHeight: 1.6, marginBottom: 28 }}>
                  {slide.copy}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
                  <a href="#" className="btn btn-primary">
                    {slide.cta} <ArrowRight size={16} />
                  </a>

                  {index === 0 && (
                    <div style={{ display: 'flex', gap: 10 }}>
                      {[
                        { v: h, l: 'HRS' },
                        { v: m, l: 'MIN' },
                        { v: s, l: 'SEC' },
                      ].map((t) => (
                        <div
                          key={t.l}
                          style={{
                            background: 'rgba(255,248,242,0.12)',
                            borderRadius: 10,
                            padding: '8px 12px',
                            textAlign: 'center',
                            minWidth: 50,
                          }}
                        >
                          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--cream)', fontWeight: 650 }}>
                            {pad(t.v)}
                          </div>
                          <div style={{ fontSize: 9, letterSpacing: '0.08em', color: 'rgba(255,248,242,0.6)' }}>
                            {t.l}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 20,
              left: 'clamp(36px, 6vw, 64px)',
              display: 'flex',
              gap: 8,
              zIndex: 2,
            }}
          >
            {SLIDES.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                style={{
                  width: i === index ? 26 : 8,
                  height: 8,
                  borderRadius: 999,
                  background: i === index ? 'var(--gold)' : 'rgba(255,248,242,0.35)',
                  transition: 'width 0.35s ease, background 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
