import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { project } from '../data/artists.js'

export default function ProjectIntroduction() {
  return (
    <section className="intro">
      <motion.h1
        className="intro__title"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {project.title[0]}
        <br />
        {project.title[1]}
      </motion.h1>

      <motion.p
        className="intro__subtitle"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        {project.subtitle.map((line) => (
          <span key={line} style={{ display: 'block' }}>
            {line}
          </span>
        ))}
      </motion.p>

      <motion.img
        className="intro__emblem"
        src={import.meta.env.BASE_URL + 'images/emblem-placeholder.png'}
        alt="School emblem"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/history" className="intro__history">
          Explore the wider history →
        </Link>
      </motion.div>
    </section>
  )
}
