import { useEffect, useState, useCallback } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Tabs, Tab, Alert, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import api from '../services/api';

const AdminPanel = () => {
  const [stats, setStats] = useState(null);
  const [pending, setPending] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [statsRes, pendingRes, usersRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/properties/pending'),
        api.get('/admin/users'),
      ]);
      setStats(statsRes.data);
      setPending(pendingRes.data || []);
      setUsers(usersRes.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load administrative data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const review = async (id, status) => {
    try {
      await api.put(`/admin/properties/${id}/review`, { status });
      setActionSuccess(`Property successfully ${status}!`);
      setTimeout(() => setActionSuccess(''), 3000);
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update property status');
    }
  };

  const toggleActive = async (id) => {
    try {
      await api.put(`/admin/users/${id}/toggle-active`);
      setActionSuccess('User status updated successfully.');
      setTimeout(() => setActionSuccess(''), 3000);
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update user status');
    }
  };

  if (loading) {
    return (
      <Container className="text-center py-5 my-5">
        <Spinner animation="border" variant="primary" />
        <p className="text-muted mt-3">Loading administrative console...</p>
      </Container>
    );
  }

  return (
    <div className="py-4">
      <Container>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
          <div>
            <div className="d-flex align-items-center gap-2">
              <h1 className="h2 font-heading mb-0">Admin Moderation Console</h1>
              <Badge bg="danger" className="text-uppercase">Administrator</Badge>
            </div>
            <p className="text-muted mb-0 small">Moderate property submissions, manage user permissions, and track platform metrics.</p>
          </div>
          <Button variant="outline-primary" size="sm" onClick={loadAll}>
            <i className="bi bi-arrow-clockwise me-1"></i> Refresh Data
          </Button>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}
        {actionSuccess && <Alert variant="success">{actionSuccess}</Alert>}

        {/* KPI Metrics */}
        {stats && (
          <Row className="g-3 mb-4">
            <Col sm={6} md={3}>
              <Card className="p-3 border rounded-3 shadow-sm bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small fw-bold text-uppercase">Total Users</span>
                    <h2 className="font-heading text-dark mb-0 mt-1">{stats.userCount}</h2>
                  </div>
                  <div className="category-icon-box bg-primary text-white m-0" style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
                    <i className="bi bi-people-fill"></i>
                  </div>
                </div>
              </Card>
            </Col>

            <Col sm={6} md={3}>
              <Card className="p-3 border rounded-3 shadow-sm bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small fw-bold text-uppercase">Total Properties</span>
                    <h2 className="font-heading text-primary mb-0 mt-1">{stats.propertyCount}</h2>
                  </div>
                  <div className="category-icon-box bg-success text-white m-0" style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
                    <i className="bi bi-houses-fill"></i>
                  </div>
                </div>
              </Card>
            </Col>

            <Col sm={6} md={3}>
              <Card className="p-3 border rounded-3 shadow-sm bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small fw-bold text-uppercase">Pending Approvals</span>
                    <h2 className="font-heading text-warning mb-0 mt-1">{stats.pendingCount}</h2>
                  </div>
                  <div className="category-icon-box bg-warning text-white m-0" style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
                    <i className="bi bi-clock-history"></i>
                  </div>
                </div>
              </Card>
            </Col>

            <Col sm={6} md={3}>
              <Card className="p-3 border rounded-3 shadow-sm bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted small fw-bold text-uppercase">Total Bookings</span>
                    <h2 className="font-heading text-info mb-0 mt-1">{stats.bookingCount}</h2>
                  </div>
                  <div className="category-icon-box bg-info text-white m-0" style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
                    <i className="bi bi-calendar2-check-fill"></i>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        )}

        {/* Tabbed Content */}
        <Card className="border rounded-4 shadow-sm overflow-hidden p-3 p-md-4 bg-white">
          <Tabs defaultActiveKey="pending" className="mb-4">
            {/* 1. PENDING APPROVALS QUEUE */}
            <Tab
              eventKey="pending"
              title={
                <span>
                  <i className="bi bi-inbox-fill me-2 text-warning"></i>
                  Pending Approvals ({pending.length})
                </span>
              }
            >
              {pending.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-patch-check-fill display-4 text-success mb-3 d-block"></i>
                  <h5>Moderation Queue Clear</h5>
                  <p className="text-muted small">All submitted property listings have been reviewed and approved.</p>
                </div>
              ) : (
                <Table responsive hover className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Property Title</th>
                      <th>Owner / Host</th>
                      <th>City</th>
                      <th>Price / mo</th>
                      <th>Type</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pending.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <img
                              src={p.images?.[0] || 'https://placehold.co/80x60?text=House'}
                              alt=""
                              style={{ width: 50, height: 40, objectFit: 'cover', borderRadius: 6 }}
                            />
                            <div>
                              <div className="fw-semibold text-dark">{p.title}</div>
                              <div className="text-muted small">{p.bedrooms} BHK &middot; {p.areaSqft ? `${p.areaSqft} sqft` : 'N/A'}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="fw-bold small">{p.owner?.name || 'Landlord'}</div>
                          <div className="text-muted small">{p.owner?.email}</div>
                        </td>
                        <td>{p.location?.city}</td>
                        <td className="fw-bold text-primary">${p.price?.toLocaleString()}</td>
                        <td><Badge bg="secondary">{p.type}</Badge></td>
                        <td className="text-end">
                          <div className="d-flex justify-content-end gap-2">
                            <Button
                              size="sm"
                              variant="success"
                              onClick={() => review(p._id, 'approved')}
                            >
                              <i className="bi bi-check-lg me-1"></i> Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline-danger"
                              onClick={() => review(p._id, 'rejected')}
                            >
                              <i className="bi bi-x-lg me-1"></i> Reject
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Tab>

            {/* 2. USER MANAGEMENT */}
            <Tab
              eventKey="users"
              title={
                <span>
                  <i className="bi bi-person-lines-fill me-2 text-primary"></i>
                  User Accounts ({users.length})
                </span>
              }
            >
              <Table responsive hover className="align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Account Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: 32, height: 32, fontSize: '0.85rem' }}>
                            {u.name ? u.name.charAt(0).toUpperCase() : 'U'}
                          </div>
                          <span className="fw-semibold">{u.name}</span>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td>{u.phone || '<Not provided>'}</td>
                      <td>
                        <Badge bg={u.role === 'admin' ? 'danger' : 'secondary'} className="text-uppercase">
                          {u.role}
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={u.isActive ? 'success' : 'danger'}>
                          {u.isActive ? 'Active' : 'Suspended'}
                        </Badge>
                      </td>
                      <td className="text-end">
                        <Button
                          size="sm"
                          variant={u.isActive ? 'outline-secondary' : 'outline-success'}
                          onClick={() => toggleActive(u._id)}
                        >
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Tab>
          </Tabs>
        </Card>
      </Container>
    </div>
  );
};

export default AdminPanel;
