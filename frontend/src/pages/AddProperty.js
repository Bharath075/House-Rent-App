import { useState } from 'react';
import { Container, Form, Button, Card, Alert, Row, Col, Spinner, Badge } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const commonAmenities = [
  'High-Speed WiFi',
  'Reserved Parking',
  'Swimming Pool',
  'Fitness Center',
  'Central Air Conditioning',
  'Private Balcony',
  'In-Unit Washer/Dryer',
  '24/7 Security Concierge',
  'Pet Friendly',
  'Smart Home System',
  'Dishwasher',
  'Elevator',
  'Private Garden',
];

const emptyForm = {
  title: '',
  description: '',
  type: 'Apartment',
  furnishing: 'Furnished',
  price: '',
  bedrooms: 2,
  bathrooms: 2,
  areaSqft: '',
  selectedAmenities: ['High-Speed WiFi', 'Central Air Conditioning'],
  images: '',
  location: { city: '', state: '', address: '', zipCode: '' },
};

const AddProperty = () => {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setForm({ ...form, location: { ...form.location, [field]: value } });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const toggleAmenity = (amenity) => {
    let current = [...form.selectedAmenities];
    if (current.includes(amenity)) {
      current = current.filter((a) => a !== amenity);
    } else {
      current.push(amenity);
    }
    setForm({ ...form, selectedAmenities: current });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const imageList = form.images
        ? form.images.split(',').map((u) => u.trim()).filter(Boolean)
        : ['https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80'];

      const payload = {
        title: form.title,
        description: form.description,
        type: form.type,
        furnishing: form.furnishing,
        price: Number(form.price),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        areaSqft: form.areaSqft ? Number(form.areaSqft) : undefined,
        amenities: form.selectedAmenities,
        images: imageList,
        location: form.location,
      };

      await api.post('/properties', payload);
      setSuccess('🎉 Property listing submitted successfully! It has been placed in the moderation queue and will appear publicly once approved.');
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit property listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-4">
      <Container style={{ maxWidth: 800 }}>
        <div className="mb-4">
          <Link to="/dashboard" className="text-decoration-none text-muted small">
            <i className="bi bi-arrow-left me-1"></i> Back to Dashboard
          </Link>
          <h1 className="h2 font-heading mt-2 mb-1">List a Rental Property</h1>
          <p className="text-muted mb-0">Fill in the property details to publish your house on HouseHunt.</p>
        </div>

        <Card className="p-4 p-md-5 rounded-4 border shadow-sm bg-white">
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <Form onSubmit={handleSubmit}>
            {/* 1. BASIC INFORMATION */}
            <h5 className="font-heading border-bottom pb-2 mb-3 text-primary">
              1. Basic Information
            </h5>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Property Title</Form.Label>
              <Form.Control
                name="title"
                required
                placeholder="e.g. Modern 2BHK Luxury Apartment with City View"
                value={form.title}
                onChange={handleChange}
                className="custom-input"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                required
                placeholder="Describe neighborhood, nearby subway lines, sun exposure, kitchen fittings, etc."
                value={form.description}
                onChange={handleChange}
                className="custom-input"
              />
            </Form.Group>

            <Row className="g-3 mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">Property Type</Form.Label>
                  <Form.Select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="custom-input"
                  >
                    <option>Apartment</option>
                    <option>House</option>
                    <option>Villa</option>
                    <option>Studio</option>
                    <option>Condo</option>
                    <option>Room</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">Furnishing</Form.Label>
                  <Form.Select
                    name="furnishing"
                    value={form.furnishing}
                    onChange={handleChange}
                    className="custom-input"
                  >
                    <option>Furnished</option>
                    <option>Semi-Furnished</option>
                    <option>Unfurnished</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">Monthly Rent ($)</Form.Label>
                  <Form.Control
                    type="number"
                    min={0}
                    name="price"
                    required
                    placeholder="2500"
                    value={form.price}
                    onChange={handleChange}
                    className="custom-input"
                  />
                </Form.Group>
              </Col>
            </Row>

            {/* 2. SPECIFICATIONS */}
            <h5 className="font-heading border-bottom pb-2 mb-3 mt-4 text-primary">
              2. Dimensions & Rooms
            </h5>

            <Row className="g-3 mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">Bedrooms</Form.Label>
                  <Form.Control
                    type="number"
                    min={1}
                    name="bedrooms"
                    value={form.bedrooms}
                    onChange={handleChange}
                    className="custom-input"
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">Bathrooms</Form.Label>
                  <Form.Control
                    type="number"
                    min={1}
                    name="bathrooms"
                    value={form.bathrooms}
                    onChange={handleChange}
                    className="custom-input"
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">Area (Sq.ft)</Form.Label>
                  <Form.Control
                    type="number"
                    min={50}
                    name="areaSqft"
                    placeholder="1200"
                    value={form.areaSqft}
                    onChange={handleChange}
                    className="custom-input"
                  />
                </Form.Group>
              </Col>
            </Row>

            {/* 3. LOCATION */}
            <h5 className="font-heading border-bottom pb-2 mb-3 mt-4 text-primary">
              3. Location & Address
            </h5>

            <Row className="g-3 mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">City</Form.Label>
                  <Form.Control
                    name="location.city"
                    required
                    placeholder="e.g. New York, Austin, Miami"
                    value={form.location.city}
                    onChange={handleChange}
                    className="custom-input"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">State / Province</Form.Label>
                  <Form.Control
                    name="location.state"
                    placeholder="e.g. NY, TX, FL"
                    value={form.location.state}
                    onChange={handleChange}
                    className="custom-input"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="g-3 mb-3">
              <Col md={8}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">Street Address</Form.Label>
                  <Form.Control
                    name="location.address"
                    required
                    placeholder="e.g. 450 West 42nd Street"
                    value={form.location.address}
                    onChange={handleChange}
                    className="custom-input"
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label className="small fw-bold text-muted">Zip Code</Form.Label>
                  <Form.Control
                    name="location.zipCode"
                    placeholder="10036"
                    value={form.location.zipCode}
                    onChange={handleChange}
                    className="custom-input"
                  />
                </Form.Group>
              </Col>
            </Row>

            {/* 4. AMENITIES */}
            <h5 className="font-heading border-bottom pb-2 mb-3 mt-4 text-primary">
              4. Amenities & Features
            </h5>

            <div className="d-flex flex-wrap gap-2 mb-4">
              {commonAmenities.map((amenity) => {
                const isSelected = form.selectedAmenities.includes(amenity);
                return (
                  <button
                    type="button"
                    key={amenity}
                    className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-outline-secondary'}`}
                    onClick={() => toggleAmenity(amenity)}
                  >
                    <i className={`bi ${isSelected ? 'bi-check-lg' : 'bi-plus'} me-1`}></i>
                    {amenity}
                  </button>
                );
              })}
            </div>

            {/* 5. PHOTOS */}
            <h5 className="font-heading border-bottom pb-2 mb-3 mt-4 text-primary">
              5. Property Images
            </h5>

            <Form.Group className="mb-4">
              <Form.Label className="small fw-bold text-muted">
                Image URLs (comma separated)
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="images"
                placeholder="https://images.unsplash.com/..., https://images.unsplash.com/..."
                value={form.images}
                onChange={handleChange}
                className="custom-input"
              />
              <Form.Text className="text-muted small">
                Paste high-quality online image URLs (e.g. Unsplash, Cloudinary, Imgur). If left blank, default luxury house images will be provided.
              </Form.Text>
            </Form.Group>

            <Button
              type="submit"
              disabled={loading}
              className="btn-primary-custom w-100 py-3"
            >
              {loading ? (
                <>
                  <Spinner size="sm" animation="border" className="me-2" />
                  Submitting Listing...
                </>
              ) : (
                <>
                  <i className="bi bi-cloud-arrow-up-fill me-2"></i>
                  Submit Property for Review
                </>
              )}
            </Button>
          </Form>
        </Card>
      </Container>
    </div>
  );
};

export default AddProperty;
