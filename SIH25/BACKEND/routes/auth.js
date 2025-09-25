const express = require('express');
const router = express.Router();
const db = require('../db');

// Simple login: POST { username, passcode }
// returns { ok: true, role, user }
router.post('/login', (req, res) => {
  const { username, passcode } = req.body || {};
  if (!username || !passcode) return res.status(400).json({ ok:false, message:'missing' });

  const user = db.prepare('SELECT * FROM users WHERE username = ? AND passcode = ?').get(username, passcode);
  if (!user) return res.status(401).json({ ok:false, message:'invalid credentials' });

  // parse meta
  try { user.meta = JSON.parse(user.meta || '{}'); } catch(e){ user.meta = {}; }
  res.json({ ok:true, user: { id: user.id, role: user.role, username: user.username, display_name: user.display_name, dept_id: user.dept_id, meta: user.meta } });
});

module.exports = router;
