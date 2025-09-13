import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Row, 
  Col, 
  Card, 
  Table, 
  Button, 
  Badge, 
  Modal,
  Form,
  Alert,
  Spinner,
  Tabs,
  Tab,
  ProgressBar
} from 'react-bootstrap';
import { customerAPI } from '../../services/api';

const CustomerBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('ONLINE');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const response = await customerAPI.getBookings();
      setBookings(response.data);
    } catch (err) {
      setError('Failed to load bookings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      await customerAPI.makePayment(selectedBooking.id, paymentMethod);
      setSuccess('Payment processed successfully!');
      setShowPaymentModal(false);
      loadBookings(); // Refresh bookings
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed');
    }
  };

  const handleRating = async (e) => {
    e.preventDefault();
    try {
      await customerAPI.rateBooking(selectedBooking.id, rating, review);
      setSuccess('Rating submitted successfully!');
      setShowRatingModal(false);
      loadBookings(); // Refresh bookings
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating');
    }
  };

  const getStatusBadgeVariant = (status) => {
    const variants = {
      'PENDING': 'warning',
      'ACCEPTED': 'info',
      'IN_PROGRESS': 'primary',
      'COMPLETED': 'success',
      'CANCELLED': 'danger',
      'REJECTED': 'danger'
    };
    return variants[status] || 'secondary';
  };

  const getPaymentStatusBadgeVariant = (status) => {
    const variants = {
      'PENDING': 'warning',
      'PAID': 'success',
      'FAILED': 'danger',
      'REFUNDED': 'info'
    };
    return variants[status] || 'secondary';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return amount ? `₹${amount.toFixed(2)}` : '₹0.00';
  };

  const getBookingsByStatus = () => {
    const groupedBookings = {
      all: bookings,
      pending: bookings.filter(b => ['PENDING', 'ACCEPTED'].includes(b.status)),
      inProgress: bookings.filter(b => b.status === 'IN_PROGRESS'),
      completed: bookings.filter(b => b.status === 'COMPLETED'),
      cancelled: bookings.filter(b => ['CANCELLED', 'REJECTED'].includes(b.status))
    };
    return groupedBookings[activeTab] || [];
  };

  const getStatusIcon = (status) => {
    const icons = {
      'PENDING': '⏳',
      'ACCEPTED': '✅',
      'IN_PROGRESS': '🔄',
      'COMPLETED': '✅',
      'CANCELLED': '❌',
      'REJECTED': '❌'
    };
    return icons[status] || '📋';
  };

  const getProgressPercentage = (status) => {
    const progress = {
      'PENDING': 25,
      'ACCEPTED': 50,
      'IN_PROGRESS': 75,
      'COMPLETED': 100,
      'CANCELLED': 0,
      'REJECTED': 0
    };
    return progress[status] || 0;
  };

  const BookingCard = ({ booking }) => (
    <Card className="mb-3 shadow-sm booking-card fade-in-up">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <div>
          <h6 className="mb-0">
            {getStatusIcon(booking.status)} {booking.service?.name || 'Service'}
          </h6>
          <small className="text-muted">
            Booking #{booking.id} • {formatDate(booking.createdAt)}
          </small>
        </div>
        <div className="text-end">
          <Badge bg={getStatusBadgeVariant(booking.status)} className="mb-1">
            {booking.status}
          </Badge>
          <br />
          <Badge bg={getPaymentStatusBadgeVariant(booking.paymentStatus)}>
            {booking.paymentStatus || 'PENDING'}
          </Badge>
        </div>
      </Card.Header>
      
      <Card.Body>
        <Row>
          <Col md={8}>
            <div className="mb-2">
              <strong>Worker:</strong> {booking.worker ? 
                `${booking.worker.firstName} ${booking.worker.lastName}` : 
                'Not assigned yet'
              }
            </div>
            <div className="mb-2">
              <strong>Description:</strong> {booking.description || 'No description'}
            </div>
            <div className="mb-2">
              <strong>Address:</strong> {booking.customerAddress}
            </div>
            <div className="mb-2">
              <strong>Scheduled:</strong> {formatDate(booking.scheduledAt)}
            </div>
            {booking.completedAt && (
              <div className="mb-2">
                <strong>Completed:</strong> {formatDate(booking.completedAt)}
              </div>
            )}
          </Col>
          
          <Col md={4} className="text-end">
            <h5 className="text-primary mb-3">
              {formatCurrency(booking.amount)}
            </h5>
            
            {/* Progress Bar */}
            <div className="mb-3">
              <small className="text-muted">Progress</small>
              <ProgressBar 
                now={getProgressPercentage(booking.status)} 
                variant={getStatusBadgeVariant(booking.status)}
                style={{ height: '8px' }}
              />
            </div>
            
            {/* Action Buttons */}
            <div className="d-grid gap-2">
              {booking.status === 'COMPLETED' && booking.paymentStatus === 'PENDING' && (
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => {
                    setSelectedBooking(booking);
                    setShowPaymentModal(true);
                  }}
                >
                  Make Payment
                </Button>
              )}
              
              {booking.status === 'COMPLETED' && 
               booking.paymentStatus === 'PAID' && 
               !booking.customerRating && (
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => {
                    setSelectedBooking(booking);
                    setShowRatingModal(true);
                  }}
                >
                  Rate Service
                </Button>
              )}
              
              {booking.customerRating && (
                <div className="text-center">
                  <small className="text-muted">Your Rating</small>
                  <div>{'⭐'.repeat(booking.customerRating)}</div>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );

  const filteredBookings = getBookingsByStatus();

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>My Bookings</h2>
        <Badge bg="info" style={{ fontSize: '1rem' }}>
          {bookings.length} total bookings
        </Badge>
      </div>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
      {success && <Alert variant="success" className="mb-4">{success}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading bookings...</p>
        </div>
      ) : (
        <>
          {/* Tabs for filtering */}
          <Tabs 
            activeKey={activeTab} 
            onSelect={(k) => setActiveTab(k)} 
            className="mb-4"
          >
            <Tab eventKey="all" title={`All (${bookings.length})`} />
            <Tab 
              eventKey="pending" 
              title={`Pending (${bookings.filter(b => ['PENDING', 'ACCEPTED'].includes(b.status)).length})`} 
            />
            <Tab 
              eventKey="inProgress" 
              title={`In Progress (${bookings.filter(b => b.status === 'IN_PROGRESS').length})`} 
            />
            <Tab 
              eventKey="completed" 
              title={`Completed (${bookings.filter(b => b.status === 'COMPLETED').length})`} 
            />
            <Tab 
              eventKey="cancelled" 
              title={`Cancelled (${bookings.filter(b => ['CANCELLED', 'REJECTED'].includes(b.status)).length})`} 
            />
          </Tabs>

          {/* Bookings List */}
          {filteredBookings.length > 0 ? (
            filteredBookings.map(booking => (
              <BookingCard key={booking.id} booking={booking} />
            ))
          ) : (
            <div className="text-center py-5">
              <div style={{ fontSize: '4rem' }}>📋</div>
              <h4 className="mt-3">No bookings found</h4>
              <p className="text-muted">
                {activeTab === 'all' 
                  ? "You haven't made any bookings yet. Start by booking a service!" 
                  : `No ${activeTab} bookings at the moment.`
                }
              </p>
            </div>
          )}
        </>
      )}

      {/* Payment Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Make Payment</Modal.Title>
        </Modal.Header>
        
        <Form onSubmit={handlePayment}>
          <Modal.Body>
            {selectedBooking && (
              <>
                <div className="mb-3">
                  <h6>Booking Details</h6>
                  <p className="text-muted">
                    Service: {selectedBooking.service?.name}<br />
                    Worker: {selectedBooking.worker?.firstName} {selectedBooking.worker?.lastName}<br />
                    Amount: <strong>{formatCurrency(selectedBooking.amount)}</strong>
                  </p>
                </div>
                
                <Form.Group className="mb-3">
                  <Form.Label>Payment Method</Form.Label>
                  <Form.Select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    required
                  >
                    <option value="ONLINE">Online Payment</option>
                    <option value="UPI">UPI Payment</option>
                    <option value="CASH">Cash Payment</option>
                  </Form.Select>
                </Form.Group>
              </>
            )}
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowPaymentModal(false)}>
              Cancel
            </Button>
            <Button variant="success" type="submit">
              Process Payment
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Rating Modal */}
      <Modal show={showRatingModal} onHide={() => setShowRatingModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Rate Your Service</Modal.Title>
        </Modal.Header>
        
        <Form onSubmit={handleRating}>
          <Modal.Body>
            {selectedBooking && (
              <>
                <div className="mb-3">
                  <h6>Service Details</h6>
                  <p className="text-muted">
                    Service: {selectedBooking.service?.name}<br />
                    Worker: {selectedBooking.worker?.firstName} {selectedBooking.worker?.lastName}
                  </p>
                </div>
                
                <Form.Group className="mb-3">
                  <Form.Label>Rating (1-5 stars)</Form.Label>
                  <Form.Select
                    value={rating}
                    onChange={(e) => setRating(parseInt(e.target.value))}
                    required
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                    <option value={4}>⭐⭐⭐⭐ Good</option>
                    <option value={3}>⭐⭐⭐ Average</option>
                    <option value={2}>⭐⭐ Poor</option>
                    <option value={1}>⭐ Very Poor</option>
                  </Form.Select>
                </Form.Group>
                
                <Form.Group className="mb-3">
                  <Form.Label>Review (Optional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Share your experience..."
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                  />
                </Form.Group>
              </>
            )}
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowRatingModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Submit Rating
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default CustomerBookings;