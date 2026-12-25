/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const RouterContext = createContext(null)

export function RouterProvider({ children }) {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((to, options = {}) => {
    const method = options.replace ? 'replaceState' : 'pushState'
    window.history[method]({}, '', to)
    setPathname(window.location.pathname)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useLocation() {
  const context = useContext(RouterContext)
  if (!context) throw new Error('useLocation must be used inside RouterProvider.')
  return { pathname: context.pathname }
}

export function useNavigate() {
  const context = useContext(RouterContext)
  if (!context) throw new Error('useNavigate must be used inside RouterProvider.')
  return context.navigate
}

export function useParams() {
  const { pathname } = useLocation()
  const match = pathname.match(/^\/post\/update\/([^/]+)\/?$/)
  return match ? { id: decodeURIComponent(match[1]) } : {}
}

export function Link({ to, href, onClick, target, children, ...props }) {
  const navigate = useNavigate()
  const destination = to || href || '#'

  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || target === '_blank') {
      return
    }
    if (destination.startsWith('#') || /^https?:\/\//i.test(destination) || destination.startsWith('mailto:')) return
    event.preventDefault()
    navigate(destination)
  }

  return <a href={destination} onClick={handleClick} target={target} {...props}>{children}</a>
}
