const express = require('express');
const router = express.Router();
const { getUserById, updateUser } = require('../controllers/userController');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/:id', verifyToken, getUserById);
router.put('/:id', verifyToken, updateUser);

module.exports = router;