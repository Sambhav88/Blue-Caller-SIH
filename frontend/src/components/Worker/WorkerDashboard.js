import React, { useState, useEffect } from 'react';
import { Container, Card, Row, Col, Button, Badge, Table } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';
import { workerAPI } from '../../services/api';

const WorkerDashboard = () => {
  const { user } = useAuth();
  const [wallet, setWallet] = useState(null);
  const [nearbyJobs, setNearbyJobs] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [walletResponse, jobsResponse] = await Promise.all([
        workerAPI.getWallet(),
        workerAPI.getNearbyBookings()
      ]);
      setWallet(walletResponse.data);
      setNearbyJobs(jobsResponse.data);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    }
  };

  const formatCurrency = (amount) => {
    return amount ? `₹${amount.toFixed(2)}` : '₹0.00';
  };

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Welcome, {user?.firstName}!</h2>
      
      <Row className="g-4">
        <Col lg={8}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Available Jobs Near You</h5>
            </Card.Header>
            <Card.Body>
              {nearbyJobs.length > 0 ? (
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Service</th>
                      <th>Customer</th>
                      <th>Location</th>
                      <th>Amount</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nearbyJobs.slice(0, 5).map(job => (
                      <tr key={job.id}>
                        <td>{job.serviceName}</td>
                        <td>{job.customerName}</td>
                        <td>{job.customerAddress}</td>
                        <td>{formatCurrency(job.amount)}</td>
                        <td>
                          <Button size="sm" variant="success">
                            Accept
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted">No jobs available nearby at the moment.</p>
              )}
              <Button variant="outline-primary" className="w-100 mt-3">
                View All Available Jobs
              </Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="mb-4">
            <Card.Header>
              <h5 className="mb-0">Wallet Summary</h5>
            </Card.Header>
            <Card.Body>
              <Row className="text-center">
                <Col>
                  <h4 className="text-success">{formatCurrency(wallet?.balance)}</h4>
                  <small className="text-muted">Available Balance</small>
                </Col>
              </Row>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Total Earnings:</span>
                <span className="text-success">{formatCurrency(wallet?.totalEarnings)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Total Commissions:</span>
                <span className="text-warning">{formatCurrency(wallet?.totalCommissions)}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span>Pending Commissions:</span>
                <span className="text-danger">{formatCurrency(wallet?.pendingCommissions)}</span>
              </div>
            </Card.Body>
          </Card>

          <Card>
            <Card.Header>
              <h5 className="mb-0">Quick Stats</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-2">
                <span>Rating:</span>
                <span>
                  ⭐ {user?.rating?.toFixed(1) || 'N/A'}
                  {user?.totalRatings > 0 && ` (${user.totalRatings})`}
                </span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Status:</span>
                <Badge bg={user?.isActive ? 'success' : 'danger'}>
                  {user?.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              <div className="d-flex justify-content-between">
                <span>Available Jobs:</span>
                <span className="text-primary">{nearbyJobs.length}</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Recent Jobs</h5>
            </Card.Header>
            <Card.Body>
              <p className="text-muted">No recent jobs. Accept nearby jobs to get started!</p>
              <Button variant="outline-primary">View All My Jobs</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default WorkerDashboard;