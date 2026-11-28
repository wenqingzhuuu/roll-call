import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

export default function ArtworkImage({ src, alt, aspect, linkTo }) {
  return (
    <motion.div
      className={`artwork artwork--${aspect}`}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <Link to={linkTo} className="artwork__link" aria-label={`Open artwork: ${alt}`}>
        <motion.img
          src={src}
          alt={alt}
          draggable={false}
          className="artwork__img"
          variants={{
            rest: { scale: 1, rotate: 0 },
            hover: { scale: 1.05, rotate: -0.6 },
          }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="artwork__hint"
          variants={{ rest: { opacity: 0, y: 6 }, hover: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.3 }}
        >
          View work ↗
        </motion.span>
      </Link>
    </motion.div>
  )
}
