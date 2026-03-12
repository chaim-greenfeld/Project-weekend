import { Router } from 'express'
import { login, getMe, logOut } from '../controllers/authController.js'
import { verifyToken } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/login',login)
router.get('/me', verifyToken, getMe)
router.get('/logout', logOut)





export default router