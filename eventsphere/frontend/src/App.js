import React from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import EventList from './pages/EventList';
import EventDetail from './pages/EventDetail';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminEventForm from './pages/AdminEventForm';
import './App.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = !!localStorage.getItem('adminToken');
  const isAdminRoute = location.pathname.startsWith('/admin');

  const logout = () => {
    localStorage.removeItem('adminToken');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand"> EventSphere</Link>

      <div className="nav-links">
        {!isAdminRoute && (
          // ── Student nav ──
          <div className="role-pill student-pill">👤 Student Portal</div>
        )}

        {isAdminRoute && (
          // ── Admin nav ──
          <div className="role-pill admin-pill">🔧 Admin Panel</div>
        )}

        {!isAdminRoute && (
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Events</Link>
        )}

        {isAdmin && isAdminRoute ? (
          <>
            <Link to="/admin/dashboard">Dashboard</Link>
            <Link to="/admin/events/new">+ New Event</Link>
            <button onClick={logout} className="btn-logout">Logout</button>
          </>
        ) : (
          !isAdminRoute && <Link to="/admin/login" className="btn-admin-link">Admin Login →</Link>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          {/* ── Student Routes ── */}
          <Route path="/" element={<EventList />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/events/:id/register" element={<Register />} />

          {/* ── Admin Routes ── */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/events/new" element={<AdminEventForm />} />
          <Route path="/admin/events/:id/edit" element={<AdminEventForm />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
