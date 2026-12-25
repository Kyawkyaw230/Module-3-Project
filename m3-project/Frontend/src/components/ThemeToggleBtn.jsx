import assets from '../assets/assets'

function ThemeToggleBtn({ theme, setTheme }) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      className="rounded-full border border-gray-400 p-1.5 transition hover:scale-105 dark:border-gray-600"
    >
      <img
        src={theme === 'dark' ? assets.sun_icon : assets.moon_icon}
        className="h-5 w-5"
        alt=""
      />
    </button>
  )
}

export default ThemeToggleBtn
