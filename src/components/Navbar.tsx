import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react'

const NAV_LINKS = ['Shop', 'Brand Story', 'Recipes', 'Sustainability', 'Stores']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(42, 20, 12, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 4px 24px -8px rgba(0,0,0,0.3)' : 'none',
        transition: 'background 0.4s ease, box-shadow 0.4s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: scrolled ? 68 : 84,
          transition: 'height 0.4s ease',
        }}
      >
        <a
          href="#home"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 650,
            fontSize: 22,
            color: 'var(--cream)',
            letterSpacing: '-0.01em',
          }}
        >
          Fantastik
        </a>

        <nav
          style={{
            display: 'flex',
            gap: 36,
          }}
          className="nav-links-desktop"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              style={{
                fontSize: 14.5,
                fontWeight: 500,
                color: 'rgba(255, 248, 242, 0.85)',
                position: 'relative',
              }}
              className="nav-link"
            >
              {link}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <button
            aria-label="Search"
            className="icon-btn-desktop"
            style={{ color: 'var(--cream)' }}
          >
            <Search size={19} strokeWidth={1.8} />
          </button>
          <button
            aria-label="Wishlist"
            className="icon-btn-desktop"
            style={{ color: 'var(--cream)' }}
          >
            <Heart size={19} strokeWidth={1.8} />
          </button>
          <button aria-label="Cart" style={{ color: 'var(--cream)', position: 'relative' }}>
            <ShoppingBag size={19} strokeWidth={1.8} />
            <span
              style={{
                position: 'absolute',
                top: -7,
                right: -8,
                background: 'var(--gold)',
                color: 'var(--cocoa-dark)',
                fontSize: 10,
                fontWeight: 700,
                borderRadius: '50%',
                width: 16,
                height: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              3
            </span>
          </button>
          <button
            aria-label="Menu"
            className="icon-btn-mobile"
            style={{ color: 'var(--cream)' }}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          style={{
            background: 'rgba(42, 20, 12, 0.97)',
            overflow: 'hidden',
          }}
          className="mobile-menu"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '16px 24px',
                color: 'var(--cream)',
                fontSize: 16,
                fontWeight: 500,
                borderTop: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              {link}
            </a>
          ))}
        </motion.nav>
      )}

      <style>{`
        .nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 0;
          height: 1.5px;
          background: var(--gold);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .nav-link:hover {
          color: var(--cream) !important;
        }
        .icon-btn-mobile { display: none; }
        @media (max-width: 860px) {
          .nav-links-desktop { display: none !important; }
          .icon-btn-desktop { display: none !important; }
          .icon-btn-mobile { display: inline-flex !important; }
        }
      `}</style>
    </header>
  )
}
