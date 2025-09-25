import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import ParentDashboard from './pages/ParentDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import AdminDashboard from './pages/AdminDashboard';

export default function App(){
  const [user, setUser] = useState(()=> {
    try { return JSON.parse(localStorage.getItem('user')) } catch(e){ return null }
  });
  const navigate = useNavigate();

  function handleLogin(u){
    setUser(u);
    localStorage.setItem('user', JSON.stringify(u));
    // redirect by role
    if (u.role === 'student') navigate('/student');
    else if (u.role === 'parent') navigate('/parent');
    else if (u.role === 'faculty') navigate('/faculty');
    else if (u.role === 'admin') navigate('/admin');
  }
  function logout(){
    setUser(null); localStorage.removeItem('user'); navigate('/');
  }

  return (
    <div>
      <Routes>
        <Route path="/" element={<Login onLogin={handleLogin} />} />
        <Route path="/student" element={<StudentDashboard user={user} logout={logout} />} />
        <Route path="/parent" element={<ParentDashboard user={user} logout={logout} />} />
        <Route path="/faculty" element={<FacultyDashboard user={user} logout={logout} />} />
        <Route path="/admin" element={<AdminDashboard user={user} logout={logout} />} />
      </Routes>
    </div>
  )
}
