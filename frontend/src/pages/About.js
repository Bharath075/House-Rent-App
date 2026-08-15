import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="py-4">
      {/* Hero Header */}
      <section className="py-5 bg-white border-bottom mb-5">
        <Container className="text-center">
          <span className="text-primary fw-bold text-uppercase small tracking-wide">Our Mission & Story</span>
          <h1 className="display-5 font-heading my-3">Making House Hunting Transparent, Fast & Broker-Free</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: 750 }}>
            HouseHunt was built with a single goal: to modernize the rental housing market. We connect verified tenants directly with property owners, eliminating hidden broker fees and delivering a seamless rental experience.
          </p>
        </Container>
      </section>

      {/* Story & Vision */}
      <Container className="mb-5">
        <Row className="align-items-center gy-4">
          <Col lg={6}>
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80"
              alt="HouseHunt Team"
              className="img-fluid rounded-4 shadow"
            />
          </Col>
          <Col lg={6} className="ps-lg-5">
            <span className="text-primary fw-bold text-uppercase small">How It All Started</span>
            <h2 className="font-heading my-3">Reinventing The Rental Real Estate Journey</h2>
            <p className="text-secondary leading-relaxed">
              Finding a suitable home should be an exciting milestone, not a stressful ordeal filled with exorbitant brokerage fees, misleading photos, and unresponsive intermediaries.
            </p>
            <p className="text-secondary leading-relaxed">
              At HouseHunt, we inspect and curate every property listing to guarantee that photos, amenities, and floor plans match reality. Tenants can easily search, filter by neighborhood amenities, schedule physical or virtual visits, and submit direct rental requests.
            </p>
            <div className="d-flex gap-3 mt-4">
              <Link to="/properties" className="btn btn-primary-custom px-4 py-2">
                Explore Properties
              </Link>
              <Link to="/contact" className="btn btn-outline-custom px-4 py-2">
                Get In Touch
              </Link>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Stats Section */}
      <section className="py-5 bg-light border-top border-bottom mb-5">
        <Container>
          <Row className="text-center g-4">
            <Col sm={6} md={3}>
              <div className="p-4 bg-white rounded-4 border shadow-sm h-100">
                <h2 className="display-5 text-primary font-heading mb-1">2,500+</h2>
                <div className="fw-semibold text-dark">Active Rental Homes</div>
                <div className="small text-muted mt-1">Across 15 top metros</div>
              </div>
            </Col>
            <Col sm={6} md={3}>
              <div className="p-4 bg-white rounded-4 border shadow-sm h-100">
                <h2 className="display-5 text-primary font-heading mb-1">50,000+</h2>
                <div className="fw-semibold text-dark">Happy Tenants Moved</div>
                <div className="small text-muted mt-1">98.4% satisfaction score</div>
              </div>
            </Col>
            <Col sm={6} md={3}>
              <div className="p-4 bg-white rounded-4 border shadow-sm h-100">
                <h2 className="display-5 text-primary font-heading mb-1">$0</h2>
                <div className="fw-semibold text-dark">Brokerage Fees</div>
                <div className="small text-muted mt-1">Direct landlord transactions</div>
              </div>
            </Col>
            <Col sm={6} md={3}>
              <div className="p-4 bg-white rounded-4 border shadow-sm h-100">
                <h2 className="display-5 text-primary font-heading mb-1">24/7</h2>
                <div className="fw-semibold text-dark">Tenant & Host Support</div>
                <div className="small text-muted mt-1">Dedicated helpline</div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Core Values */}
      <Container className="mb-5">
        <div className="text-center mb-5">
          <span className="text-primary fw-bold text-uppercase small">Our Principles</span>
          <h2 className="font-heading my-2">Built on Trust, Quality & Transparency</h2>
        </div>

        <Row className="g-4">
          <Col md={4}>
            <Card className="p-4 rounded-4 border shadow-sm h-100">
              <div className="category-icon-box bg-primary text-white mb-3">
                <i className="bi bi-shield-check"></i>
              </div>
              <h5 className="font-heading">Verified Listings Only</h5>
              <p className="text-muted small mb-0">
                Every property uploaded undergoes admin validation to ensure complete accuracy of property specs, realistic pricing, and clear photos.
              </p>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="p-4 rounded-4 border shadow-sm h-100">
              <div className="category-icon-box bg-success text-white mb-3">
                <i className="bi bi-person-check-fill"></i>
              </div>
              <h5 className="font-heading">Direct Landlord Connection</h5>
              <p className="text-muted small mb-0">
                Communicate directly with property hosts via phone, email, and integrated request systems without any middleman distortion.
              </p>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="p-4 rounded-4 border shadow-sm h-100">
              <div className="category-icon-box bg-warning text-white mb-3">
                <i className="bi bi-lightning-charge-fill"></i>
              </div>
              <h5 className="font-heading">Instant Scheduling</h5>
              <p className="text-muted small mb-0">
                Schedule in-person or virtual walkthroughs easily with real-time move-in date selectors and live booking updates.
              </p>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
