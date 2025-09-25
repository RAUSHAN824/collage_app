const express = require('express');
const router = express.Router();
const db = require('../db');

// list
router.get('/', (req,res)=>{
  const rows = db.prepare('SELECT * FROM faculty').all();
  res.json(rows);
});

// add faculty (admin)
router.post('/', (req,res)=>{
  const { fid, name, dept_id } = req.body;
  const info = db.prepare('INSERT INTO faculty (fid,name,dept_id) VALUES (?,?,?)').run(fid,name,dept_id);
  res.json({ ok:true, id: info.lastInsertRowid });
});

module.exports = router;
