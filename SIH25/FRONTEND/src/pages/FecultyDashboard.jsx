import React, { useEffect, useState } from 'react';
import api from '../api';

export default function FacultyDashboard({ user, logout }){
  const [classes, setClasses] = useState([]);
  const [date, setDate] = useState( new Date().toISOString().slice(0,10) );
  const [selectedClass, setSelectedClass] = useState(null);
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);

  useEffect(()=> {
    async function load(){
      const c = await api.classes.list(); setClasses(c.data || []);
      const s = await api.students.list(); setStudents(s.data || []);
    }
    load();
  },[]);

  function startMarking(cls){
    setSelectedClass(cls);
    // prepopulate records (all students for now)
    setRecords((prev)=> (students || []).map(st => ({ student_usn: st.usn, present: 1 })));
  }

  async function submitAttendance(){
    const payload = { class_id: selectedClass.id, date, faculty_id: user.id, records };
    await api.attendance.mark(payload);
    alert('Attendance saved');
  }

  return (
    <div className="page">
      <header className="topbar"><h2>Faculty Dashboard</h2><div>{user?.display_name} <button onClick={logout}>Logout</button></div></header>
      <div className="container">
        <section className="card"><h3>Today&apos;s Classes</h3>
          <ul>{classes.map(c=> <li key={c.id}>{c.code} - {c.name} <button onClick={()=>startMarking(c)}>Mark Attendance</button></li>)}</ul>
        </section>

        {selectedClass && <section className="card">
          <h3>Mark Attendance — {selectedClass.name} ({date})</h3>
          <div>
            <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
          </div>
          <div>
            {records.map((r,i)=> (
              <div key={r.student_usn}>
                <label>{r.student_usn}</label>
                <select value={r.present?1:0} onChange={e => {
                  const v = Number(e.target.value);
                  setRecords(rs => { const cp = [...rs]; cp[i].present = v; return cp; });
                }}>
                  <option value={1}>Present</option>
                  <option value={0}>Absent</option>
                </select>
              </div>
            ))}
          </div>
          <button onClick={submitAttendance}>Submit Attendance</button>
        </section>}
      </div>
    </div>
  );
}
