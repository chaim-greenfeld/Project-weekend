import { Router } from 'express'
import { verifyToken } from '../middleware/authMiddleware.js'
import { verifyAdmin } from '../middleware/roleMiddleware.js'
import { createUser, getAllUsers } from '../controllers/adminController.js'

const router = Router()

router.post('/users', verifyToken, verifyAdmin, createUser)
router.get('/users', verifyToken, verifyAdmin, getAllUsers)


export default router