import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Register() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', rollNo: '', phone: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get(`/events/${id}`).then(r => setEvent(r.data)).catch(console.error);
  }, [id]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await api.post(`/registrations/${id}`, form);
      setStatus({ type: 'success', msg: '🎉 Registration successful! See you at the event.' });
      setTimeout(() => navigate('/'), 2500);
    } catch (err) {
      setStatus({ type: 'error', msg: err.response?.data?.message || 'Registration failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h2>Register{event ? ` — ${event.title}` : ''}</h2>

      {status && <div className={`alert alert-${status.type}`}>{status.msg}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name *</label>
          <input name="name" required value={form.name} onChange={handleChange} placeholder="John Doe" />
        </div>
        <div className="form-group">
          <label>College Email *</label>
          <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="john@college.edu" />
        </div>
        <div className="form-group">
          <label>Roll Number *</label>
          <input name="rollNo" required value={form.rollNo} onChange={handleChange} placeholder="21CS001" />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
          {loading ? 'Submitting...' : 'Confirm Registration'}
        </button>
      </form>
    </div>
  );
}
