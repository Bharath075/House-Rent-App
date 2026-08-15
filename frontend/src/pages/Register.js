import { useState } from 'react';
import { Container, Form, Button, Card, Alert, Spinner, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5">
      <Container style={{ maxWidth: 480 }}>
        <Card className="p-4 p-md-5 rounded-4 border shadow-md bg-white">
          <div className="text-center mb-4">
            <div className="brand-icon mx-auto mb-3" style={{ width: 48, height: 48, fontSize: '1.5rem' }}>
              <i className="bi bi-house-heart-fill"></i>
            </div>
            <h2 className="font-heading mb-1">Create an Account</h2>
            <p className="text-muted small">Join HouseHunt to rent, book and list homes</p>
          </div>

          {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Full Name</Form.Label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-muted">
                  <i className="bi bi-person"></i>
                </span>
                <Form.Control
                  type="text"
                  required
                  placeholder="Sarah Jenkins"
                  className="border-start-0 custom-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Email Address</Form.Label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-muted">
                  <i className="bi bi-envelope"></i>
                </span>
                <Form.Control
                  type="email"
                  required
                  placeholder="sarah@example.com"
                  className="border-start-0 custom-input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Phone Number</Form.Label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-muted">
                  <i className="bi bi-telephone"></i>
                </span>
                <Form.Control
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="border-start-0 custom-input"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="small fw-bold text-muted">Create Password</Form.Label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-muted">
                  <i className="bi bi-lock"></i>
                </span>
                <Form.Control
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  placeholder="Min. 6 characters"
                  className="border-start-0 border-end-0 custom-input"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
                <button
                  type="button"
                  className="input-group-text bg-white border-start-0 text-muted"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
              </div>
            </Form.Group>

            <Button
              type="submit"
              className="btn-primary-custom w-100 py-3 mb-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" animation="border" className="me-2" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
          </Form>

          <div className="text-center small text-muted">
            Already have an account?{' '}
            <Link to="/login" className="fw-semibold text-primary text-decoration-none">
              Sign In
            </Link>
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default Register;
