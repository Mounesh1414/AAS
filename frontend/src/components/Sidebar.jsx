import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Menu</h3>
      </div>
      <nav className="sidebar-nav">
        <Link to="/dashboard" className="sidebar-link">
          Dashboard
        </Link>
        <Link to="/mark-attendance" className="sidebar-link">
          Mark Attendance
        </Link>
        <Link to="/attendance-list" className="sidebar-link">
          Attendance List
        </Link>
        {user?.role === 'admin' || user?.role === 'manager' ? (
          <>
            <Link to="/employees" className="sidebar-link">
              Employees
            </Link>
            <Link to="/reports" className="sidebar-link">
              Reports
            </Link>
          </>
        ) : null}
      </nav>
    </aside>
  );
};

export default Sidebar;
