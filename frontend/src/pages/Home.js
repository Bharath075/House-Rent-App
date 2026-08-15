import { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Button, Spinner, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';

const propertyTypes = [
  { name: 'Apartment', icon: 'bi-building', desc: 'Modern high-rises & flats', count: '10+ available' },
  { name: 'House', icon: 'bi-house-heart', desc: 'Spacious independent homes', count: '8+ available' },
  { name: 'Villa', icon: 'bi-gem', desc: 'Luxury estates with pools', count: '6+ available' },
  { name: 'Studio', icon: 'bi-lamp', desc: 'Compact & urban living', count: '5+ available' },
  { name: 'Condo', icon: 'bi-buildings', desc: 'City center duplex lofts', count: '6+ available' },
];

const popularCities = [
  {
    name: 'New York',
    state: 'NY',
    img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80',
    count: '8 Listings',
  },
  {
    name: 'Miami',
    state: 'FL',
    img: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&w=600&q=80',
    count: '6 Listings',
  },
  {
    name: 'Los Angeles',
    state: 'CA',
    img: 'https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&w=600&q=80',
    count: '5 Listings',
  },
  {
    name: 'Austin',
    state: 'TX',
    img: 'https://images.unsplash.com/photo-1531218150217-54595bc2b934?auto=format&fit=crop&w=600&q=80',
    count: '7 Listings',
  },
  {
    name: 'Seattle',
    state: 'WA',
    img: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362?auto=format&fit=crop&w=600&q=80',
    count: '4 Listings',
  },
  {
    name: 'Chicago',
    state: 'IL',
    img: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=600&q=80',
    count: '5 Listings',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchForm, setSearchForm] = useState({
    city: '',
    type: '',
    maxPrice: '',
    bedrooms: '',
    search: '',
  });

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const res = await api.get('/properties/featured?limit=6');
        setFeaturedProperties(res.data);
      } catch (err) {
        console.error(err);
        setError('Could not load featured properties. Please make sure backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchForm.search) params.append('search', searchForm.search);
    if (searchForm.city) params.append('city', searchForm.city);
    if (searchForm.type) params.append('type', searchForm.type);
    if (searchForm.maxPrice) params.append('maxPrice', searchForm.maxPrice);
    if (searchForm.bedrooms) params.append('bedrooms', searchForm.bedrooms);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center justify-content-center text-center">
            <Col lg={10}>
              <div className="hero-badge">
                <i className="bi bi-patch-check-fill text-warning"></i>
                <span>Over 2,500+ Verified Rental Houses Available</span>
              </div>
              <h1 className="hero-title">
                Find Your Dream Home <br className="d-none d-md-inline" /> Without The Brokerage Hassle
              </h1>
              <p className="hero-subtitle mx-auto">
                Explore luxury villas, modern city apartments, family houses, and budget studios across top cities with transparent pricing and verified landlords.
              </p>

              {/* Floating Search Widget */}
              <div className="hero-search-box text-start mt-4">
                <Form onSubmit={handleSearchSubmit}>
                  <Row className="g-3 align-items-center">
                    <Col lg={3} md={6}>
                      <div className="search-field-group">
                        <label className="search-field-label">
                          <i className="bi bi-geo-alt-fill text-primary"></i> Location / City
                        </label>
                        <Form.Select
                          className="search-field-input"
                          value={searchForm.city}
                          onChange={(e) => setSearchForm({ ...searchForm, city: e.target.value })}
                        >
                          <option value="">All Cities</option>
                          <option value="New York">New York, NY</option>
                          <option value="Miami">Miami, FL</option>
                          <option value="Los Angeles">Los Angeles, CA</option>
                          <option value="Austin">Austin, TX</option>
                          <option value="Seattle">Seattle, WA</option>
                          <option value="Chicago">Chicago, IL</option>
                          <option value="Boston">Boston, MA</option>
                          <option value="Denver">Denver, CO</option>
                        </Form.Select>
                      </div>
                    </Col>

                    <Col lg={3} md={6}>
                      <div className="search-field-group">
                        <label className="search-field-label">
                          <i className="bi bi-house-door-fill text-primary"></i> Property Type
                        </label>
                        <Form.Select
                          className="search-field-input"
                          value={searchForm.type}
                          onChange={(e) => setSearchForm({ ...searchForm, type: e.target.value })}
                        >
                          <option value="">Any Type</option>
                          <option value="Apartment">Apartment</option>
                          <option value="House">House</option>
                          <option value="Villa">Villa</option>
                          <option value="Studio">Studio</option>
                          <option value="Condo">Condo</option>
                        </Form.Select>
                      </div>
                    </Col>

                    <Col lg={2} md={6}>
                      <div className="search-field-group">
                        <label className="search-field-label">
                          <i className="bi bi-cash-stack text-primary"></i> Max Budget
                        </label>
                        <Form.Select
                          className="search-field-input"
                          value={searchForm.maxPrice}
                          onChange={(e) => setSearchForm({ ...searchForm, maxPrice: e.target.value })}
                        >
                          <option value="">No Limit</option>
                          <option value="1000">Under $1,000</option>
                          <option value="2000">Under $2,000</option>
                          <option value="3000">Under $3,000</option>
                          <option value="5000">Under $5,000</option>
                        </Form.Select>
                      </div>
                    </Col>

                    <Col lg={2} md={6}>
                      <div className="search-field-group">
                        <label className="search-field-label">
                          <i className="bi bi-door-open-fill text-primary"></i> Bedrooms
                        </label>
                        <Form.Select
                          className="search-field-input"
                          value={searchForm.bedrooms}
                          onChange={(e) => setSearchForm({ ...searchForm, bedrooms: e.target.value })}
                        >
                          <option value="">Any Beds</option>
                          <option value="1">1+ BHK</option>
                          <option value="2">2+ BHK</option>
                          <option value="3">3+ BHK</option>
                          <option value="4">4+ BHK</option>
                        </Form.Select>
                      </div>
                    </Col>

                    <Col lg={2} md={12}>
                      <Button
                        type="submit"
                        className="btn-primary-custom w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                      >
                        <i className="bi bi-search"></i>
                        <span>Search</span>
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 2. STATS TRUST BAR */}
      <Container>
        <div className="stats-bar-card">
          <Row className="text-center g-4">
            <Col sm={6} md={3}>
              <div className="stat-item-number">2,500+</div>
              <div className="stat-item-label">Verified Rental Properties</div>
            </Col>
            <Col sm={6} md={3}>
              <div className="stat-item-number">15+</div>
              <div className="stat-item-label">Major Metros Covered</div>
            </Col>
            <Col sm={6} md={3}>
              <div className="stat-item-number">98.4%</div>
              <div className="stat-item-label">Happy Tenant Reviews</div>
            </Col>
            <Col sm={6} md={3}>
              <div className="stat-item-number">$0</div>
              <div className="stat-item-label">Direct Brokerage Fees</div>
            </Col>
          </Row>
        </div>
      </Container>

      {/* 3. FEATURED HOUSES SECTION */}
      <section className="py-5 mt-4">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="text-primary fw-bold text-uppercase small tracking-wide">
                <i className="bi bi-stars me-1"></i> Handpicked Selection
              </span>
              <h2 className="mb-1">Featured Rental Properties</h2>
              <p className="text-muted mb-0">Discover top-rated luxury and family rental houses with verified landlord credentials.</p>
            </div>
            <Link to="/properties" className="btn btn-outline-custom mt-3 mt-md-0 d-inline-flex align-items-center gap-2">
              <span>View All Properties</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          {error && <Alert variant="warning">{error}</Alert>}

          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" variant="primary" />
              <p className="text-muted mt-2">Loading verified properties...</p>
            </div>
          ) : (
            <Row xs={1} md={2} lg={3} className="g-4">
              {featuredProperties.map((property) => (
                <Col key={property._id}>
                  <PropertyCard property={property} />
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>

      {/* 4. EXPLORE BY PROPERTY TYPE */}
      <section className="py-5 bg-white border-top border-bottom border-light">
        <Container>
          <div className="text-center mb-5">
            <span className="text-primary fw-bold text-uppercase small tracking-wide">Categorized For You</span>
            <h2 className="mb-2">Explore By Property Type</h2>
            <p className="text-muted max-w-md mx-auto">Whether you're looking for a cozy studio or a lavish family villa, we have you covered.</p>
          </div>

          <Row xs={2} sm={3} md={5} className="g-3">
            {propertyTypes.map((t) => (
              <Col key={t.name}>
                <Link to={`/properties?type=${t.name}`} className="category-tile text-decoration-none text-dark">
                  <div className="category-icon-box">
                    <i className={`bi ${t.icon}`}></i>
                  </div>
                  <h5 className="font-heading fs-6 mb-1">{t.name}s</h5>
                  <p className="text-muted small mb-0">{t.desc}</p>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 5. POPULAR CITIES */}
      <section className="py-5">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
            <div>
              <span className="text-primary fw-bold text-uppercase small tracking-wide">Prime Locations</span>
              <h2 className="mb-1">Explore Popular Cities</h2>
              <p className="text-muted mb-0">Browse prime homes in top destinations across the country.</p>
            </div>
            <Link to="/properties" className="btn btn-link text-primary text-decoration-none fw-semibold p-0">
              See all destinations <i className="bi bi-chevron-right"></i>
            </Link>
          </div>

          <Row xs={1} sm={2} lg={3} className="g-4">
            {popularCities.map((city) => (
              <Col key={city.name}>
                <Link to={`/properties?city=${city.name}`} className="text-decoration-none">
                  <div className="city-tile">
                    <img src={city.img} alt={city.name} className="city-tile-img" loading="lazy" />
                    <div className="city-tile-overlay">
                      <h4 className="mb-0 text-white font-heading">{city.name}, {city.state}</h4>
                      <span className="small text-light">{city.count}</span>
                    </div>
                  </div>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="py-5 bg-white border-top border-bottom border-light">
        <Container>
          <div className="text-center mb-5">
            <span className="text-primary fw-bold text-uppercase small tracking-wide">The HouseHunt Advantage</span>
            <h2 className="mb-2">Why Renters & Owners Love HouseHunt</h2>
            <p className="text-muted">We provide an effortless rental journey from search to move-in day.</p>
          </div>

          <Row className="g-4">
            <Col md={3} sm={6}>
              <div className="p-4 rounded-4 bg-light text-center h-100 border">
                <div className="category-icon-box bg-primary text-white mb-3">
                  <i className="bi bi-shield-check"></i>
                </div>
                <h5 className="font-heading mb-2">100% Verified Listings</h5>
                <p className="text-muted small mb-0">Every house listing goes through administrative moderation to ensure genuine specs and accurate photos.</p>
              </div>
            </Col>

            <Col md={3} sm={6}>
              <div className="p-4 rounded-4 bg-light text-center h-100 border">
                <div className="category-icon-box bg-success text-white mb-3">
                  <i className="bi bi-currency-dollar"></i>
                </div>
                <h5 className="font-heading mb-2">Zero Brokerage Fees</h5>
                <p className="text-muted small mb-0">Connect directly with landlords and property managers without paying unnecessary broker commission fees.</p>
              </div>
            </Col>

            <Col md={3} sm={6}>
              <div className="p-4 rounded-4 bg-light text-center h-100 border">
                <div className="category-icon-box bg-warning text-white mb-3">
                  <i className="bi bi-calendar2-check"></i>
                </div>
                <h5 className="font-heading mb-2">Instant Visit Requests</h5>
                <p className="text-muted small mb-0">Send direct booking requests and schedule physical walkthrough visits with a single click.</p>
              </div>
            </Col>

            <Col md={3} sm={6}>
              <div className="p-4 rounded-4 bg-light text-center h-100 border">
                <div className="category-icon-box bg-info text-white mb-3">
                  <i className="bi bi-headset"></i>
                </div>
                <h5 className="font-heading mb-2">Dedicated 24/7 Support</h5>
                <p className="text-muted small mb-0">Our dedicated customer support team is always available to assist with questions and booking queries.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 7. LANDLORD CTA SECTION */}
      <section className="py-5">
        <Container>
          <div
            className="p-5 rounded-4 text-white position-relative overflow-hidden shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #1e3a8a, #2563eb)',
            }}
          >
            <Row className="align-items-center">
              <Col lg={8}>
                <span className="badge bg-light text-primary px-3 py-2 rounded-pill font-heading fw-bold mb-3">
                  For Homeowners & Landlords
                </span>
                <h2 className="text-white mb-3 font-heading fs-1">
                  Have a Property to Rent Out? List It in 2 Minutes!
                </h2>
                <p className="lead text-light mb-4" style={{ color: '#e0e7ff' }}>
                  Reach thousands of verified tenants looking for homes every day. Get qualified inquiries and manage tenant applications easily from your dashboard.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <Link to="/add-property" className="btn btn-light btn-lg px-4 py-3 fw-bold text-primary rounded-3 shadow">
                    <i className="bi bi-plus-circle-fill me-2"></i> List Your House Now
                  </Link>
                  <Link to="/about" className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold rounded-3">
                    Learn How It Works
                  </Link>
                </div>
              </Col>
              <Col lg={4} className="text-center d-none d-lg-block">
                <i className="bi bi-houses-fill" style={{ fontSize: '10rem', opacity: 0.2 }}></i>
              </Col>
            </Row>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;
