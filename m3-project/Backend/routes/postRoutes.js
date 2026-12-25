import express from 'express'
import {
  postCreate,
  postDelete,
  postDetails,
  postList,
  postUpdate,
} from '../controllers/postControllers.js'

const router = express.Router()

router.get('/', postList)
router.post('/', postCreate)
router.get('/:id', postDetails)
router.put('/:id', postUpdate)
router.delete('/:id', postDelete)

export default router
