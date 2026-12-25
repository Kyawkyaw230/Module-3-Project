import mongoose from 'mongoose'
import Post from '../schemas/Post.js'

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id)

export const postCreate = async (req, res) => {
  try {
    const { title, description, viewer = 0, author = 'Anonymous' } = req.body
    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({ success: false, message: 'Title and description are required.' })
    }

    const numericViewer = Number(viewer)
    if (!Number.isFinite(numericViewer) || numericViewer < 0) {
      return res.status(400).json({ success: false, message: 'Views must be a non-negative number.' })
    }

    const post = await Post.create({
      title: title.trim(),
      description: description.trim(),
      viewer: numericViewer,
      author: author.trim() || 'Anonymous',
    })

    return res.status(201).json({ success: true, message: 'Post created successfully.', data: post })
  } catch (error) {
    console.error('Create post failed:', error)
    return res.status(500).json({ success: false, message: 'Could not create the post.' })
  }
}

export const postList = async (req, res) => {
  try {
    const search = String(req.query.search || '').trim()
    const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const filter = safeSearch
      ? {
          $or: [
            { title: { $regex: safeSearch, $options: 'i' } },
            { description: { $regex: safeSearch, $options: 'i' } },
            { author: { $regex: safeSearch, $options: 'i' } },
          ],
        }
      : {}

    const posts = await Post.find(filter).sort({ createdAt: -1 })
    return res.status(200).json({ success: true, message: 'Posts retrieved successfully.', post: posts })
  } catch (error) {
    console.error('List posts failed:', error)
    return res.status(500).json({ success: false, message: 'Could not retrieve posts.' })
  }
}

export const postDetails = async (req, res) => {
  try {
    const { id } = req.params
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid post ID.' })
    }

    const post = await Post.findById(id)
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' })
    }

    return res.status(200).json({ success: true, message: 'Post retrieved successfully.', data: post })
  } catch (error) {
    console.error('Get post failed:', error)
    return res.status(500).json({ success: false, message: 'Could not retrieve the post.' })
  }
}

export const postUpdate = async (req, res) => {
  try {
    const { id } = req.params
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid post ID.' })
    }

    const updates = {}
    for (const field of ['title', 'description', 'author']) {
      if (typeof req.body[field] === 'string') updates[field] = req.body[field].trim()
    }
    if (req.body.viewer !== undefined) updates.viewer = Number(req.body.viewer)

    if (updates.title === '') {
      return res.status(400).json({ success: false, message: 'Title cannot be empty.' })
    }
    if (updates.description === '') {
      return res.status(400).json({ success: false, message: 'Description cannot be empty.' })
    }
    if (updates.viewer !== undefined && (!Number.isFinite(updates.viewer) || updates.viewer < 0)) {
      return res.status(400).json({ success: false, message: 'Views must be a non-negative number.' })
    }

    const post = await Post.findByIdAndUpdate(id, updates, { new: true, runValidators: true })
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' })
    }

    return res.status(200).json({ success: true, message: 'Post updated successfully.', data: post })
  } catch (error) {
    console.error('Update post failed:', error)
    return res.status(500).json({ success: false, message: 'Could not update the post.' })
  }
}

export const postDelete = async (req, res) => {
  try {
    const { id } = req.params
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid post ID.' })
    }

    const post = await Post.findByIdAndDelete(id)
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' })
    }

    return res.status(200).json({ success: true, message: 'Post deleted successfully.' })
  } catch (error) {
    console.error('Delete post failed:', error)
    return res.status(500).json({ success: false, message: 'Could not delete the post.' })
  }
}
