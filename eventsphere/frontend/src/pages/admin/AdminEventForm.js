import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { adminApi } from '../../api/axios';

const empty = { title: '', description: '', date: '', venue: '', totalSeats: '', category: 'Technical' };

export default function AdminEventForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      adminApi.get(`/admin/events`).then(res => {
        const event = res.data.find(e => e._id === id);
        if (event) {
          const dateStr = new Date(event.date).toISOString().slice(0, 16);
          setForm({ ...event, date: dateStr });
        }
      });
    }
  }, [id, isEdit]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEdit) {
        await adminApi.put(`/admin/events/${id}`, form);
        setStatus({ type: 'success', message: 'Event updated successfully!' });
      } else {
        await adminApi.post('/admin/events', form);
        setStatus({ type: 'success', message: 'Event created successfully!' });
        setTimeout(() => navigate('/admin'), 1000);
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.response?.data?.message || 'Failed to save event.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-layout">
      <nav className="admin-sidebar">
        <Link to="/admin">📋 All Events</Link>
        <Link to="/admin/events/new" className={!isEdit ? 'active' : ''}>➕ New Event</Link>
        <Link to="/">🌐 Public View</Link>
      </nav>
      <div className="admin-content">
        <div style={{ maxWidth: '680px' }}>
          <h1 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>
            {isEdit ? '✏️ Edit Event' : '➕ Create New Event'}
          </h1>

          {status.message && (
            <div className={`alert alert-${status.type}`}>{status.message}</div>
          )}

          <div className="form-card" style={{ margin: 0 }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Event Title *</label>
                <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. Hackathon 2025" />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} required placeholder="Describe the event..." />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date & Time *</label>
                  <input name="date" type="datetime-local" value={form.date} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Category *</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    {['Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar', 'Other'].map(c =>
                      <option key={c}>{c}</option>
                    )}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Venue *</label>
                  <input name="venue" value={form.venue} onChange={handleChange} required placeholder="e.g. Main Auditorium" />
                </div>
                <div className="form-group">
                  <label>Total Seats *</label>
                  <input name="totalSeats" type="number" min="1" value={form.totalSeats} onChange={handleChange} required placeholder="e.g. 100" />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-primary" type="submit" disabled={submitting}>
                  {submitting ? 'Saving...' : isEdit ? 'Update Event' : 'Create Event'}
                </button>
                <Link to="/admin" className="btn btn-outline">Cancel</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
