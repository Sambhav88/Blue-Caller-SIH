import React from 'react';
import { Container, Card, Row, Col, Button } from 'react-bootstrap';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import ServiceListing from './ServiceListing';
import CustomerBookings from './CustomerBookings';

const CustomerHome = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Welcome, {user?.firstName}!</h2>
      
      <Row className="g-4">
        <Col lg={8}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <Row className="g-3">
                <Col md={6}>
                  <Card className="text-center h-100 dashboard-stat-card">
                    <Card.Body>
                      <div style={{ fontSize: '3rem' }} className="stat-icon">🔧</div>
                      <h6>Book a Service</h6>
                      <p className="text-muted">Find and book skilled workers</p>
                      <Button variant="primary" onClick={() => navigate('/customer/services')}>Book Now</Button>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={6}>
                  <Card className="text-center h-100 dashboard-stat-card">
                    <Card.Body>
                      <div style={{ fontSize: '3rem' }} className="stat-icon">📋</div>
                      <h6>My Bookings</h6>
                      <p className="text-muted">View your booking history</p>
                      <Button variant="outline-primary" onClick={() => navigate('/customer/bookings')}>View Bookings</Button>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="dashboard-stat-card">
            <Card.Header>
              <h5 className="mb-0">Available Services</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <span style={{ fontSize: '1.5rem' }} className="me-3">🔧</span>
                <div>
                  <strong>Plumbing</strong>
                  <div className="text-muted small">Professional plumbing services</div>
                </div>
              </div>
              <div className="d-flex align-items-center mb-3">
                <span style={{ fontSize: '1.5rem' }} className="me-3">⚡</span>
                <div>
                  <strong>Electrical</strong>
                  <div className="text-muted small">Licensed electrical services</div>
                </div>
              </div>
              <div className="d-flex align-items-center mb-3">
                <span style={{ fontSize: '1.5rem' }} className="me-3">🔨</span>
                <div>
                  <strong>Carpentry</strong>
                  <div className="text-muted small">Custom woodwork services</div>
                </div>
              </div>
              <Button variant="outline-primary" size="sm" className="w-100" onClick={() => navigate('/customer/services')}>
                View All Services
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Card className="dashboard-stat-card">
            <Card.Header>
              <h5 className="mb-0">Recent Activity</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted">No recent bookings. Start by booking your first service!</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

const CustomerDashboard = () => {
  return (
    <Routes>
      <Route path="/" element={<CustomerHome />} />
      <Route path="/services" element={<ServiceListing />} />
      <Route path="/bookings" element={<CustomerBookings />} />
    </Routes>
  );
};

export default CustomerDashboard;