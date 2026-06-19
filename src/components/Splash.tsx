import { motion, AnimatePresence } from 'framer-motion'

export default function Splash({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'var(--cocoa-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', width: 64, height: 64 }}
          >
            <svg width="64" height="64" viewBox="0 0 64 64">
              <motion.path
                d="M14 24 C14 18, 19 14, 25 14 H39 C45 14, 50 18, 50 24 V40 C50 46, 45 50, 39 50 H25 C19 50, 14 46, 14 40 Z"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: 'easeInOut', repeat: Infinity, repeatType: 'reverse' }}
              />
            </svg>
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{
              marginTop: 18,
              fontFamily: 'var(--font-display)',
              color: 'var(--cream)',
              fontSize: 18,
              letterSpacing: '0.02em',
            }}
          >
            Fantastik
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
