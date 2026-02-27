import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function EventList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');

  useEffect(() => {
    api.get('/events', { params: category ? { category } : {} })
      .then(r => setEvents(r.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category]);

  if (loading) return <div className="loading">⏳ Loading events...</div>;

  return (
    <div>
      {/* ── Student Hero Banner ── */}
      <div className="hero-banner">
        <div className="hero-text">
          <h1>Welcome to EventSphere 🎉</h1>
          <p>Browse upcoming campus events and register with one click. Your college life, organized.</p>
        </div>
      </div>

      <div className="page-header" style={{ marginTop: '1.5rem' }}>
        <h2>📅 Upcoming Events</h2>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="filter-select"
        >
          <option value="">All Categories</option>
          <option value="academic">🎓 Academic</option>
          <option value="cultural">🎭 Cultural</option>
          <option value="sports">⚽ Sports</option>
          <option value="technical">💻 Technical</option>
          <option value="other">📌 Other</option>
        </select>
      </div>

      {events.length === 0 ? (
        <div className="empty">No events found for this category.</div>
      ) : (
        <div className="card-grid">
          {events.map(ev => {
            const full = ev.registeredCount >= ev.totalSeats;
            const pct = Math.min((ev.registeredCount / ev.totalSeats) * 100, 100);
            const daysLeft = Math.ceil((new Date(ev.date) - Date.now()) / (1000 * 60 * 60 * 24));

            return (
              <div className="card" key={ev._id}>
                <div className="card-top">
                  <span className={`badge cat-${ev.category}`}>{categoryIcon(ev.category)} {ev.category}</span>
                  {daysLeft <= 3 && !full && (
                    <span className="badge badge-soon">🔥 Soon</span>
                  )}
                  {full && <span className="badge badge-full">Full</span>}
                </div>

                <h3>{ev.title}</h3>
                <p className="card-desc">{ev.description.slice(0, 110)}...</p>

                <div className="card-meta">
                  <span>📍 {ev.venue}</span>
                  <span>🗓️ {new Date(ev.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span>
                </div>

                <div className="seat-info">
                  <small>{ev.registeredCount} / {ev.totalSeats} registered</small>
                  <div className="seat-bar">
                    <div className={`seat-fill ${full ? 'full' : pct > 75 ? 'warn' : ''}`}
                      style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <Link
                  to={`/events/${ev._id}`}
                  className={`btn ${full ? 'btn-secondary' : 'btn-primary'}`}
                  style={{ marginTop: 'auto' }}
                >
                  {full ? 'View Details' : 'Register →'}
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function categoryIcon(cat) {
  return { academic: '🎓', cultural: '🎭', sports: '⚽', technical: '💻', other: '📌' }[cat] || '📌';
}
