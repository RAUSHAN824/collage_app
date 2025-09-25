import React, { useEffect, useState } from 'react';
import api from '../api';

export default function StudentDashboard({ user, logout }){
  const [classes, setClasses] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(()=> {
    async function load(){
      const c = await api.classes.list(); setClasses(c.data || []);
      if (user && user.meta && user.meta.usn) {
        const a = await api.attendance.student(user.meta.usn); setAttendance(a.data || []);
      }
    }
    load();
  }, [user]);

  return (
    <div className="page">
      <header className="topbar"><h2>Student Dashboard</h2><div>{user?.display_name} <button onClick={logout}>Logout</button></div></header>
      <div className="container">
        <section className="card">
          <h3>Profile</h3>
          <div>USN: {user?.meta?.usn}</div>
          <div>Name: {user?.display_name}</div>
        </section>

        <section className="card">
          <h3>Timetable (preview)</h3>
          <div>Use Admin Generate Timetable to create schedule.</div>
        </section>

        <section className="card">
          <h3>Attendance</h3>
          <div>Total records: {attendance.length}</div>
        </section>

        <section className="card">
          <h3>Assignments & Exams</h3>
          <div>Coming soon</div>
        </section>

        <section className="card">
          <h3>Faculty & HOD</h3>
          <div>Faculty list and HOD profile will appear here.</div>
        </section>
      </div>
    </div>
  );
}
