import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Badge, Spinner, Alert, Tabs, Tab } from 'react-bootstrap';
import { adminAPI } from '../../services/api';

const UserManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const [customersResponse, workersResponse] = await Promise.all([
        adminAPI.getCustomers(),
        adminAPI.getWorkers()
      ]);
      setCustomers(customersResponse.data);
      setWorkers(workersResponse.data);
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      await adminAPI.updateUserStatus(userId, !currentStatus);
      await loadUsers(); // Reload data
    } catch (err) {
      setError('Failed to update user status');
      console.error(err);
    }
  };

  const UserTable = ({ users, userType }) => (
    <Table responsive striped hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Address</th>
          {userType === 'worker' && <th>Rating</th>}
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.firstName} {user.lastName}</td>
            <td>{user.email}</td>
            <td>{user.phoneNumber}</td>
            <td>{user.address || 'N/A'}</td>
            {userType === 'worker' && (
              <td>
                ⭐ {user.rating?.toFixed(1) || 'N/A'} 
                {user.totalRatings > 0 && ` (${user.totalRatings})`}
              </td>
            )}
            <td>
              <Badge bg={user.isActive ? 'success' : 'danger'}>
                {user.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </td>
            <td>
              <Button
                size="sm"
                variant={user.isActive ? 'warning' : 'success'}
                onClick={() => toggleUserStatus(user.id, user.isActive)}
              >
                {user.isActive ? 'Deactivate' : 'Activate'}
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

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
      <h2 className="mb-4">User Management</h2>
      
      {error && <Alert variant="danger">{error}</Alert>}

      <Tabs defaultActiveKey="customers" className="mb-3">
        <Tab eventKey="customers" title={`Customers (${customers.length})`}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Customer Management</h5>
            </Card.Header>
            <Card.Body>
              {customers.length > 0 ? (
                <UserTable users={customers} userType="customer" />
              ) : (
                <p className="text-muted">No customers found.</p>
              )}
            </Card.Body>
          </Card>
        </Tab>

        <Tab eventKey="workers" title={`Workers (${workers.length})`}>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Worker Management</h5>
            </Card.Header>
            <Card.Body>
              {workers.length > 0 ? (
                <UserTable users={workers} userType="worker" />
              ) : (
                <p className="text-muted">No workers found.</p>
              )}
            </Card.Body>
          </Card>
        </Tab>
      </Tabs>
    </div>
  );
};

export default UserManagement;