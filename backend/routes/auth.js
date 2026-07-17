import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Admin login for portfolio administration
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  const ADMIN_USER = process.env.ADMIN_USER || 'admin';
  const ADMIN_PASS_HASH = await bcrypt.hash(process.env.ADMIN_PASS || 'admin123', 10);

  if (username !== ADMIN_USER) {
    return res.status(401).json({ status: 'error', message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, ADMIN_PASS_HASH);
  if (!isMatch) {
    return res.status(401).json({ status: 'error', message: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { role: 'admin', user: username },
    process.env.JWT_SECRET || 'supersecretportfoliojwtkey_change_in_production',
    { expiresIn: '7d' }
  );

  res.status(200).json({
    status: 'success',
    token,
    user: { username, role: 'admin' }
  });
});

export default router;
