import { useRef, useState } from 'react'
import { motion } from 'motion/react'

function ServiceCard({ services, index }) {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const cardRef = useRef(null)

  const handleMouseMove = (event) => {
    const bounds = cardRef.current?.getBoundingClientRect()
    if (!bounds) return
    setPosition({ x: event.clientX - bounds.left, y: event.clientY - bounds.top })
  }

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onMouseMove={handleMouseMove}
      className="relative isolate flex min-h-40 items-center gap-6 overflow-hidden rounded-xl border border-gray-200 bg-white p-7 shadow-lg shadow-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:shadow-white/5"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -z-10 h-64 w-64 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 blur-3xl transition-opacity duration-300 ${visible ? 'opacity-30' : ''}`}
        style={{ left: position.x - 128, top: position.y - 128 }}
      />
      <img src={services.icon} alt="" className="h-16 w-16 rounded-full bg-white object-contain p-2 dark:bg-gray-800" />
      <div>
        <h3 className="font-bold">{services.title}</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{services.description}</p>
      </div>
    </motion.article>
  )
}

export default ServiceCard
