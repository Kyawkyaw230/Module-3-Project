import { useState } from 'react'
import { motion } from 'motion/react'
import { Link } from '../router'
import assets from '../assets/assets'
import ThemeToggleBtn from './ThemeToggleBtn'

function Navbar({ theme, setTheme }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const closeSidebar = () => setSidebarOpen(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-20 flex items-center justify-between bg-white/80 px-4 py-4 font-medium backdrop-blur-xl dark:bg-gray-900/80 sm:px-12 lg:px-24 xl:px-40"
    >
      <a href="#hero" aria-label="Agency Support home">
        <img src={theme === 'dark' ? assets.logo_dark : assets.logo} className="w-32 sm:w-40" alt="Agency Support" />
      </a>

      <nav
        className={`fixed bottom-0 right-0 top-0 z-30 flex flex-col gap-6 bg-white px-10 pt-24 text-gray-700 shadow-xl transition-transform dark:bg-gray-900 dark:text-white sm:static sm:z-auto sm:flex-row sm:items-center sm:bg-transparent sm:p-0 sm:shadow-none dark:sm:bg-transparent ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'} sm:translate-x-0`}
        aria-label="Main navigation"
      >
        <button
          type="button"
          onClick={closeSidebar}
          className="absolute right-5 top-5 sm:hidden"
          aria-label="Close navigation"
        >
          <img src={assets.close_icon} alt="" className="w-5" />
        </button>
        <a onClick={closeSidebar} href="#hero" className="hover:text-primary">Home</a>
        <a onClick={closeSidebar} href="#services" className="hover:text-primary">Services</a>
        <a onClick={closeSidebar} href="#our-work" className="hover:text-primary">Our Work</a>
        <a onClick={closeSidebar} href="#contact-us" className="hover:text-primary">Contact Us</a>
      </nav>

      <div className="flex items-center gap-3 sm:gap-4">
        <ThemeToggleBtn theme={theme} setTheme={setTheme} />
        <Link
          to="/post/list"
          className="hidden rounded-full bg-primary px-5 py-2 text-sm text-white transition hover:opacity-90 sm:inline-flex"
        >
          Manage posts
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="sm:hidden"
          aria-label="Open navigation"
        >
          <img src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} alt="" className="w-8" />
        </button>
      </div>
    </motion.header>
  )
}

export default Navbar
