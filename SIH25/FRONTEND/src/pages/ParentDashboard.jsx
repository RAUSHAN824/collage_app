import React, { useEffect, useState } from 'react';
import api from '../api';

export default function ParentDashboard({ user, logout }){
  const [child, setChild] = useState(null);
  useEffect(()=> {
    async function load(){
      if (!user?.meta?.child_usn && user?.username?.includes('_parent')) {
        // for seeded account meta contains child_usn; fallback parse username
      }
      if (user?.meta?.child_usn) {
        const r = await api.students.get(user.meta.child_usn);
        setChild(r.data.student);
      }
    }
    load();
  },[user]);

  return (
    <div className="page">
      <header className="topbar"><h2>Parent Dashboard</h2><div>{user?.display_name} <button onClick={logout}>Logout</button></div></header>
      <div className="container">
        <section className="card">
          <h3>Child</h3>
          <div>USN: {child?.usn}</div>
          <div>Name: {child?.name}</div>
        </section>
        <section className="card"><h3>Attendance Monitoring</h3><div>Attendance view for your child will appear here.</div></section>
        <section className="card"><h3>Exam & Assignments</h3><div>Exam schedule and assignment deadlines</div></section>
      </div>
    </div>
  );
}
