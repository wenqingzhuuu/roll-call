import { motion } from 'motion/react'

export default function ArchiveNavigation({ onPrev, onNext, canLeft, canRight }) {
  return (
    <>
      <motion.button
        className={`arnav__btn arnav__btn--left${canLeft ? '' : ' arnav__btn--disabled'}`}
        onClick={onPrev}
        disabled={!canLeft}
        whileHover={canLeft ? { scale: 1.08 } : {}}
        whileTap={canLeft ? { scale: 0.92 } : {}}
        aria-label="Scroll left"
      >
        ←
      </motion.button>

      <motion.button
        className={`arnav__btn arnav__btn--right${canRight ? '' : ' arnav__btn--disabled'}`}
        onClick={onNext}
        disabled={!canRight}
        whileHover={canRight ? { scale: 1.08 } : {}}
        whileTap={canRight ? { scale: 0.92 } : {}}
        aria-label="Scroll right"
      >
        →
      </motion.button>
    </>
  )
}
