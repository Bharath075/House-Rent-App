import { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="footer-section">
      <Container>
        <Row className="gy-4 pb-5 border-bottom border-secondary border-opacity-25">
          <Col lg={4} md={6}>
            <div className="footer-brand">
              <div className="brand-icon" style={{ width: 34, height: 34, fontSize: '1rem' }}>
                <i className="bi bi-house-heart-fill"></i>
              </div>
              <span>HouseHunt</span>
            </div>
            <p className="text-secondary mb-4 small pe-lg-4" style={{ color: '#94a3b8' }}>
              HouseHunt is your premier rental marketplace. We connect verified tenants and landlords with seamless search, transparent pricing, and instant visit booking.
            </p>
            <div className="d-flex align-items-center gap-2">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </Col>

          <Col lg={2} md={3} sm={6}>
            <h6 className="footer-heading">Property Types</h6>
            <Link to="/properties?type=Apartment" className="footer-link">Apartments</Link>
            <Link to="/properties?type=House" className="footer-link">Independent Houses</Link>
            <Link to="/properties?type=Villa" className="footer-link">Luxury Villas</Link>
            <Link to="/properties?type=Studio" className="footer-link">Studio Units</Link>
            <Link to="/properties?type=Condo" className="footer-link">Modern Condos</Link>
          </Col>

          <Col lg={2} md={3} sm={6}>
            <h6 className="footer-heading">Popular Cities</h6>
            <Link to="/properties?city=New+York" className="footer-link">New York, NY</Link>
            <Link to="/properties?city=Miami" className="footer-link">Miami, FL</Link>
            <Link to="/properties?city=Los+Angeles" className="footer-link">Los Angeles, CA</Link>
            <Link to="/properties?city=Austin" className="footer-link">Austin, TX</Link>
            <Link to="/properties?city=Seattle" className="footer-link">Seattle, WA</Link>
          </Col>

          <Col lg={4} md={6}>
            <h6 className="footer-heading">Stay in the Loop</h6>
            <p className="small text-secondary mb-3" style={{ color: '#94a3b8' }}>
              Subscribe to get notified about new luxury listings, price drops, and exclusive rental deals.
            </p>
            {subscribed && (
              <Alert variant="success" className="py-2 px-3 small">
                🎉 Thank you for subscribing to HouseHunt alerts!
              </Alert>
            )}
            <Form onSubmit={handleSubscribe} className="d-flex gap-2">
              <Form.Control
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-dark text-white border-secondary small"
                style={{ backgroundColor: '#1e293b', borderColor: '#334155' }}
              />
              <Button type="submit" variant="primary" className="btn-primary-custom px-3 text-nowrap">
                Subscribe
              </Button>
            </Form>
            <div className="mt-3 small" style={{ color: '#64748b' }}>
              <i className="bi bi-shield-check me-1 text-primary"></i> 100% spam-free. Unsubscribe anytime.
            </div>
          </Col>
        </Row>

        <div className="pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 small" style={{ color: '#64748b' }}>
          <div>
            &copy; {new Date().getFullYear()} HouseHunt Inc. All rights reserved. Crafted for excellence.
          </div>
          <div className="d-flex gap-4">
            <Link to="/about" className="footer-link mb-0">About</Link>
            <Link to="/contact" className="footer-link mb-0">Contact Support</Link>
            <Link to="/properties" className="footer-link mb-0">Browse All</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
