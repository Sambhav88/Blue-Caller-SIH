import React from 'react';
import { Nav } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';

const AdminSidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/admin' && location.pathname === '/admin') return true;
    return location.pathname.startsWith(path) && path !== '/admin';
  };

  return (
    <div className="sidebar">
      <Nav className="flex-column">
        <Nav.Link 
          href="/admin" 
          className={isActive('/admin') ? 'active' : ''}
        >
          📊 Dashboard
        </Nav.Link>
        <Nav.Link 
          href="/admin/users" 
          className={isActive('/admin/users') ? 'active' : ''}
        >
          👥 Users
        </Nav.Link>
        <Nav.Link 
          href="/admin/services" 
          className={isActive('/admin/services') ? 'active' : ''}
        >
          🔧 Services
        </Nav.Link>
        <Nav.Link 
          href="/admin/reports" 
          className={isActive('/admin/reports') ? 'active' : ''}
        >
          📈 Reports
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default AdminSidebar;