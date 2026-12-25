import assets from '../assets/assets'
import { motion } from 'motion/react'

function Hero() {
  return (
    <section
      id="hero"
      className="relative flex w-full flex-col items-center gap-6 overflow-hidden px-4 py-20 text-center text-gray-700 dark:text-white sm:px-12 lg:px-24 xl:px-40"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 rounded-full border border-gray-300 p-1.5 pr-4"
      >
        <img src={assets.group_profile} alt="" className="h-8 w-16 rounded-full object-cover" />
        <p className="text-xs font-medium">Trusted by 40k+ people</p>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="max-w-5xl text-4xl font-medium sm:text-5xl md:text-6xl xl:text-[84px] xl:leading-[95px]"
      >
        Turning imagination into reality{' '}
        <span className="bg-gradient-to-r from-[#5044E5] to-[#4d8cea] bg-clip-text text-transparent">
          digital impact
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="max-w-lg pb-3 text-sm font-medium text-gray-500 dark:text-white/75 sm:text-lg"
      >
        Creating meaningful connections and turning big ideas into interactive digital experiences.
      </motion.p>

      <motion.img
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        viewport={{ once: true }}
        src={assets.hero_img}
        alt="Digital agency team collaborating on creative work"
        className="w-full max-w-6xl"
      />
      <img
        src={assets.bgImage1}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-40 -z-10 hidden sm:block dark:hidden"
      />
    </section>
  )
}

export default Hero
