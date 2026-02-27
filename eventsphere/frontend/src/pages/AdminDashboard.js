import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regLoading, setRegLoading] = useState(false);
  const navigate = useNavigate();

  const fetchEvents = () => {
    setLoading(true);
    api.get('/admin/events')
      .then(r => setEvents(r.data))
      .catch(err => {
        if (err.response?.status === 401) navigate('/admin/login');
      })
      .finally(() => setLoading(false));
  };

  useEffect(fetchEvents, []);

  const viewRegistrations = async (event) => {
    setSelectedEvent(event);
    setRegLoading(true);
    setRegistrations([]);
    try {
      const res = await api.get(`/admin/events/${event._id}/registrations`);
      setRegistrations(res.data);
    } finally {
      setRegLoading(false);
    }
  };

  const deactivate = async (id) => {
    if (!window.confirm('Deactivate this event? Students will no longer be able to register.')) return;
    await api.delete(`/admin/events/${id}`);
    fetchEvents();
    if (selectedEvent?._id === id) setSelectedEvent(null);
  };

  // Stats
  const totalEvents = events.length;
  const activeEvents = events.filter(e => e.isActive).length;
  const totalRegistrations = events.reduce((sum, e) => sum + e.registeredCount, 0);

  if (loading) return <div className="loading"> Loading dashboard...</div>;

  return (
    <div>
      {/* ── Admin Header ── */}
      <div className="admin-header">
        <div>
          <h1> Admin Dashboard</h1>
          <p>Manage campus events and view registrations</p>
        </div>
        <Link to="/admin/events/new" className="btn btn-primary">+ Create New Event</Link>
      </div>

      {/* ── Stats Row ── */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-num">{totalEvents}</div>
          <div className="stat-label">Total Events</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{activeEvents}</div>
          <div className="stat-label">Active Events</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{totalRegistrations}</div>
          <div className="stat-label">Total Registrations</div>
        </div>
      </div>

      {/* ── Events Table ── */}
      <div className="section-card">
        <h2> All Events</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Venue</th>
                <th>Category</th>
                <th>Registrations</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map(ev => {
                const pct = Math.min((ev.registeredCount / ev.totalSeats) * 100, 100);
                return (
                  <tr key={ev._id} className={selectedEvent?._id === ev._id ? 'row-selected' : ''}>
                    <td><strong>{ev.title}</strong></td>
                    <td>{new Date(ev.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</td>
                    <td>{ev.venue}</td>
                    <td><span className={`badge cat-${ev.category}`}>{ev.category}</span></td>
                    <td>
                      <div style={{ minWidth: 120 }}>
                        <small>{ev.registeredCount}/{ev.totalSeats}</small>
                        <div className="seat-bar" style={{ marginTop: 4 }}>
                          <div className={`seat-fill ${pct >= 100 ? 'full' : pct > 75 ? 'warn' : ''}`}
                            style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${ev.isActive ? 'badge-active' : 'badge-inactive'}`}>
                        {ev.isActive ? '● Active' : '○ Inactive'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <button
                          className={`btn btn-sm ${selectedEvent?._id === ev._id ? 'btn-primary' : 'btn-secondary'}`}
                          onClick={() => viewRegistrations(ev)}
                        >
                          👥 View List
                        </button>
                        <Link to={`/admin/events/${ev._id}/edit`} className="btn btn-secondary btn-sm">
                          ✏️ Edit
                        </Link>
                        {ev.isActive && (
                          <button className="btn btn-danger btn-sm" onClick={() => deactivate(ev._id)}>
                            Deactivate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Registrations Panel ── */}
      {selectedEvent && (
        <div className="section-card" style={{ marginTop: '1.5rem' }}>
          <div className="reg-header">
            <div>
              <h2>👥 Registered Students</h2>
              <p style={{ color: '#555', fontSize: '0.9rem' }}>
                Event: <strong>{selectedEvent.title}</strong> &nbsp;|&nbsp;
                {registrations.length} student{registrations.length !== 1 ? 's' : ''} registered
              </p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setSelectedEvent(null)}>
              ✕ Close
            </button>
          </div>

          {regLoading ? (
            <div className="loading" style={{ padding: '2rem' }}>Loading registrations...</div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Roll Number</th>
                    <th>Phone</th>
                    <th>Registered At</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', color: '#aaa', padding: '2rem' }}>
                        No students have registered for this event yet.
                      </td>
                    </tr>
                  ) : registrations.map((r, i) => (
                    <tr key={r._id}>
                      <td style={{ color: '#888' }}>{i + 1}</td>
                      <td><strong>{r.name}</strong></td>
                      <td>{r.email}</td>
                      <td><code style={{ background: '#f0f0f0', padding: '2px 6px', borderRadius: 4 }}>{r.rollNo}</code></td>
                      <td>{r.phone || '—'}</td>
                      <td style={{ color: '#666', fontSize: '0.85rem' }}>
                        {new Date(r.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
