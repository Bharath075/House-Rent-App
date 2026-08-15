import { useEffect, useState, useCallback } from 'react';
import { Container, Tabs, Tab, Table, Badge, Button, Alert, Spinner, Row, Col, Card } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';

const statusColor = {
  pending: 'warning',
  approved: 'success',
  rejected: 'danger',
  confirmed: 'success',
  cancelled: 'secondary',
};

const Dashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'listings';

  const [myProperties, setMyProperties] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [receivedBookings, setReceivedBookings] = useState([]);
  const [favoriteProperties, setFavoriteProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [propsRes, bookingsRes, receivedRes] = await Promise.all([
        api.get('/properties/mine/list'),
        api.get('/bookings/mine'),
        api.get('/bookings/received'),
      ]);
      setMyProperties(propsRes.data || []);
      setMyBookings(bookingsRes.data || []);
      setReceivedBookings(receivedRes.data || []);

      // Load favorites
      const favIds = JSON.parse(localStorage.getItem('househunt_favorites') || '[]');
      if (favIds.length > 0) {
        // Fetch properties for each id
        const favPromises = favIds.map((id) =>
          api.get(`/properties/${id}`).then((r) => r.data).catch(() => null)
        );
        const favResults = await Promise.all(favPromises);
        setFavoriteProperties(favResults.filter(Boolean));
      } else {
        setFavoriteProperties([]);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const deleteProperty = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this property listing?')) return;
    try {
      await api.delete(`/properties/${id}`);
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete listing');
    }
  };

  const updateBookingStatus = async (id, status) => {
    try {
      await api.put(`/bookings/${id}/status`, { status });
      loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update booking status');
    }
  };

  const handleTabSelect = (k) => {
    setSearchParams({ tab: k });
  };

  if (loading) {
    return (
      <Container className="text-center py-5 my-5">
        <Spinner animation="border" variant="primary" />
        <p className="text-muted mt-3">Loading your dashboard...</p>
      </Container>
    );
  }

  return (
    <div className="py-4">
      <Container>
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom">
          <div>
            <h1 className="h2 font-heading mb-1">User Dashboard</h1>
            <p className="text-muted mb-0">Manage your rental listings, visit requests, and saved favorite homes.</p>
          </div>
          <div className="mt-3 mt-md-0">
            <Link to="/add-property" className="btn btn-primary-custom">
              <i className="bi bi-plus-circle-fill me-2"></i> List New Property
            </Link>
          </div>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        {/* Dashboard Overview Cards */}
        <Row className="g-3 mb-4">
          <Col sm={6} md={3}>
            <Card className="p-3 border rounded-3 shadow-sm text-center">
              <div className="text-muted small fw-bold text-uppercase">My Listed Properties</div>
              <h2 className="font-heading text-primary my-1">{myProperties.length}</h2>
              <span className="small text-muted">{myProperties.filter((p) => p.status === 'approved').length} Approved</span>
            </Card>
          </Col>
          <Col sm={6} md={3}>
            <Card className="p-3 border rounded-3 shadow-sm text-center">
              <div className="text-muted small fw-bold text-uppercase">My Booking Requests</div>
              <h2 className="font-heading text-primary my-1">{myBookings.length}</h2>
              <span className="small text-muted">{myBookings.filter((b) => b.status === 'confirmed').length} Confirmed</span>
            </Card>
          </Col>
          <Col sm={6} md={3}>
            <Card className="p-3 border rounded-3 shadow-sm text-center">
              <div className="text-muted small fw-bold text-uppercase">Inquiries Received</div>
              <h2 className="font-heading text-primary my-1">{receivedBookings.length}</h2>
              <span className="small text-muted">{receivedBookings.filter((b) => b.status === 'pending').length} Pending</span>
            </Card>
          </Col>
          <Col sm={6} md={3}>
            <Card className="p-3 border rounded-3 shadow-sm text-center">
              <div className="text-muted small fw-bold text-uppercase">Saved Favorites</div>
              <h2 className="font-heading text-danger my-1">{favoriteProperties.length}</h2>
              <span className="small text-muted">Bookmarked houses</span>
            </Card>
          </Col>
        </Row>

        {/* Tabbed Content */}
        <Card className="border rounded-4 shadow-sm overflow-hidden p-3 p-md-4 bg-white">
          <Tabs
            activeKey={activeTab}
            onSelect={handleTabSelect}
            className="mb-4"
          >
            {/* 1. MY LISTINGS */}
            <Tab eventKey="listings" title={<span><i className="bi bi-houses me-2"></i>My Listings ({myProperties.length})</span>}>
              {myProperties.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-house-door display-4 text-muted mb-3 d-block"></i>
                  <h5>No Listed Properties Yet</h5>
                  <p className="text-muted small mb-3">You haven't listed any houses or apartments for rent.</p>
                  <Link to="/add-property" className="btn btn-primary-custom">
                    List Your First Property
                  </Link>
                </div>
              ) : (
                <Table responsive hover className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Property</th>
                      <th>Location</th>
                      <th>Rent / Month</th>
                      <th>Status</th>
                      <th>Availability</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myProperties.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <img
                              src={p.images?.[0] || 'https://placehold.co/80x60?text=Home'}
                              alt=""
                              style={{ width: 50, height: 40, objectFit: 'cover', borderRadius: 6 }}
                            />
                            <div>
                              <Link to={`/properties/${p._id}`} className="fw-semibold text-dark text-decoration-none">
                                {p.title}
                              </Link>
                              <div className="text-muted small">{p.type} &middot; {p.bedrooms} Beds</div>
                            </div>
                          </div>
                        </td>
                        <td>{p.location?.city}, {p.location?.state}</td>
                        <td className="fw-bold text-primary">${p.price?.toLocaleString()}</td>
                        <td>
                          <Badge bg={statusColor[p.status] || 'secondary'} className="text-uppercase" style={{ fontSize: '0.75rem' }}>
                            {p.status}
                          </Badge>
                        </td>
                        <td>
                          <Badge bg={p.isAvailable ? 'success' : 'secondary'}>
                            {p.isAvailable ? 'Available' : 'Rented'}
                          </Badge>
                        </td>
                        <td className="text-end">
                          <Link to={`/properties/${p._id}`} className="btn btn-sm btn-outline-primary me-2">
                            View
                          </Link>
                          <Button
                            size="sm"
                            variant="outline-danger"
                            onClick={() => deleteProperty(p._id)}
                          >
                            <i className="bi bi-trash3"></i>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Tab>

            {/* 2. MY BOOKINGS (AS TENANT) */}
            <Tab eventKey="bookings" title={<span><i className="bi bi-calendar-check me-2"></i>My Bookings ({myBookings.length})</span>}>
              {myBookings.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-calendar-x display-4 text-muted mb-3 d-block"></i>
                  <h5>No Booking Requests Sent</h5>
                  <p className="text-muted small mb-3">You haven't requested to book or visit any properties yet.</p>
                  <Link to="/properties" className="btn btn-primary-custom">
                    Explore Properties
                  </Link>
                </div>
              ) : (
                <Table responsive hover className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Property</th>
                      <th>Target Move-In</th>
                      <th>Duration</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myBookings.map((b) => (
                      <tr key={b._id}>
                        <td>
                          {b.property ? (
                            <Link to={`/properties/${b.property._id}`} className="fw-semibold text-dark text-decoration-none">
                              {b.property.title}
                            </Link>
                          ) : (
                            <span className="text-muted">Property Removed</span>
                          )}
                        </td>
                        <td>
                          <i className="bi bi-calendar-event me-1 text-muted"></i>
                          {new Date(b.moveInDate).toLocaleDateString()}
                        </td>
                        <td>{b.durationMonths} Months</td>
                        <td>
                          <Badge bg={statusColor[b.status] || 'secondary'} className="text-uppercase" style={{ fontSize: '0.75rem' }}>
                            {b.status}
                          </Badge>
                        </td>
                        <td className="text-end">
                          {b.status === 'pending' && (
                            <Button
                              size="sm"
                              variant="outline-secondary"
                              onClick={() => updateBookingStatus(b._id, 'cancelled')}
                            >
                              Cancel Request
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Tab>

            {/* 3. RECEIVED REQUESTS (AS LANDLORD) */}
            <Tab eventKey="received" title={<span><i className="bi bi-inbox me-2"></i>Received Inquiries ({receivedBookings.length})</span>}>
              {receivedBookings.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-inbox display-4 text-muted mb-3 d-block"></i>
                  <h5>No Inquiries Received</h5>
                  <p className="text-muted small">When tenants request to book or visit your houses, they will appear here.</p>
                </div>
              ) : (
                <Table responsive hover className="align-middle mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Property</th>
                      <th>Applicant Tenant</th>
                      <th>Target Move-In</th>
                      <th>Duration</th>
                      <th>Status</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {receivedBookings.map((b) => (
                      <tr key={b._id}>
                        <td>
                          {b.property ? (
                            <Link to={`/properties/${b.property._id}`} className="fw-semibold text-dark text-decoration-none">
                              {b.property.title}
                            </Link>
                          ) : (
                            <span className="text-muted">Property Deleted</span>
                          )}
                        </td>
                        <td>
                          <div className="fw-bold">{b.tenant?.name || 'Prospective Tenant'}</div>
                          <div className="small text-muted">{b.tenant?.email}</div>
                          {b.tenant?.phone && <div className="small text-muted">{b.tenant.phone}</div>}
                          {b.message && <div className="small text-secondary fst-italic mt-1">"{b.message}"</div>}
                        </td>
                        <td>{new Date(b.moveInDate).toLocaleDateString()}</td>
                        <td>{b.durationMonths} Months</td>
                        <td>
                          <Badge bg={statusColor[b.status] || 'secondary'} className="text-uppercase" style={{ fontSize: '0.75rem' }}>
                            {b.status}
                          </Badge>
                        </td>
                        <td className="text-end">
                          {b.status === 'pending' ? (
                            <div className="d-flex justify-content-end gap-2">
                              <Button
                                size="sm"
                                variant="success"
                                onClick={() => updateBookingStatus(b._id, 'confirmed')}
                              >
                                <i className="bi bi-check-lg me-1"></i> Accept
                              </Button>
                              <Button
                                size="sm"
                                variant="outline-danger"
                                onClick={() => updateBookingStatus(b._id, 'rejected')}
                              >
                                <i className="bi bi-x-lg me-1"></i> Reject
                              </Button>
                            </div>
                          ) : (
                            <span className="small text-muted text-capitalize">{b.status}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Tab>

            {/* 4. SAVED FAVORITES */}
            <Tab eventKey="favorites" title={<span><i className="bi bi-heart me-2 text-danger"></i>Saved Favorites ({favoriteProperties.length})</span>}>
              {favoriteProperties.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-heartbreak display-4 text-muted mb-3 d-block"></i>
                  <h5>No Saved Properties</h5>
                  <p className="text-muted small mb-3">Click the heart icon on any property card to save it for easy access later.</p>
                  <Link to="/properties" className="btn btn-primary-custom">
                    Discover Properties
                  </Link>
                </div>
              ) : (
                <Row xs={1} md={2} lg={3} className="g-4">
                  {favoriteProperties.map((fav) => (
                    <Col key={fav._id}>
                      <PropertyCard property={fav} onFavoriteToggle={() => loadAll()} />
                    </Col>
                  ))}
                </Row>
              )}
            </Tab>
          </Tabs>
        </Card>
      </Container>
    </div>
  );
};

export default Dashboard;
