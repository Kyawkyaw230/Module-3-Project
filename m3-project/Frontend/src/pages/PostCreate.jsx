import { useState } from 'react'
import { Link, useNavigate } from '../router'
import { toast } from 'react-hot-toast'
import FormGroup from '../components/ui/FormGroup'
import { postCreate } from '../api/service/post'

function PostCreate() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [viewer, setViewer] = useState('0')
  const [description, setDescription] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSaving(true)
    try {
      await postCreate({ title: title.trim(), author: author.trim(), viewer: Number(viewer), description: description.trim() })
      toast.success('Post created successfully.')
      navigate('/post/list')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not create the post.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Create a post</h1>
        <p className="mt-1 text-sm text-slate-600">Add a new post to your database.</p>
      </div>
      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <FormGroup label="Title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Enter the post title" />
        <FormGroup label="Author" value={author} onChange={(event) => setAuthor(event.target.value)} placeholder="Enter the author's name" />
        <FormGroup label="Views" type="number" value={viewer} onChange={(event) => setViewer(event.target.value)} placeholder="0" />
        <label className="mb-5 flex flex-col gap-2 text-sm font-medium text-slate-800">
          Description
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={6} required placeholder="Write the post description" className="w-full rounded-md border border-slate-300 px-3 py-3 font-normal outline-none focus:border-primary focus:ring-2 focus:ring-primary/15" />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={isSaving} className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
            {isSaving ? 'Saving…' : 'Create post'}
          </button>
          <Link to="/post/list" className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">Cancel</Link>
        </div>
      </form>
    </section>
  )
}

export default PostCreate
