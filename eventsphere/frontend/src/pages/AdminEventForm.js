import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function AdminEventForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '', description: '', date: '', venue: '',
    totalSeats: '', category: 'other'
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get(`/events/${id}`).then(r => {
        const ev = r.data;
        setForm({
          title: ev.title,
          description: ev.description,
          date: ev.date.slice(0, 16), // datetime-local format
          venue: ev.venue,
          totalSeats: ev.totalSeats,
          category: ev.category
        });
      });
    }
  }, [id, isEdit]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      if (isEdit) {
        await api.put(`/admin/events/${id}`, form);
        setStatus({ type: 'success', msg: 'Event updated!' });
      } else {
        await api.post('/admin/events', form);
        setStatus({ type: 'success', msg: 'Event created!' });
      }
      setTimeout(() => navigate('/admin/dashboard'), 1500);
    } catch (err) {
      setStatus({ type: 'error', msg: err.response?.data?.message || 'Error saving event' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <h2>{isEdit ? '✏️ Edit Event' : '➕ Create Event'}</h2>
      {status && <div className={`alert alert-${status.type}`}>{status.msg}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title *</label>
          <input name="title" required value={form.title} onChange={handleChange} placeholder="Tech Symposium 2025" />
        </div>
        <div className="form-group">
          <label>Description *</label>
          <textarea name="description" required value={form.description} onChange={handleChange} placeholder="Describe the event..." />
        </div>
        <div className="form-group">
          <label>Date & Time *</label>
          <input name="date" type="datetime-local" required value={form.date} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Venue *</label>
          <input name="venue" required value={form.venue} onChange={handleChange} placeholder="Main Auditorium" />
        </div>
        <div className="form-group">
          <label>Total Seats *</label>
          <input name="totalSeats" type="number" required min="1" value={form.totalSeats} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="academic">Academic</option>
            <option value="cultural">Cultural</option>
            <option value="sports">Sports</option>
            <option value="technical">Technical</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : isEdit ? 'Update Event' : 'Create Event'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/admin/dashboard')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
