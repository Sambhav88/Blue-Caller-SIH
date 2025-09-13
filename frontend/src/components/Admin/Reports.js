import React, { useState, useEffect } from 'react';
import { 
  Card, Table, Spinner, Alert, Tabs, Tab, Badge,
  Row, Col 
} from 'react-bootstrap';
import { adminAPI } from '../../services/api';

const Reports = () => {
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      setLoading(true);
      const [bookingsResponse, paymentsResponse] = await Promise.all([
        adminAPI.getAllBookings(),
        adminAPI.getAllPayments()
      ]);
      setBookings(bookingsResponse.data);
      setPayments(paymentsResponse.data);
    } catch (err) {
      setError('Failed to load reports');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeVariant = (status) => {
    const variants = {
      'PENDING': 'warning',
      'ACCEPTED': 'info',
      'IN_PROGRESS': 'primary',
      'COMPLETED': 'success',
      'CANCELLED': 'danger',
      'REJECTED': 'danger',
      'PAID': 'success',
      'FAILED': 'danger'
    };
    return variants[status] || 'secondary';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return amount ? `₹${amount.toFixed(2)}` : 'N/A';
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

  return (
    <div>
      <h2 className="mb-4">Reports & Analytics</h2>
      
      {error && <Alert variant="danger">{error}</Alert>}

      {/* Summary Cards */}
      <Row className="mb-4">
        <Col lg={3} md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h4 className="text-primary">{bookings.length}</h4>
              <p className="mb-0">Total Bookings</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h4 className="text-success">
                {bookings.filter(b => b.status === 'COMPLETED').length}
              </h4>
              <p className="mb-0">Completed</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h4 className="text-warning">
                {bookings.filter(b => b.status === 'PENDING').length}
              </h4>
              <p className="mb-0">Pending</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} md={6} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h4 className="text-info">
                {formatCurrency(
                  payments
                    .filter(p => p.status === 'PAID')
                    .reduce((sum, p) => sum + (p.commissionAmount || 0), 0)
                )}
              </h4>
              <p className="mb-0">Total Commission</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Tabs defaultActiveKey="bookings" className="mb-3">
        <Tab eventKey="bookings" title={`Bookings (${bookings.length})`}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">All Bookings</h5>
            </Card.Header>
            <Card.Body>
              {bookings.length > 0 ? (
                <Table responsive striped hover size="sm">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Customer</th>
                      <th>Worker</th>
                      <th>Service</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Payment</th>
                      <th>Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(booking => (
                      <tr key={booking.id}>
                        <td>{booking.id}</td>
                        <td>
                          {booking.customer ? 
                            `${booking.customer.firstName} ${booking.customer.lastName}` : 
                            'N/A'
                          }
                        </td>
                        <td>
                          {booking.worker ? 
                            `${booking.worker.firstName} ${booking.worker.lastName}` : 
                            'Unassigned'
                          }
                        </td>
                        <td>{booking.service?.name || 'N/A'}</td>
                        <td>{formatCurrency(booking.amount)}</td>
                        <td>
                          <Badge bg={getStatusBadgeVariant(booking.status)}>
                            {booking.status}
                          </Badge>
                        </td>
                        <td>
                          <Badge bg={getStatusBadgeVariant(booking.paymentStatus)}>
                            {booking.paymentStatus || 'PENDING'}
                          </Badge>
                        </td>
                        <td>{formatDate(booking.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted">No bookings found.</p>
              )}
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="payments" title={`Payments (${payments.length})`}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">All Payments</h5>
            </Card.Header>
            <Card.Body>
              {payments.length > 0 ? (
                <Table responsive striped hover size="sm">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Booking ID</th>
                      <th>Amount</th>
                      <th>Commission</th>
                      <th>Worker Amount</th>
                      <th>Method</th>
                      <th>Status</th>
                      <th>Transaction ID</th>
                      <th>Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map(payment => (
                      <tr key={payment.id}>
                        <td>{payment.id}</td>
                        <td>{payment.booking?.id || 'N/A'}</td>
                        <td>{formatCurrency(payment.amount)}</td>
                        <td>{formatCurrency(payment.commissionAmount)}</td>
                        <td>{formatCurrency(payment.workerAmount)}</td>
                        <td>{payment.paymentMethod || 'N/A'}</td>
                        <td>
                          <Badge bg={getStatusBadgeVariant(payment.status)}>
                            {payment.status}
                          </Badge>
                        </td>
                        <td>{payment.transactionId || 'N/A'}</td>
                        <td>{formatDate(payment.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-muted">No payments found.</p>
              )}
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </div>
  );
};

export default Reports;