const express = require('express');
const router = express.Router();
const { addAttendance, getHistory, getSummary, analyze } = require('../controllers/attendanceController');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/', verifyToken, addAttendance);
router.get('/history/:user_id', verifyToken, getHistory);
router.get('/summary/:user_id', verifyToken, getSummary);
router.post('/analysis', verifyToken, analyze);

module.exports = router;