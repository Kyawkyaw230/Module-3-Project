import { useEffect, useRef, useState } from 'react'
import { RouterProvider, useLocation, useNavigate } from './router'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Hero from './components/hero'
import Trustedby from './components/Trustedby'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Teams from './components/Teams'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import PostList from './pages/PostList'
import PostCreate from './pages/PostCreate'
import PostUpdate from './pages/PostUpdate'

function LandingPage() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const dotRef = useRef(null)
  const outlineRef = useRef(null)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    let animationFrame = 0
    const mouse = { x: -100, y: -100 }
    const position = { x: -100, y: -100 }

    const handleMouseMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const animateCursor = () => {
      position.x += (mouse.x - position.x) * 0.16
      position.y += (mouse.y - position.y) * 0.16

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x - 3}px, ${mouse.y - 3}px, 0)`
      }
      if (outlineRef.current) {
        outlineRef.current.style.transform = `translate3d(${position.x - 18}px, ${position.y - 18}px, 0)`
      }
      animationFrame = window.requestAnimationFrame(animateCursor)
    }

    // Keep the custom cursor off touch devices and smaller screens.
    const pointerFine = window.matchMedia('(pointer: fine)').matches
    if (pointerFine) {
      window.addEventListener('mousemove', handleMouseMove)
      animationFrame = window.requestAnimationFrame(animateCursor)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-white dark:bg-black">
      <Navbar theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <Trustedby />
        <Services />
        <OurWork />
        <Teams />
        <ContactUs />
      </main>
      <Footer theme={theme} />
      <div
        ref={outlineRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-9 w-9 rounded-full border border-primary md:block"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 rounded-full bg-primary md:block"
      />
    </div>
  )
}

function PostsLayout({ children }) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="text-lg font-bold text-primary">Agency Support</a>
          <a href="/" className="text-sm text-slate-600 underline underline-offset-4 hover:text-primary">
            Back to website
          </a>
        </div>
        {children}
      </div>
    </main>
  )
}

function RoutedApp() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const normalizedPath = pathname.replace(/\/+$/, '') || '/'
  const updateMatch = normalizedPath.match(/^\/post\/update\/([^/]+)$/)

  useEffect(() => {
    if (normalizedPath === '/post') navigate('/post/list', { replace: true })
  }, [normalizedPath, navigate])

  if (normalizedPath === '/post/list') {
    return <PostsLayout><PostList /></PostsLayout>
  }
  if (normalizedPath === '/post/create') {
    return <PostsLayout><PostCreate /></PostsLayout>
  }
  if (updateMatch) {
    return <PostsLayout><PostUpdate /></PostsLayout>
  }
  return <LandingPage />
}

function App() {
  return (
    <RouterProvider>
      <Toaster position="top-right" />
      <RoutedApp />
    </RouterProvider>
  )
}

export default App
