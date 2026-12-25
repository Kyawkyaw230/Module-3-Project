import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from '../router'
import { toast } from 'react-hot-toast'
import FormGroup from '../components/ui/FormGroup'
import { postDetails, postUpdate } from '../api/service/post'

function PostUpdate() {
  const { id } = useParams()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [viewer, setViewer] = useState('0')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [loadError, setLoadError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    let isMounted = true

    const fetchPost = async () => {
      try {
        const response = await postDetails(id)
        if (!isMounted) return
        const post = response.data
        if (!post) throw new Error('Post was not found.')
        setTitle(post.title || '')
        setAuthor(post.author || '')
        setViewer(String(post.viewer ?? 0))
        setDescription(post.description || '')
      } catch (error) {
        if (isMounted) setLoadError(error.response?.data?.message || error.message || 'Could not load this post.')
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    fetchPost()
    return () => { isMounted = false }
  }, [id])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSaving(true)
    try {
      await postUpdate(id, { title: title.trim(), author: author.trim(), viewer: Number(viewer), description: description.trim() })
      toast.success('Post updated successfully.')
      navigate('/post/list')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update the post.')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <p className="rounded-lg bg-white p-5 text-slate-600">Loading post…</p>
  if (loadError) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-700">
        <p className="font-semibold">Could not load this post.</p>
        <p className="mt-1 text-sm">{loadError}</p>
        <Link to="/post/list" className="mt-3 inline-block text-sm font-semibold underline">Back to posts</Link>
      </div>
    )
  }

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Edit post</h1>
        <p className="mt-1 text-sm text-slate-600">Update the selected post.</p>
      </div>
      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <FormGroup label="Title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Enter the post title" />
        <FormGroup label="Author" value={author} onChange={(event) => setAuthor(event.target.value)} placeholder="Enter the author's name" />
        <FormGroup label="Views" type="number" value={viewer} onChange={(event) => setViewer(event.target.value)} placeholder="0" />
        <label className="mb-5 flex flex-col gap-2 text-sm font-medium text-slate-800">
          Description
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={6} required className="w-full rounded-md border border-slate-300 px-3 py-3 font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={isSaving} className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
            {isSaving ? 'Saving…' : 'Save changes'}
          </button>
          <Link to="/post/list" className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">Cancel</Link>
        </div>
      </form>
    </section>
  )
}

export default PostUpdate
