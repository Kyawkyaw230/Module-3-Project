import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import LinkButton from '../components/ui/LinkButton'
import FormGroup from '../components/ui/FormGroup'
import { postDelete, postList } from '../api/service/post'

function PostList() {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const loadPosts = useCallback(async () => {
    setIsLoading(true)
    setLoadError('')
    try {
      const response = await postList(search)
      setPosts(Array.isArray(response.post) ? response.post : [])
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Could not load posts.'
      setLoadError(message)
    } finally {
      setIsLoading(false)
    }
  }, [search])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      loadPosts()
    }, 250)
    return () => window.clearTimeout(timeoutId)
  }, [loadPosts])

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this post?')
    if (!confirmed) return

    try {
      await postDelete(id)
      toast.success('Post deleted.')
      await loadPosts()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete the post.')
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Post management</h1>
          <p className="mt-1 text-sm text-slate-600">Create, search, edit and delete posts stored in your backend.</p>
        </div>
        <LinkButton url="/post/create" label="+ Add post" />
      </div>

      <div className="mb-5 max-w-sm">
        <FormGroup
          label="Search posts"
          name="post-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search title, author or description"
          required={false}
        />
      </div>

      {isLoading && <p className="rounded-lg bg-white p-5 text-slate-600">Loading posts…</p>}
      {!isLoading && loadError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          <p className="font-semibold">Could not connect to the posts API.</p>
          <p className="mt-1">{loadError}</p>
          <p className="mt-2">Check that the backend is running on port 5000 and that MongoDB is configured.</p>
          <button type="button" onClick={loadPosts} className="mt-3 font-semibold underline">Try again</button>
        </div>
      )}
      {!isLoading && !loadError && posts.length === 0 && (
        <p className="rounded-lg bg-white p-5 text-slate-600">No posts found. Create your first post to get started.</p>
      )}

      {!isLoading && !loadError && posts.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="p-4">No.</th>
                <th className="p-4">Title</th>
                <th className="p-4">Author</th>
                <th className="p-4">Description</th>
                <th className="p-4">Views</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post, index) => (
                <tr key={post._id} className="border-t border-slate-200 align-top">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4 font-semibold">{post.title}</td>
                  <td className="p-4">{post.author || 'Anonymous'}</td>
                  <td className="max-w-sm whitespace-pre-wrap p-4">{post.description}</td>
                  <td className="p-4">{post.viewer ?? 0}</td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <LinkButton url={`/post/update/${post._id}`} label="Edit" className="!bg-slate-800" />
                      <button
                        type="button"
                        onClick={() => handleDelete(post._id)}
                        className="rounded-md border border-red-200 px-3 py-2 font-semibold text-red-700 transition hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default PostList
