import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

export default function RegisterPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', rollNo: '', phone: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    api.get(`/events/${id}`)
      .then(res => setEvent(res.data))
      .catch(() => navigate('/'));
  }, [id, navigate]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      await api.post(`/events/${id}/register`, form);
      setDone(true);
      setStatus({ type: 'success', message: 'Registration successful! See you at the event.' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.response?.data?.message || 'Something went wrong. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!event) return <div className="loading">⏳ Loading...</div>;

  return (
    <div className="container" style={{ maxWidth: '600px' }}>
      <Link to={`/events/${id}`} className="btn btn-outline btn-sm" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
        ← Back to Event
      </Link>

      <div className="form-card">
        <h2>Register for: {event.title}</h2>
        <p style={{ color: '#888', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          📅 {new Date(event.date).toLocaleDateString('en-IN', { dateStyle: 'long' })} &nbsp;|&nbsp; 📍 {event.venue}
        </p>

        {status.message && (
          <div className={`alert alert-${status.type}`}>{status.message}</div>
        )}

        {done ? (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <button className="btn btn-outline" onClick={() => navigate('/')}>← Back to Events</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@college.edu" />
              </div>
              <div className="form-group">
                <label>Roll Number *</label>
                <input name="rollNo" value={form.rollNo} onChange={handleChange} required placeholder="e.g. 22CS001" />
              </div>
            </div>
            <div className="form-group">
              <label>Phone (optional)</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
            </div>

            <button className="btn btn-primary btn-full" type="submit" disabled={submitting}>
              {submitting ? 'Registering...' : 'Confirm Registration'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
