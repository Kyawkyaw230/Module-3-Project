import { motion } from 'motion/react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'

function Services() {
  const servicesData = [
    {
      title: 'Advertising',
      description: 'We turn bold ideas into digital campaigns that connect with the right audience.',
      icon: assets.ads_icon,
    },
    {
      title: 'Content marketing',
      description: 'We create useful content that builds trust and supports your business goals.',
      icon: assets.content_icon,
    },
    {
      title: 'Content writing',
      description: 'We shape clear, thoughtful messages for your brand and your customers.',
      icon: assets.marketing_icon,
    },
    {
      title: 'Social media',
      description: 'We help you build a consistent social media presence and engage your audience.',
      icon: assets.social_icon,
    },
  ]

  return (
    <section id="services" className="relative flex flex-col items-center gap-7 px-4 pt-24 text-gray-700 dark:text-white sm:px-12 lg:px-24 xl:px-40">
      <img src={assets.bgImage2} alt="" aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 -z-10 hidden dark:hidden sm:block" />
      <Title title="How can we help?" desc="From strategy to execution, we craft digital solutions that move your business forward." />
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.1 }}
        className="grid w-full max-w-5xl gap-4 sm:grid-cols-2"
      >
        {servicesData.map((services, index) => (
          <ServiceCard key={services.title} services={services} index={index} />
        ))}
      </motion.div>
    </section>
  )
}

export default Services
