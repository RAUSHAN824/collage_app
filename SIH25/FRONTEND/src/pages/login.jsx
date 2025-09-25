import React, { useState } from 'react';
import api from '../api';

export default function Login({ onLogin }){
  const [role, setRole] = useState('student');
  const [username, setUsername] = useState('');
  const [passcode, setPasscode] = useState('');
  const [msg, setMsg] = useState('');

  async function submit(e){
    e.preventDefault();
    setMsg('Logging in...');
    try{
      const res = await api.login({ username, passcode });
      if (res.data && res.data.ok) {
        onLogin(res.data.user);
      } else setMsg('Login failed');
    } catch(err){
      setMsg('Invalid credentials');
    }
  }

  return (
    <div className="page">
      <div className="card">
        <h2>Login</h2>
        <div className="role-switch">
          <button className={role==='student'?'active':''} onClick={()=>setRole('student')}>Student</button>
          <button className={role==='parent'?'active':''} onClick={()=>setRole('parent')}>Parent</button>
          <button className={role==='faculty'?'active':''} onClick={()=>setRole('faculty')}>Faculty</button>
          <button className={role==='admin'?'active':''} onClick={()=>setRole('admin')}>Admin Dept</button>
        </div>

        <form onSubmit={submit}>
          <input placeholder={role==='student'?'USN / username':'Username'} value={username} onChange={e=>setUsername(e.target.value)} required />
          <input type="password" placeholder="Passcode" value={passcode} onChange={e=>setPasscode(e.target.value)} required />
          <button type="submit">Login</button>
        </form>
        <div className="muted">{msg}</div>
        <div className="muted">(Use seeded accounts: admin/admin123, f001/fac123, USN001/stud123, USN001_parent/parent123)</div>
      </div>
    </div>
  )
}
