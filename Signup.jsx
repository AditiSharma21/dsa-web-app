import React, { useState, useContext } from 'react';
import { api } from '../api';
import { UserContext } from '../context/UserContext';

export default function Signup(){
  const { setUser } = useContext(UserContext);
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/signup', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      alert('Signed up');
    } catch (err) {
      alert(err?.response?.data?.message || 'Signup failed');
    }
  };
  return (
    <form onSubmit={onSubmit} className="card">
      <h3>Sign up</h3>
      <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required/>
      <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} type="email" required/>
      <input placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} type="password" required/>
      <button type="submit">Signup</button>
    </form>
  );
}
