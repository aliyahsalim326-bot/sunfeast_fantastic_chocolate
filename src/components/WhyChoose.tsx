import { motion } from 'framer-motion'
import { Sprout, Gem, Award, Gift, Heart, Wallet } from 'lucide-react'
import Reveal from './Reveal'

const REASONS = [
  { icon: Sprout, title: 'Premium Cocoa', copy: 'Sourced from the finest cocoa-growing regions.' },
  { icon: Gem, title: 'Rich Taste', copy: 'Slow-melted for a deep, lingering flavour.' },
  { icon: Award, title: 'High Quality', copy: 'Every batch held to an exacting standard.' },
  { icon: Gift, title: 'Perfect Gifting', copy: 'Beautifully packaged for any occasion.' },
  { icon: Heart, title: 'Loved by Families', copy: 'A favourite across generations.' },
  { icon: Wallet, title: 'Affordable Luxury', copy: 'Indulgence that doesn\u2019t break the bank.' },
]

export default function WhyChoose() {
  return (
    <section id="why" style={{ background: 'var(--cream)', padding: '110px 0' }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              The Difference
            </p>
            <h2 className="section-heading">Why Choose Fantastik</h2>
          </div>
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: 22,
          }}
        >
          {REASONS.map((r, i) => {
            const Icon = r.icon
            return (
              <Reveal key={r.title} delay={i * 0.05}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                  style={{
                    background: 'var(--ivory)',
                    borderRadius: 18,
                    padding: '34px 26px',
                    height: '100%',
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: 'linear-gradient(135deg, var(--caramel), var(--choc-brown))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 20,
                    }}
                  >
                    <Icon size={24} color="var(--cream)" strokeWidth={1.8} />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 560,
                      fontSize: 18,
                      marginBottom: 8,
                      color: 'var(--cocoa-dark)',
                    }}
                  >
                    {r.title}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--choc-brown)', opacity: 0.75 }}>
                    {r.copy}
                  </p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
