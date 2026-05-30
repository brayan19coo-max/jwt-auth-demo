const express = require('express');
const auth = require('../middleware/auth');
const users = require('../models/user');

const router = express.Router();

// GET /api/profile/me (ruta protegida)
router.get('/me', auth, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { password, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword });
});

module.exports = router;