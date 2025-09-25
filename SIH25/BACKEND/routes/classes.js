const express = require('express');
const router = express.Router();
const db = require('../db');

// list classes
router.get('/', (req,res)=>{
  const rows = db.prepare('SELECT * FROM classes').all();
  rows.forEach(r => { try { r.preferred = JSON.parse(r.preferred || '[]') } catch(e){ r.preferred = [] } });
  res.json(rows);
});

// add class
router.post('/', (req,res)=>{
  const { code, name, dept_id, duration, preferred } = req.body;
  const info = db.prepare('INSERT INTO classes (code,name,dept_id,duration,preferred) VALUES (?,?,?,?,?)')
    .run(code,name,dept_id,duration,JSON.stringify(preferred||[]));
  res.json({ ok:true, id: info.lastInsertRowid });
});

module.exports = router;
