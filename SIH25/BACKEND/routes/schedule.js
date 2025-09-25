const express = require('express');
const router = express.Router();
const db = require('../db');

// generate schedule (greedy) POST { days, shifts, slotsPerShift }
router.post('/generate', (req,res)=>{
  const { days, shifts, slotsPerShift } = req.body;
  const classes = db.prepare('SELECT * FROM classes').all().map(c=>({...c, preferred: JSON.parse(c.preferred || '[]')}));
  // build grid: grid[day] = [ shift0Array, shift1Array ... ]
  const grid = {};
  for (const d of days) grid[d] = shifts.map(()=>Array(slotsPerShift).fill(null));

  function canPlace(day, shiftIndex, start, dur) {
    const arr = grid[day][shiftIndex];
    if (start + dur > arr.length) return false;
    for (let i = start; i < start+dur; i++) if (arr[i]) return false;
    return true;
  }
  function place(day, shiftIndex, start, cls) {
    for (let i = start; i < start+cls.duration; i++) grid[day][shiftIndex][i] = { classId: cls.id, name: cls.name };
  }

  classes.sort((a,b)=>b.duration - a.duration);
  for (const cls of classes) {
    let placed = false;
    // try preferred
    for (const p of (cls.preferred||[])) {
      const day = p.day, shiftIndex = p.shift||0, slot = p.slot||0;
      if (grid[day] && canPlace(day, shiftIndex, slot, cls.duration)) { place(day, shiftIndex, slot, cls); placed = true; break; }
    }
    if (placed) continue;
    outer: for (const day of days) {
      for (let s = 0; s < shifts.length; s++) {
        for (let slot = 0; slot < slotsPerShift; slot++) {
          if (canPlace(day,s,slot,cls.duration)) { place(day,s,slot,cls); placed = true; break outer; }
        }
      }
    }
  }

  const payload = { grid, days, shifts, slotsPerShift };
  db.prepare('INSERT INTO schedules (data) VALUES (?)').run(JSON.stringify(payload));
  res.json(payload);
});

module.exports = router;
