import { Router } from 'express'
import { verifyToken } from '../middleware/authMiddleware.js'
import { verifyAdminAgent } from '../middleware/roleMiddleware.js'
import { getReportById, getReports, importReportsFromCsv, sendingReport } from '../controllers/reportController.js'

const router = Router()

router.post('/', verifyToken, verifyAdminAgent, sendingReport)

router.post('/csv', verifyToken, verifyAdminAgent, importReportsFromCsv)

router.get('/', verifyToken, getReports)

router.get('/:id', verifyToken, getReportById)


export default router

