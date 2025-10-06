const express = require('express');
const router = express.Router();
const { login, refresh, logout } = require('../controllers/authController');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout);

router.get('/protected', verifyToken, (req, res) => {
  res.json({ message: `Protected route!` });
});

module.exports = router;
