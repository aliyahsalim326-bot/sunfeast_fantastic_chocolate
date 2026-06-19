import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { Heart, Star } from 'lucide-react'
import type { Product } from '../data/products'

const BADGE_COLORS: Record<string, string> = {
  New: 'var(--berry)',
  Bestseller: 'var(--gold)',
  Limited: 'var(--choc-brown)',
}

export default function ProductCard({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [wishlisted, setWishlisted] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -8, y: px * 10 })
  }

  const handleLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y, scale: 1 }}
      whileHover={{ scale: 1.025 }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      style={{
        background: 'var(--cream)',
        borderRadius: 20,
        overflow: 'hidden',
        transformStyle: 'preserve-3d',
        perspective: 800,
        boxShadow: '0 10px 30px -12px rgba(42,20,12,0.18)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <div
        style={{
          position: 'relative',
          aspectRatio: '1 / 0.92',
          background: `radial-gradient(ellipse 110% 90% at 50% 30%, ${product.swatch}, ${product.swatchDeep})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {product.badge && (
          <span
            style={{
              position: 'absolute',
              top: 14,
              left: 14,
              background: BADGE_COLORS[product.badge],
              color: product.badge === 'Bestseller' ? 'var(--cocoa-dark)' : 'var(--cream)',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              padding: '5px 11px',
              borderRadius: 999,
              zIndex: 2,
            }}
          >
            {product.badge}
          </span>
        )}

        <button
          aria-label="Add to wishlist"
          onClick={(e) => {
            e.stopPropagation()
            setWishlisted((v) => !v)
          }}
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: 'rgba(255,248,242,0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
          }}
        >
          <Heart
            size={16}
            strokeWidth={2}
            color={wishlisted ? 'var(--berry)' : 'var(--cocoa-dark)'}
            fill={wishlisted ? 'var(--berry)' : 'none'}
          />
        </button>

        {/* abstract chocolate bar shape */}
        <motion.div
          whileHover={{ scale: 1.08, rotate: -3 }}
          transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          style={{
            width: '54%',
            aspectRatio: '1 / 1.15',
            borderRadius: 10,
            background: 'rgba(0,0,0,0.18)',
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 18%, rgba(0,0,0,0.15) 18%, rgba(0,0,0,0.15) 20%), repeating-linear-gradient(90deg, transparent, transparent 18%, rgba(0,0,0,0.15) 18%, rgba(0,0,0,0.15) 20%)',
            boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.15), 0 10px 24px -8px rgba(0,0,0,0.5)',
          }}
        />
      </div>

      <div style={{ padding: '18px 18px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 560,
            fontSize: 18,
            color: 'var(--cocoa-dark)',
            marginBottom: 4,
          }}
        >
          {product.name}
        </h3>
        <p style={{ fontSize: 13.5, color: 'var(--choc-brown)', opacity: 0.75, marginBottom: 10 }}>
          {product.tagline}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
          <Star size={13} fill="var(--gold)" color="var(--gold)" />
          <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--cocoa-dark)' }}>
            {product.rating}
          </span>
          <span style={{ fontSize: 12, color: 'var(--choc-brown)', opacity: 0.55 }}>
            ({product.reviews.toLocaleString()})
          </span>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--cocoa-dark)' }}>
              ₹{product.price}
            </span>
            {product.mrp > product.price && (
              <span
                style={{
                  fontSize: 13,
                  color: 'var(--choc-brown)',
                  opacity: 0.5,
                  textDecoration: 'line-through',
                  marginLeft: 7,
                }}
              >
                ₹{product.mrp}
              </span>
            )}
          </div>
          <button
            className="btn"
            style={{
              background: 'var(--cocoa-dark)',
              color: 'var(--cream)',
              padding: '9px 16px',
              fontSize: 13,
              borderRadius: 999,
            }}
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  )
}
