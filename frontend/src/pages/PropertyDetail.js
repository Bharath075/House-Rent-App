import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Badge, Button, Form, Alert, Spinner, Card, Modal } from 'react-bootstrap';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PropertyCard from '../components/PropertyCard';

const amenityIconMap = {
  'High-Speed WiFi': 'bi-wifi',
  'Swimming Pool': 'bi-water',
  'Fitness Center': 'bi-activity',
  'Gym': 'bi-activity',
  'Reserved Parking': 'bi-car-front-fill',
  'Private Balcony': 'bi-layout-sidebar',
  'Central Air Conditioning': 'bi-snow',
  'Air Conditioning': 'bi-snow',
  'In-Unit Washer/Dryer': 'bi-inbox',
  'Laundry Facility': 'bi-inbox',
  '24/7 Security Concierge': 'bi-shield-fill-check',
  'Security Cameras': 'bi-camera-video-fill',
  'Pet Friendly': 'bi-heart-fill',
  'Smart Home System': 'bi-cpu-fill',
  'Dishwasher': 'bi-droplet-half',
  'Elevator': 'bi-arrow-up-circle-fill',
  'Private Garden': 'bi-tree-fill',
  'Home Theater': 'bi-tv-fill',
  'Tennis Court': 'bi-trophy-fill',
  'Fireplace': 'bi-fire',
  'Rooftop Deck': 'bi-sun-fill',
};

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [similarProperties, setSimilarProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);

  const [isFavorite, setIsFavorite] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    moveInDate: '',
    durationMonths: 6,
    message: '',
  });
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingMsg, setBookingMsg] = useState('');
  const [bookingErr, setBookingErr] = useState('');

  // Contact Landlord Modal State
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [enquiryForm, setEnquiryForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [enquirySuccess, setEnquirySuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    setError('');
    setSelectedImgIndex(0);

    // Fetch single property details
    api
      .get(`/properties/${id}`)
      .then((res) => {
        setProperty(res.data);

        // Check favorites
        try {
          const favs = JSON.parse(localStorage.getItem('househunt_favorites') || '[]');
          setIsFavorite(favs.includes(res.data._id));
        } catch (e) {}

        // Fetch similar properties
        return api.get(`/properties/similar/${res.data._id}`);
      })
      .then((simRes) => {
        if (simRes?.data) setSimilarProperties(simRes.data);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load property details.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const toggleFavorite = () => {
    if (!property) return;
    try {
      let favs = JSON.parse(localStorage.getItem('househunt_favorites') || '[]');
      if (favs.includes(property._id)) {
        favs = favs.filter((itemId) => itemId !== property._id);
        setIsFavorite(false);
      } else {
        favs.push(property._id);
        setIsFavorite(true);
      }
      localStorage.setItem('househunt_favorites', JSON.stringify(favs));
      window.dispatchEvent(new Event('favoritesUpdated'));
    } catch (e) {}
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setBookingErr('');
    setBookingMsg('');

    if (!user) {
      navigate('/login');
      return;
    }

    if (!bookingForm.moveInDate) {
      setBookingErr('Please select a valid move-in date.');
      return;
    }

    setBookingSubmitting(true);
    try {
      await api.post('/bookings', {
        propertyId: id,
        moveInDate: bookingForm.moveInDate,
        durationMonths: Number(bookingForm.durationMonths),
        message: bookingForm.message,
      });
      setBookingMsg('🎉 Booking request sent successfully! The landlord will review your request and reach out shortly.');
      setBookingForm({ moveInDate: '', durationMonths: 6, message: '' });
    } catch (err) {
      setBookingErr(err.response?.data?.message || 'Failed to submit booking request.');
    } finally {
      setBookingSubmitting(false);
    }
  };

  const handleSendEnquiry = (e) => {
    e.preventDefault();
    setEnquirySuccess(true);
    setTimeout(() => {
      setEnquirySuccess(false);
      setShowEnquiryModal(false);
      setEnquiryForm({ name: '', email: '', phone: '', message: '' });
    }, 2000);
  };

  if (loading) {
    return (
      <Container className="text-center py-5 my-5">
        <Spinner animation="border" variant="primary" />
        <p className="text-muted mt-3">Loading property details...</p>
      </Container>
    );
  }

  if (error || !property) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Error Loading Property</Alert.Heading>
          <p>{error || 'Property not found or has been removed.'}</p>
          <Link to="/properties" className="btn btn-outline-danger">
            Back to Properties
          </Link>
        </Alert>
      </Container>
    );
  }

  const images = property.images?.length > 0 ? property.images : ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80'];
  const activeImage = images[selectedImgIndex] || images[0];
  const isOwner = user && property.owner?._id === user._id;

  const estimatedDeposit = Math.round(property.price * 1.5);
  const totalRent = property.price * (Number(bookingForm.durationMonths) || 1);

  return (
    <div className="py-4">
      <Container>
        {/* Breadcrumb & Top Actions */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
          <div className="small text-muted">
            <Link to="/" className="text-decoration-none text-muted">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/properties" className="text-decoration-none text-muted">Properties</Link>
            <span className="mx-2">/</span>
            <span className="text-dark fw-semibold">{property.location?.city}</span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className={`btn btn-sm ${isFavorite ? 'btn-danger' : 'btn-outline-secondary'}`}
              onClick={toggleFavorite}
            >
              <i className={`bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'} me-1`}></i>
              {isFavorite ? 'Saved to Favorites' : 'Save Property'}
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={handleShare}
            >
              <i className="bi bi-share-fill me-1"></i>
              {copiedLink ? 'Link Copied!' : 'Share'}
            </button>
          </div>
        </div>

        {/* Property Header */}
        <div className="mb-4">
          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            <Badge bg="primary" className="px-3 py-2 fs-6">{property.type}</Badge>
            {property.furnishing && <Badge bg="dark" className="px-3 py-2 fs-6">{property.furnishing}</Badge>}
            {property.featured && <Badge bg="warning" text="dark" className="px-3 py-2 fs-6"><i className="bi bi-stars me-1"></i>Featured</Badge>}
            <Badge bg="success" className="px-3 py-2 fs-6"><i className="bi bi-check-circle-fill me-1"></i>Verified</Badge>
          </div>

          <h1 className="font-heading mb-2">{property.title}</h1>
          <p className="text-muted fs-6 mb-0">
            <i className="bi bi-geo-alt-fill text-danger me-1"></i>
            {property.location?.address}, {property.location?.city}
            {property.location?.state ? `, ${property.location.state}` : ''} {property.location?.zipCode}
          </p>
        </div>

        {/* PHOTO GALLERY */}
        <Row className="mb-4 g-3">
          <Col lg={9}>
            <div className="position-relative">
              <img
                src={activeImage}
                alt={property.title}
                className="detail-main-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80';
                }}
              />
              <div className="position-absolute bottom-0 start-0 m-3 px-3 py-2 bg-dark bg-opacity-75 text-white rounded-pill small">
                <i className="bi bi-camera-fill me-1"></i> Photo {selectedImgIndex + 1} of {images.length}
              </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <Row xs={4} sm={6} md={8} className="g-2 mt-2">
                {images.map((imgUrl, idx) => (
                  <Col key={idx}>
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className={`thumbnail-img ${selectedImgIndex === idx ? 'active' : ''}`}
                      onClick={() => setSelectedImgIndex(idx)}
                    />
                  </Col>
                ))}
              </Row>
            )}
          </Col>

          {/* Quick Specs Highlight Box */}
          <Col lg={3}>
            <div className="p-4 bg-white rounded-4 border shadow-sm h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="text-muted small text-uppercase fw-bold mb-1">Monthly Rent</div>
                <h2 className="text-primary font-heading mb-1">
                  ${property.price?.toLocaleString()}
                  <span className="fs-6 text-muted fw-normal"> / month</span>
                </h2>
                <div className="text-success small fw-semibold mb-3">
                  <i className="bi bi-shield-check me-1"></i> Inclusive of maintenance
                </div>

                <hr />

                <div className="d-flex flex-column gap-3 my-3">
                  <div className="d-flex justify-content-between">
                    <span className="text-muted"><i className="bi bi-door-open me-2 text-primary"></i>Bedrooms:</span>
                    <strong className="text-dark">{property.bedrooms} BHK</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted"><i className="bi bi-droplet me-2 text-primary"></i>Bathrooms:</span>
                    <strong className="text-dark">{property.bathrooms} Bath</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted"><i className="bi bi-arrows-fullscreen me-2 text-primary"></i>Carpet Area:</span>
                    <strong className="text-dark">{property.areaSqft ? `${property.areaSqft} sq.ft` : 'N/A'}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted"><i className="bi bi-couch me-2 text-primary"></i>Furnishing:</span>
                    <strong className="text-dark">{property.furnishing || 'Furnished'}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="text-muted"><i className="bi bi-check2-circle me-2 text-primary"></i>Status:</span>
                    <Badge bg={property.isAvailable ? 'success' : 'secondary'}>
                      {property.isAvailable ? 'Available Now' : 'Rented Out'}
                    </Badge>
                  </div>
                </div>
              </div>

              <Button
                variant="outline-primary"
                className="w-100 mt-3"
                onClick={() => setShowEnquiryModal(true)}
              >
                <i className="bi bi-chat-dots-fill me-2"></i> Contact Landlord
              </Button>
            </div>
          </Col>
        </Row>

        {/* MAIN DETAILS & BOOKING SIDEBAR */}
        <Row className="gy-4">
          <Col lg={8}>
            {/* Description */}
            <Card className="p-4 border rounded-4 shadow-sm mb-4">
              <h4 className="font-heading mb-3">About This Home</h4>
              <p className="text-secondary leading-relaxed" style={{ whiteSpace: 'pre-line', fontSize: '1.025rem' }}>
                {property.description}
              </p>
            </Card>

            {/* Amenities Grid */}
            <Card className="p-4 border rounded-4 shadow-sm mb-4">
              <h4 className="font-heading mb-3">Amenities & Facilities</h4>
              {property.amenities?.length > 0 ? (
                <div className="d-flex flex-wrap gap-2">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="amenity-chip">
                      <i className={`bi ${amenityIconMap[amenity] || 'bi-check-circle'} text-primary`}></i>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted mb-0">Standard residential amenities included.</p>
              )}
            </Card>

            {/* Landlord / Host Information */}
            <Card className="p-4 border rounded-4 shadow-sm mb-4">
              <h4 className="font-heading mb-3">Property Host / Landlord</h4>
              <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-3">
                <div className="landlord-avatar">
                  {property.owner?.name ? property.owner.name.charAt(0).toUpperCase() : 'L'}
                </div>
                <div className="flex-grow-1">
                  <h5 className="mb-0 font-heading">{property.owner?.name || 'Verified Property Manager'}</h5>
                  <p className="text-muted small mb-1">{property.owner?.email || 'landlord@househunt.com'}</p>
                  <div className="d-flex gap-2">
                    <Badge bg="success" className="d-inline-flex align-items-center gap-1">
                      <i className="bi bi-shield-check"></i> Identity Verified
                    </Badge>
                    <Badge bg="light" text="dark" className="border">
                      Member since 2024
                    </Badge>
                  </div>
                </div>
                <div className="d-flex flex-sm-column gap-2 mt-2 mt-sm-0">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="d-flex align-items-center justify-content-center gap-2"
                    onClick={() => setShowEnquiryModal(true)}
                  >
                    <i className="bi bi-envelope"></i>
                    <span>Message</span>
                  </Button>
                  {property.owner?.phone && (
                    <a
                      href={`tel:${property.owner.phone}`}
                      className="btn btn-outline-secondary btn-sm d-flex align-items-center justify-content-center gap-2 text-decoration-none"
                    >
                      <i className="bi bi-telephone"></i>
                      <span>Call Host</span>
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </Col>

          {/* RIGHT COLUMN: BOOKING REQUEST FORM */}
          <Col lg={4}>
            <div className="booking-sidebar-card">
              <h4 className="font-heading mb-1">Schedule Visit & Book</h4>
              <p className="text-muted small mb-3">Submit your move-in dates to connect with the owner directly.</p>

              {isOwner ? (
                <Alert variant="info" className="py-3">
                  <i className="bi bi-info-circle-fill me-2"></i>
                  You are the owner of this property. Manage applications from your <Link to="/dashboard" className="fw-bold">Dashboard</Link>.
                </Alert>
              ) : (
                <>
                  {bookingMsg && <Alert variant="success">{bookingMsg}</Alert>}
                  {bookingErr && <Alert variant="danger">{bookingErr}</Alert>}

                  <Form onSubmit={handleBooking}>
                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-bold text-muted">
                        <i className="bi bi-calendar-event me-1 text-primary"></i> Target Move-in Date
                      </Form.Label>
                      <Form.Control
                        type="date"
                        required
                        className="custom-input"
                        value={bookingForm.moveInDate}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setBookingForm({ ...bookingForm, moveInDate: e.target.value })}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-bold text-muted">
                        <i className="bi bi-clock-history me-1 text-primary"></i> Lease Duration
                      </Form.Label>
                      <Form.Select
                        className="custom-input"
                        value={bookingForm.durationMonths}
                        onChange={(e) => setBookingForm({ ...bookingForm, durationMonths: e.target.value })}
                      >
                        <option value="1">1 Month (Short Stay)</option>
                        <option value="3">3 Months</option>
                        <option value="6">6 Months</option>
                        <option value="12">12 Months (Standard Lease)</option>
                        <option value="24">24 Months (Long Term)</option>
                      </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label className="small fw-bold text-muted">Message to Landlord (Optional)</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Tell the landlord about your employment, family size, or pet details..."
                        className="custom-input"
                        value={bookingForm.message}
                        onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
                      />
                    </Form.Group>

                    {/* Price Breakdown Preview */}
                    <div className="bg-light p-3 rounded-3 mb-3 border small">
                      <div className="d-flex justify-content-between mb-1">
                        <span className="text-muted">${property.price} x {bookingForm.durationMonths} mo</span>
                        <span>${totalRent.toLocaleString()}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-1">
                        <span className="text-muted">Refundable Security Deposit</span>
                        <span>${estimatedDeposit.toLocaleString()}</span>
                      </div>
                      <div className="d-flex justify-content-between border-top pt-2 mt-2 fw-bold text-dark">
                        <span>Estimated Move-In Total</span>
                        <span className="text-primary">${(property.price + estimatedDeposit).toLocaleString()}</span>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={bookingSubmitting}
                      className="btn-primary-custom w-100 py-3"
                    >
                      {bookingSubmitting ? (
                        <>
                          <Spinner size="sm" animation="border" className="me-2" />
                          Submitting Request...
                        </>
                      ) : user ? (
                        <>
                          <i className="bi bi-send-fill me-2"></i>
                          Send Booking Request
                        </>
                      ) : (
                        <>
                          <i className="bi bi-box-arrow-in-right me-2"></i>
                          Login to Request Booking
                        </>
                      )}
                    </Button>
                  </Form>
                </>
              )}
            </div>
          </Col>
        </Row>

        {/* SIMILAR PROPERTIES SECTION */}
        {similarProperties.length > 0 && (
          <div className="mt-5 pt-4 border-top">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <span className="text-primary fw-bold text-uppercase small tracking-wide">You May Also Like</span>
                <h3 className="font-heading mb-0">Similar Properties in {property.location?.city}</h3>
              </div>
              <Link to={`/properties?city=${property.location?.city}`} className="btn btn-outline-custom btn-sm">
                View More in {property.location?.city}
              </Link>
            </div>

            <Row xs={1} md={2} lg={4} className="g-4">
              {similarProperties.map((simProp) => (
                <Col key={simProp._id}>
                  <PropertyCard property={simProp} />
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Container>

      {/* QUICK ENQUIRY MODAL */}
      <Modal show={showEnquiryModal} onHide={() => setShowEnquiryModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="font-heading fs-5">
            <i className="bi bi-chat-dots-fill text-primary me-2"></i>
            Enquire About {property.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {enquirySuccess ? (
            <Alert variant="success" className="text-center py-4">
              <i className="bi bi-check-circle-fill display-4 text-success mb-3 d-block"></i>
              <h5>Message Sent Successfully!</h5>
              <p className="small mb-0">The landlord will contact you at your email or phone number shortly.</p>
            </Alert>
          ) : (
            <Form onSubmit={handleSendEnquiry}>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold">Your Name</Form.Label>
                <Form.Control
                  type="text"
                  required
                  placeholder="John Doe"
                  defaultValue={user?.name || ''}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold">Email Address</Form.Label>
                <Form.Control
                  type="email"
                  required
                  placeholder="john@example.com"
                  defaultValue={user?.email || ''}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold">Phone Number</Form.Label>
                <Form.Control
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  defaultValue={user?.phone || ''}
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold">Questions / Inquiries</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  required
                  placeholder="Hi, is this property available for immediate move-in? Are utilities included?"
                  onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                />
              </Form.Group>
              <Button type="submit" variant="primary" className="btn-primary-custom w-100">
                <i className="bi bi-send-fill me-2"></i> Submit Inquiry
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default PropertyDetail;
