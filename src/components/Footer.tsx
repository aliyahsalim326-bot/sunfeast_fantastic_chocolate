import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Facebook, Twitter, Youtube, ArrowRight, Check } from 'lucide-react'

const FOOTER_COLS = [
  {
    title: 'Shop',
    links: ['All Products', 'Bestsellers', 'Gift Hampers', 'New Arrivals', 'Offers'],
  },
  {
    title: 'Discover',
    links: ['Brand Story', 'Sustainability', 'Recipes', 'Media Centre', 'Store Locator'],
  },
  {
    title: 'Support',
    links: ['FAQs', 'Track Order', 'Shipping Policy', 'Refund Policy', 'Contact Us'],
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
  }

  return (
    <footer style={{ background: 'var(--cocoa-deep)', color: 'var(--cream)' }}>
      <div className="container" style={{ padding: '80px 0 0' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 28,
            paddingBottom: 64,
            borderBottom: '1px solid rgba(255,248,242,0.1)',
          }}
        >
          <div style={{ maxWidth: 380 }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 560,
                fontSize: 26,
                marginBottom: 10,
              }}
            >
              Stay in the loop
            </h3>
            <p style={{ fontSize: 14, color: 'rgba(255,248,242,0.6)', lineHeight: 1.6 }}>
              New flavours, festive offers, and recipes — straight to your inbox.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              gap: 10,
              flex: '1 1 360px',
              maxWidth: 420,
            }}
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: 1,
                background: 'rgba(255,248,242,0.08)',
                border: '1px solid rgba(255,248,242,0.18)',
                borderRadius: 999,
                padding: '13px 20px',
                color: 'var(--cream)',
                fontSize: 14,
              }}
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="btn btn-primary"
              style={{ padding: '13px 22px', flexShrink: 0 }}
            >
              {subscribed ? <Check size={17} /> : <ArrowRight size={17} />}
            </motion.button>
          </form>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr repeat(3, 1fr)',
            gap: 32,
            padding: '56px 0',
          }}
          className="footer-grid"
        >
          <div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 650,
                fontSize: 22,
              }}
            >
              Fantastik
            </span>
            <p style={{ fontSize: 13.5, color: 'rgba(255,248,242,0.55)', marginTop: 14, lineHeight: 1.7, maxWidth: 280 }}>
              Premium chocolate, made fantastik. Crafted in small batches for big moments.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    border: '1px solid rgba(255,248,242,0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--caramel)', marginBottom: 18 }}>
                {col.title}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" style={{ fontSize: 14, color: 'rgba(255,248,242,0.65)' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,248,242,0.1)',
            padding: '24px 0',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: 12.5,
            color: 'rgba(255,248,242,0.45)',
          }}
        >
          <span>© 2026 Sunfeast Fantastik. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .footer-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 520px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
