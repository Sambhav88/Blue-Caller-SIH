import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Row, 
  Col, 
  Card, 
  Button, 
  Badge, 
  Modal, 
  Form, 
  Alert,
  Spinner,
  InputGroup,
  FormControl
} from 'react-bootstrap';
import { serviceAPI, customerAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const ServiceListing = () => {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [bookingForm, setBookingForm] = useState({
    serviceId: '',
    workerId: '',
    description: '',
    scheduledAt: '',
    customerAddress: user?.address || '',
    customerLatitude: user?.latitude || '',
    customerLongitude: user?.longitude || ''
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = await serviceAPI.getAll();
      setServices(response.data);
    } catch (err) {
      setError('Failed to load services');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadWorkers = async (serviceId) => {
    try {
      const location = {
        latitude: user?.latitude || 0,
        longitude: user?.longitude || 0
      };
      const response = await serviceAPI.getWorkersByService(serviceId, location);
      setWorkers(response.data);
    } catch (err) {
      setError('Failed to load workers');
      console.error(err);
    }
  };

  const handleServiceSelect = async (service) => {
    setSelectedService(service);
    setBookingForm({ ...bookingForm, serviceId: service.id });
    await loadWorkers(service.id);
    setShowBookingModal(true);
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    setError('');

    try {
      const bookingData = {
        ...bookingForm,
        scheduledAt: new Date(bookingForm.scheduledAt).toISOString()
      };
      
      await customerAPI.createBooking(bookingData);
      setSuccess('Booking created successfully!');
      setShowBookingModal(false);
      resetBookingForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking');
    } finally {
      setBookingLoading(false);
    }
  };

  const resetBookingForm = () => {
    setBookingForm({
      serviceId: '',
      workerId: '',
      description: '',
      scheduledAt: '',
      customerAddress: user?.address || '',
      customerLatitude: user?.latitude || '',
      customerLongitude: user?.longitude || ''
    });
    setSelectedService(null);
    setWorkers([]);
  };

  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getServiceIcon = (serviceName) => {
    const icons = {
      'plumbing': '🔧',
      'electrical': '⚡',
      'carpentry': '🔨',
      'painting': '🎨',
      'cleaning': '🧹',
      'appliance': '🔌',
      'gardening': '🌱'
    };
    
    const key = serviceName.toLowerCase();
    return icons[key] || '🛠️';
  };

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Available Services</h2>
        <Badge bg="info" style={{ fontSize: '1rem' }}>
          {filteredServices.length} services available
        </Badge>
      </div>

      {error && <Alert variant="danger" className="mb-4">{error}</Alert>}
      {success && <Alert variant="success" className="mb-4">{success}</Alert>}

      {/* Search Bar */}
      <Row className="mb-4">
        <Col lg={6}>
          <InputGroup>
            <FormControl
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <InputGroup.Text>🔍</InputGroup.Text>
          </InputGroup>
        </Col>
      </Row>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading services...</p>
        </div>
      ) : (
        <Row className="g-4">
          {filteredServices.map(service => (
            <Col lg={4} md={6} key={service.id}>
              <Card className="h-100 shadow-sm service-card">
                <Card.Body className="d-flex flex-column">
                  <div className="text-center mb-3">
                    <div style={{ fontSize: '4rem' }}>
                      {getServiceIcon(service.name)}
                    </div>
                  </div>
                  
                  <Card.Title className="text-center mb-3">
                    {service.name}
                  </Card.Title>
                  
                  <Card.Text className="text-muted text-center flex-grow-1">
                    {service.description}
                  </Card.Text>
                  
                  <div className="text-center mt-3">
                    <Badge 
                      bg={service.isActive ? "success" : "secondary"} 
                      className="mb-3"
                    >
                      {service.isActive ? "Available" : "Unavailable"}
                    </Badge>
                  </div>
                  
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-100"
                    disabled={!service.isActive}
                    onClick={() => handleServiceSelect(service)}
                  >
                    Book Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {filteredServices.length === 0 && !loading && (
        <div className="text-center py-5">
          <div style={{ fontSize: '4rem' }}>🔍</div>
          <h4 className="mt-3">No services found</h4>
          <p className="text-muted">Try adjusting your search terms</p>
        </div>
      )}

      {/* Booking Modal */}
      <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            Book {selectedService?.name} Service
          </Modal.Title>
        </Modal.Header>
        
        <Form onSubmit={handleBookingSubmit}>
          <Modal.Body>
            {error && <Alert variant="danger">{error}</Alert>}
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Select Worker</Form.Label>
                  <Form.Select
                    value={bookingForm.workerId}
                    onChange={(e) => setBookingForm({...bookingForm, workerId: e.target.value})}
                    required
                  >
                    <option value="">Choose a worker...</option>
                    {workers.map(worker => (
                      <option key={worker.id} value={worker.id}>
                        {worker.firstName} {worker.lastName} - ₹{worker.hourlyRate}/hr 
                        {worker.rating && ` (${worker.rating}⭐)`}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Scheduled Date & Time</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    value={bookingForm.scheduledAt}
                    onChange={(e) => setBookingForm({...bookingForm, scheduledAt: e.target.value})}
                    min={new Date().toISOString().slice(0, 16)}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Service Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Describe what you need help with..."
                value={bookingForm.description}
                onChange={(e) => setBookingForm({...bookingForm, description: e.target.value})}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Service Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                placeholder="Enter your complete address..."
                value={bookingForm.customerAddress}
                onChange={(e) => setBookingForm({...bookingForm, customerAddress: e.target.value})}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Latitude</Form.Label>
                  <Form.Control
                    type="number"
                    step="any"
                    placeholder="e.g., 28.6139"
                    value={bookingForm.customerLatitude}
                    onChange={(e) => setBookingForm({...bookingForm, customerLatitude: e.target.value})}
                  />
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Longitude</Form.Label>
                  <Form.Control
                    type="number"
                    step="any"
                    placeholder="e.g., 77.2090"
                    value={bookingForm.customerLongitude}
                    onChange={(e) => setBookingForm({...bookingForm, customerLongitude: e.target.value})}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              type="submit" 
              disabled={bookingLoading || !bookingForm.workerId}
            >
              {bookingLoading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  Creating Booking...
                </>
              ) : (
                'Create Booking'
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default ServiceListing;