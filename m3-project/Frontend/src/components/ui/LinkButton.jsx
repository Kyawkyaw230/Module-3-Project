import { Link } from '../../router'

function LinkButton({ url, label, className = '' }) {
  return (
    <Link
      to={url}
      className={`inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 ${className}`}
    >
      {label}
    </Link>
  )
}

export default LinkButton
