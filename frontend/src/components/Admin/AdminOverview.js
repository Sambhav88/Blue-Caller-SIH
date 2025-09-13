import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import { adminAPI } from '../../services/api';

const AdminOverview = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getDashboard();
      setDashboardData(response.data);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  const StatCard = ({ title, value, icon, variant = 'primary' }) => (
    <Card className={`stats-card ${variant} text-white h-100`}>
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h6 className="card-title mb-0">{title}</h6>
            <h3 className="mb-0">{value}</h3>
          </div>
          <div style={{ fontSize: '2rem' }}>
            {icon}
          </div>
        </div>
      </Card.Body>
    </Card>
  );

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      
      <Row className="g-4 mb-5">
        <Col lg={3} md={6}>
          <StatCard
            title="Total Customers"
            value={dashboardData?.totalCustomers || 0}
            icon="👥"
            variant="info"
          />
        </Col>
        <Col lg={3} md={6}>
          <StatCard
            title="Total Workers"
            value={dashboardData?.totalWorkers || 0}
            icon="👷"
            variant="success"
          />
        </Col>
        <Col lg={3} md={6}>
          <StatCard
            title="Active Workers"
            value={dashboardData?.activeWorkers || 0}
            icon="✅"
            variant="warning"
          />
        </Col>
        <Col lg={3} md={6}>
          <StatCard
            title="Total Bookings"
            value={dashboardData?.totalBookings || 0}
            icon="📋"
            variant="danger"
          />
        </Col>
      </Row>

      <Row className="g-4">
        <Col lg={4} md={6}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Monthly Bookings</h5>
            </Card.Header>
            <Card.Body>
              <h3 className="text-primary">{dashboardData?.monthlyBookings || 0}</h3>
              <small className="text-muted">Bookings this month</small>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4} md={6}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Monthly Revenue</h5>
            </Card.Header>
            <Card.Body>
              <h3 className="text-success">₹{dashboardData?.monthlyRevenue?.toFixed(2) || '0.00'}</h3>
              <small className="text-muted">Total revenue this month</small>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4} md={6}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Monthly Commissions</h5>
            </Card.Header>
            <Card.Body>
              <h3 className="text-warning">₹{dashboardData?.monthlyCommissions?.toFixed(2) || '0.00'}</h3>
              <small className="text-muted">Commissions earned this month</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Quick Stats</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <p><strong>Commission Rate:</strong> 20%</p>
                  <p><strong>Platform Status:</strong> <span className="text-success">Active</span></p>
                </Col>
                <Col md={6}>
                  <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>
                  <p><strong>System Status:</strong> <span className="text-success">Operational</span></p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminOverview;