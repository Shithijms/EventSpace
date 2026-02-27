import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

export default function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/events/${id}`)
      .then(r => setEvent(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!event) return <div className="empty">Event not found.</div>;

  const full = event.registeredCount >= event.totalSeats;
  const pct = Math.min((event.registeredCount / event.totalSeats) * 100, 100);

  return (
    <div className="detail-card">
      <span className={`badge ${full ? 'full' : ''}`}>{event.category}</span>
      <h1>{event.title}</h1>
      <p style={{ marginTop: '0.8rem', lineHeight: 1.7 }}>{event.description}</p>

      <div className="detail-meta">
        <span>📍 {event.venue}</span>
        <span>🗓️ {new Date(event.date).toLocaleDateString('en-IN', { dateStyle: 'full' })}</span>
        <span>🕐 {new Date(event.date).toLocaleTimeString('en-IN', { timeStyle: 'short' })}</span>
        <span>🪑 {event.totalSeats} total seats</span>
      </div>

      <div style={{ margin: '1rem 0' }}>
        <small>{event.registeredCount}/{event.totalSeats} registered</small>
        <div className="seat-bar" style={{ marginTop: 6 }}>
          <div className={`seat-fill ${full ? 'full' : ''}`} style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
        {full ? (
          <span className="btn btn-danger" style={{ cursor: 'not-allowed' }}>Event Full</span>
        ) : (
          <Link to={`/events/${id}/register`} className="btn btn-primary">Register Now</Link>
        )}
        <Link to="/" className="btn btn-secondary">← Back</Link>
      </div>
    </div>
  );
}
