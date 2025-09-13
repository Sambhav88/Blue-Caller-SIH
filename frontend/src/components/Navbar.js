import React from 'react';
import { Navbar as BootstrapNavbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (user?.role === 'ADMIN') return '/admin';
    if (user?.role === 'WORKER') return '/worker';
    if (user?.role === 'CUSTOMER') return '/customer';
    return '/';
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <BootstrapNavbar.Brand as={Link} to={getDashboardLink()}>
          🔧 Blue Collar Services
        </BootstrapNavbar.Brand>
        
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to={getDashboardLink()}>Dashboard</Nav.Link>
            
            {user?.role === 'CUSTOMER' && (
              <>
                <Nav.Link as={Link} to="/customer/services">Services</Nav.Link>
                <Nav.Link as={Link} to="/customer/bookings">My Bookings</Nav.Link>
              </>
            )}
            
            {user?.role === 'WORKER' && (
              <>
                <Nav.Link href="/worker/jobs">Available Jobs</Nav.Link>
                <Nav.Link href="/worker/bookings">My Jobs</Nav.Link>
                <Nav.Link href="/worker/wallet">Wallet</Nav.Link>
              </>
            )}
            
            {user?.role === 'ADMIN' && (
              <>
                <Nav.Link href="/admin/users">Users</Nav.Link>
                <Nav.Link href="/admin/services">Services</Nav.Link>
                <Nav.Link href="/admin/reports">Reports</Nav.Link>
              </>
            )}
          </Nav>
          
          <Nav>
            <NavDropdown 
              title={`${user?.firstName} ${user?.lastName} (${user?.role})`} 
              id="user-dropdown"
            >
              <NavDropdown.Item onClick={handleLogout}>
                Logout
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;