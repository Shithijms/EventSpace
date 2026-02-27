import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminApi } from '../../api/axios';

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => {
    adminApi.get('/admin/events')
      .then(res => setEvents(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Deactivate "${title}"?`)) return;
    await adminApi.delete(`/admin/events/${id}`);
    load();
  };

  return (
    <div className="admin-layout">
      <nav className="admin-sidebar">
        <Link to="/admin" className="active">📋 All Events</Link>
        <Link to="/admin/events/new">➕ New Event</Link>
        <Link to="/">🌐 Public View</Link>
      </nav>
      <div className="admin-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '1.5rem' }}>Manage Events</h1>
          <Link to="/admin/events/new" className="btn btn-primary">+ New Event</Link>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : events.length === 0 ? (
          <div className="empty-state"><h3>No events yet</h3><p>Create your first event</p></div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Venue</th>
                  <th>Seats</th>
                  <th>Registered</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map(e => (
                  <tr key={e._id}>
                    <td><strong>{e.title}</strong></td>
                    <td><span className="badge badge-blue">{e.category}</span></td>
                    <td>{new Date(e.date).toLocaleDateString('en-IN')}</td>
                    <td>{e.venue}</td>
                    <td>{e.totalSeats}</td>
                    <td>
                      <span className={`badge ${e.registeredCount >= e.totalSeats ? 'badge-green' : 'badge-purple'}`}>
                        {e.registeredCount}
                      </span>
                    </td>
                    <td style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => navigate(`/admin/events/${e._id}/edit`)}>Edit</button>
                      <button className="btn btn-outline btn-sm" onClick={() => navigate(`/admin/events/${e._id}/registrations`)}>Regs</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e._id, e.title)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
