import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container, Button, NavDropdown, Badge } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [favCount, setFavCount] = useState(0);

  const updateFavCount = () => {
    try {
      const favs = JSON.parse(localStorage.getItem('househunt_favorites') || '[]');
      setFavCount(favs.length);
    } catch (e) {
      setFavCount(0);
    }
  };

  useEffect(() => {
    updateFavCount();
    window.addEventListener('favoritesUpdated', updateFavCount);
    return () => window.removeEventListener('favoritesUpdated', updateFavCount);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <BsNavbar expand="lg" className="custom-navbar">
      <Container>
        <BsNavbar.Brand as={Link} to="/">
          <div className="brand-icon">
            <i className="bi bi-house-heart-fill"></i>
          </div>
          <span>HouseHunt</span>
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="main-nav" className="border-0 shadow-none">
          <i className="bi bi-list fs-2 text-dark"></i>
        </BsNavbar.Toggle>

        <BsNavbar.Collapse id="main-nav">
          <Nav className="mx-auto my-2 my-lg-0 align-items-lg-center">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/properties">
              Explore Properties
            </Nav.Link>
            <Nav.Link as={NavLink} to="/about">
              About Us
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact">
              Contact
            </Nav.Link>
          </Nav>

          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-2 pt-2 pt-lg-0">
            <Link
              to="/dashboard?tab=favorites"
              className="btn btn-light border d-flex align-items-center gap-2 px-3 py-2 rounded-3 text-dark text-decoration-none"
              title="Saved Properties"
            >
              <i className="bi bi-heart-fill text-danger"></i>
              <span className="d-none d-xl-inline small fw-medium">Saved</span>
              <span className="badge-favorites">{favCount}</span>
            </Link>

            {user ? (
              <>
                <Link
                  to="/add-property"
                  className="btn btn-primary-custom py-2 px-3 text-decoration-none"
                >
                  <i className="bi bi-plus-circle-fill"></i>
                  <span>List Property</span>
                </Link>

                <NavDropdown
                  title={
                    <span className="d-inline-flex align-items-center gap-2">
                      <span className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center fw-bold" style={{ width: 32, height: 32, fontSize: '0.85rem' }}>
                        {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                      </span>
                      <span className="fw-semibold text-dark small">{user.name}</span>
                      {user.role === 'admin' && (
                        <Badge bg="danger" className="ms-1 font-monospace" style={{ fontSize: '0.65rem' }}>
                          ADMIN
                        </Badge>
                      )}
                    </span>
                  }
                  id="user-dropdown"
                  align="end"
                  className="border rounded-3 px-2 py-1 bg-white"
                >
                  <NavDropdown.Header className="small text-muted">
                    Signed in as <strong>{user.email}</strong>
                  </NavDropdown.Header>
                  <NavDropdown.Divider />
                  <NavDropdown.Item as={Link} to="/dashboard">
                    <i className="bi bi-speedometer2 me-2 text-primary"></i> Dashboard
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/dashboard?tab=listings">
                    <i className="bi bi-houses me-2 text-primary"></i> My Listings
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/dashboard?tab=bookings">
                    <i className="bi bi-calendar-check me-2 text-primary"></i> My Bookings
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/dashboard?tab=favorites">
                    <i className="bi bi-heart me-2 text-danger"></i> Saved Houses ({favCount})
                  </NavDropdown.Item>

                  {user.role === 'admin' && (
                    <>
                      <NavDropdown.Divider />
                      <NavDropdown.Item as={Link} to="/admin" className="text-danger fw-semibold">
                        <i className="bi bi-shield-lock-fill me-2"></i> Admin Panel
                      </NavDropdown.Item>
                    </>
                  )}

                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout} className="text-danger">
                    <i className="bi bi-box-arrow-right me-2"></i> Log Out
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link to="/login" className="btn btn-outline-custom py-2 px-3">
                  Log In
                </Link>
                <Link to="/register" className="btn btn-primary-custom py-2 px-3">
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
