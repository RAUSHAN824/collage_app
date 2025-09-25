const express = require('express');
const router = express.Router();
const db = require('../db');

// mark attendance (faculty)
router.post('/mark', (req,res)=>{
  // { class_id, date, faculty_id, records: [{ student_usn, present: 0/1 }, ...] }
  const { class_id, date, faculty_id, records } = req.body;
  const insert = db.prepare('INSERT INTO attendance (class_id,date,student_usn,present,faculty_id) VALUES (?,?,?,?,?)');
  const txn = db.transaction((recs)=>{
    for (const r of recs) insert.run(class_id, date, r.student_usn, r.present ? 1 : 0, faculty_id);
  });
  txn(records || []);
  res.json({ ok:true });
});

// get student attendance summary
router.get('/student/:usn', (req,res)=>{
  const usn = req.params.usn;
  const rows = db.prepare('SELECT * FROM attendance WHERE student_usn = ?').all(usn);
  res.json(rows);
});

// get attendance for a class and date (faculty view)
router.get('/class/:class_id/:date', (req,res)=>{
  const { class_id, date } = req.params;
  const rows = db.prepare('SELECT * FROM attendance WHERE class_id = ? AND date = ?').all(class_id,date);
  res.json(rows);
});

module.exports = router;
