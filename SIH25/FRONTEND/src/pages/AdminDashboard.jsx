import React, { useEffect, useState } from 'react';
import api from '../api';

export default function AdminDashboard({ user, logout }){
  const [classes, setClasses] = useState([]);
  const [grid, setGrid] = useState(null);

  useEffect(()=> { fetchClasses() }, []);
  async function fetchClasses(){ const res = await api.classes.list(); setClasses(res.data || []); }

  async function generate(){
    const payload = { days:['Mon','Tue','Wed','Thu','Fri'], shifts:['morning','evening'], slotsPerShift:4 };
    const res = await api.schedule.generate(payload);
    setGrid(res.data.grid);
  }

  return (
    <div className="page">
      <header className="topbar"><h2>Admin Dept Dashboard</h2><div>{user?.display_name} <button onClick={logout}>Logout</button></div></header>
      <div className="container">
        <section className="card">
          <h3>Classes</h3>
          <ul>{classes.map(c=> <li key={c.id}>{c.code} — {c.name}</li>)}</ul>
        </section>

        <section className="card">
          <h3>Scheduler</h3>
          <button onClick={generate}>Auto-generate Timetable</button>
          {grid && <div style={{overflow:'auto', marginTop:10}}>
            <table className="timetable"><thead><tr><th>Day/Shift</th>
              {Array.from({length:4}).map((_,i)=><th key={i}>Slot {i+1}</th>)}
            </tr></thead>
            <tbody>
              {Object.keys(grid).map(day => grid[day].map((shiftArr,sidx)=>(
                <tr key={day+'-'+sidx}><td>{day} — {sidx===0?'Morning':'Evening'}</td>
                  {shiftArr.map((cell, idx) => <td key={idx}>{cell?cell.name:'—'}</td>)}
                </tr>
              )))}
            </tbody></table>
          </div>}
        </section>
      </div>
    </div>
  );
}
