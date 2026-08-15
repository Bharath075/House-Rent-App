import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Accordion } from 'react-bootstrap';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-4">
      {/* Header */}
      <section className="py-5 bg-white border-bottom mb-5">
        <Container className="text-center">
          <span className="text-primary fw-bold text-uppercase small tracking-wide">Help & Inquiries</span>
          <h1 className="display-5 font-heading my-3">We're Here to Help You Find Home</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: 650 }}>
            Have questions about a property listing, need help scheduling a visit, or want to list multiple rental homes? Reach out to our dedicated support team.
          </p>
        </Container>
      </section>

      <Container className="mb-5">
        <Row className="gy-4">
          {/* Contact Info Cards */}
          <Col lg={4}>
            <div className="d-flex flex-column gap-3">
              <Card className="p-4 rounded-4 border shadow-sm">
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className="category-icon-box bg-primary text-white m-0" style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
                    <i className="bi bi-geo-alt-fill"></i>
                  </div>
                  <div>
                    <h6 className="font-heading mb-0">Our Headquarters</h6>
                    <span className="text-muted small">New York, USA</span>
                  </div>
                </div>
                <p className="text-muted small mb-0">
                  450 Lexington Avenue, Suite 1400<br />New York, NY 10017
                </p>
              </Card>

              <Card className="p-4 rounded-4 border shadow-sm">
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className="category-icon-box bg-success text-white m-0" style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
                    <i className="bi bi-telephone-fill"></i>
                  </div>
                  <div>
                    <h6 className="font-heading mb-0">Call Us Anytime</h6>
                    <span className="text-muted small">Mon - Sat: 8am - 8pm</span>
                  </div>
                </div>
                <p className="text-muted small mb-0">
                  Direct: +1 (800) 555-HUNT<br />Support: +1 (555) 019-2834
                </p>
              </Card>

              <Card className="p-4 rounded-4 border shadow-sm">
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className="category-icon-box bg-warning text-white m-0" style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
                    <i className="bi bi-envelope-fill"></i>
                  </div>
                  <div>
                    <h6 className="font-heading mb-0">Email Support</h6>
                    <span className="text-muted small">24/7 Response Desk</span>
                  </div>
                </div>
                <p className="text-muted small mb-0">
                  help@househunt.com<br />landlords@househunt.com
                </p>
              </Card>
            </div>
          </Col>

          {/* Contact Message Form */}
          <Col lg={8}>
            <Card className="p-4 p-md-5 rounded-4 border shadow-sm">
              <h3 className="font-heading mb-2">Send Us a Direct Message</h3>
              <p className="text-muted small mb-4">Fill in the details below and an agent will reply within 2 business hours.</p>

              {submitted && (
                <Alert variant="success" className="mb-4">
                  <i className="bi bi-check-circle-fill me-2"></i>
                  Thank you! Your message has been sent successfully. We'll be in touch shortly.
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="small fw-bold text-muted">Your Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        required
                        placeholder="John Doe"
                        className="custom-input"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group>
                      <Form.Label className="small fw-bold text-muted">Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="custom-input"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="small fw-bold text-muted">Subject / Query Topic</Form.Label>
                  <Form.Select
                    required
                    className="custom-input"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  >
                    <option value="">Select a topic...</option>
                    <option value="Booking Inquiry">Booking or Visit Inquiry</option>
                    <option value="Landlord Listing">Listing My Property</option>
                    <option value="Payment / Deposit">Deposit or Pricing Question</option>
                    <option value="Technical Support">Technical / Website Support</option>
                    <option value="Other">Other Query</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="small fw-bold text-muted">Message Details</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    required
                    placeholder="Tell us how we can help you..."
                    className="custom-input"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </Form.Group>

                <Button type="submit" className="btn-primary-custom px-4 py-3">
                  <i className="bi bi-send-fill me-2"></i> Send Message
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* FAQ SECTION */}
      <section className="py-5 bg-white border-top">
        <Container style={{ maxWidth: 850 }}>
          <div className="text-center mb-5">
            <span className="text-primary fw-bold text-uppercase small">Got Questions?</span>
            <h2 className="font-heading my-2">Frequently Asked Questions</h2>
            <p className="text-muted">Find quick answers to common queries regarding renting and listing on HouseHunt.</p>
          </div>

          <Accordion defaultActiveKey="0" className="shadow-sm rounded-4 overflow-hidden">
            <Accordion.Item eventKey="0">
              <Accordion.Header>How does booking a rental house on HouseHunt work?</Accordion.Header>
              <Accordion.Body className="text-muted small">
                Once you find a property you like, click <strong>View Details</strong> and submit your target move-in date and desired lease duration in the booking form. The landlord receives your request instantly and can confirm the schedule or message you to finalize the agreement.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>Are there any hidden brokerage or commission fees?</Accordion.Header>
              <Accordion.Body className="text-muted small">
                No! HouseHunt is 100% broker-free. All rent rates and refundable deposit amounts listed are direct from the homeowner or authorized property manager without middleman markups.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2">
              <Accordion.Header>How can landlords list their houses?</Accordion.Header>
              <Accordion.Body className="text-muted small">
                Simply register for an account, click the <strong>+ List Property</strong> button in the navigation bar, enter the house details, amenities, photos, and rent, and submit. Our moderation team reviews the listing to ensure accuracy before publishing.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="3">
              <Accordion.Header>How are properties verified?</Accordion.Header>
              <Accordion.Body className="text-muted small">
                Our platform administrators review all property submissions, cross-check location coordinates, photo authentications, and ownership records to ensure high safety standards for our renters.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Container>
      </section>
    </div>
  );
};

export default Contact;
