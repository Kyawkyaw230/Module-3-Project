import { useState } from 'react'
import { motion } from 'motion/react'
import { toast } from 'react-hot-toast'
import Title from './Title'
import assets from '../assets/assets'

function ContactUs() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      toast.error('Contact form is not configured yet. Please email us directly.')
      return
    }

    setIsSubmitting(true)
    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', accessKey)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send your message.')
      }

      toast.success('Thank you for your message!')
      form.reset()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact-us" className="flex flex-col items-center gap-7 px-4 pt-24 text-gray-700 dark:text-white sm:px-12 lg:px-24 xl:px-40">
      <Title title="Reach out to us" desc="From strategy to execution, we craft digital solutions that move your business forward." />
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        onSubmit={onSubmit}
        className="grid w-full max-w-2xl gap-4 sm:grid-cols-2"
      >
        <label className="text-sm font-medium">
          Your name
          <span className="mt-2 flex items-center gap-2 rounded-lg border border-gray-300 px-3 dark:border-gray-600">
            <img src={assets.person_icon} alt="" className="h-4 w-4" />
            <input name="name" type="text" autoComplete="name" placeholder="Enter your name" className="w-full bg-transparent p-3 outline-none" required />
          </span>
        </label>
        <label className="text-sm font-medium">
          Email address
          <span className="mt-2 flex items-center gap-2 rounded-lg border border-gray-300 px-3 dark:border-gray-600">
            <img src={assets.email_icon} alt="" className="h-4 w-4" />
            <input name="email" type="email" autoComplete="email" placeholder="Enter your email" className="w-full bg-transparent p-3 outline-none" required />
          </span>
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Message
          <textarea name="message" rows={7} placeholder="How can we help?" className="mt-2 w-full resize-y rounded-lg border border-gray-300 bg-transparent p-3 text-sm outline-none focus:border-primary dark:border-gray-600" required />
        </label>
        <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2 sm:justify-self-center">
          {isSubmitting ? 'Sending…' : 'Send message'}
          <img src={assets.arrow_icon} alt="" className="w-4" />
        </button>
      </motion.form>
    </section>
  )
}

export default ContactUs
