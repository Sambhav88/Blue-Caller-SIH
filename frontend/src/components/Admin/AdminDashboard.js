import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import AdminSidebar from './AdminSidebar';
import AdminOverview from './AdminOverview';
import UserManagement from './UserManagement';
import ServiceManagement from './ServiceManagement';
import Reports from './Reports';

const AdminDashboard = () => {
  return (
    <Container fluid>
      <Row>
        <Col md={3} lg={2} className="px-0">
          <AdminSidebar />
        </Col>
        <Col md={9} lg={10} className="main-content">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/services" element={<ServiceManagement />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;