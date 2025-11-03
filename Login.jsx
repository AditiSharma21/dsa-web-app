import React, { useState, useContext } from 'react';
import { api } from '../api';
import { UserContext } from '../context/UserContext';

export default function Login(){
  const { setUser } = useContext(UserContext);
  const [form, setForm] = useState({ email:'', password:'' });
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      alert('Logged in');
    } catch (err) {
      alert(err?.response?.data?.message || 'Login failed');
    }
  };
  return (
    <form onSubmit={onSubmit} className="card">
      <h3>Login</h3>
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
      <input placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} type="password" required/>
      <button type="submit">Login</button>
    </form>
  );
}
