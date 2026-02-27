import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { adminApi } from '../../api/axios';

export default function AdminRegistrations() {
  const { id } = useParams();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [eventTitle, setEventTitle] = useState('');

  useEffect(() => {
    adminApi.get(`/admin/events/${id}/registrations`)
      .then(res => {
        setRegistrations(res.data);
        if (res.data.length > 0) setEventTitle(res.data[0].eventId?.title || '');
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="admin-layout">
      <nav className="admin-sidebar">
        <Link to="/admin">📋 All Events</Link>
        <Link to="/admin/events/new">➕ New Event</Link>
        <Link to="/">🌐 Public View</Link>
      </nav>
      <div className="admin-content">
        <div style={{ marginBottom: '1.5rem' }}>
          <Link to="/admin" className="btn btn-outline btn-sm">← Back to Events</Link>
        </div>

        <h1 style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>
          Registrations {eventTitle && `— ${eventTitle}`}
        </h1>
        <p style={{ color: '#888', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          {registrations.length} student{registrations.length !== 1 ? 's' : ''} registered
        </p>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : registrations.length === 0 ? (
          <div className="empty-state"><h3>No registrations yet</h3></div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Roll No</th>
                  <th>Phone</th>
                  <th>Registered At</th>
                </tr>
              </thead>
              <tbody>
                {registrations.map((r, i) => (
                  <tr key={r._id}>
                    <td>{i + 1}</td>
                    <td><strong>{r.name}</strong></td>
                    <td>{r.email}</td>
                    <td><span className="badge badge-blue">{r.rollNo}</span></td>
                    <td>{r.phone || '—'}</td>
                    <td>{new Date(r.createdAt).toLocaleString('en-IN')}</td>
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
