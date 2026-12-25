import { Link } from '../router'

function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center gap-4 bg-slate-50 p-8">
      <Link to="/post/list" className="rounded-md bg-primary px-6 py-4 text-white">Post list</Link>
      <Link to="/post/create" className="rounded-md bg-primary px-6 py-4 text-white">Create post</Link>
    </main>
  )
}

export default Home
