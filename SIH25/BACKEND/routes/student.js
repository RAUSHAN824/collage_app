const express = require('express');
const router = express.Router();
const db = require('../db');

// get student by usn
router.get('/:usn', (req,res)=>{
  const usn = req.params.usn;
  const s = db.prepare('SELECT * FROM students WHERE usn = ?').get(usn);
  if (!s) return res.status(404).json({ ok:false });
  res.json({ ok:true, student: s });
});

// list students
router.get('/', (req,res)=>{
  const rows = db.prepare('SELECT * FROM students').all();
  res.json(rows);
});

// add student (admin)
router.post('/', (req,res)=>{
  const { usn, name, dept_id, year } = req.body;
  const info = db.prepare('INSERT INTO students (usn,name,dept_id,year) VALUES (?,?,?,?)').run(usn,name,dept_id,year);
  res.json({ ok:true, id: info.lastInsertRowid });
});

module.exports = router;
