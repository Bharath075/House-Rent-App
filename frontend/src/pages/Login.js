import { useState } from 'react';
import { Container, Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (email, password) => {
    setForm({ email, password });
    setError('');
  };

  return (
    <div className="py-5">
      <Container style={{ maxWidth: 460 }}>
        <Card className="p-4 p-md-5 rounded-4 border shadow-md bg-white">
          <div className="text-center mb-4">
            <div className="brand-icon mx-auto mb-3" style={{ width: 48, height: 48, fontSize: '1.5rem' }}>
              <i className="bi bi-house-heart-fill"></i>
            </div>
            <h2 className="font-heading mb-1">Welcome Back</h2>
            <p className="text-muted small">Log in to your HouseHunt account</p>
          </div>

          {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-bold text-muted">Email Address</Form.Label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-muted">
                  <i className="bi bi-envelope"></i>
                </span>
                <Form.Control
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="border-start-0 custom-input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="small fw-bold text-muted">Password</Form.Label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-muted">
                  <i className="bi bi-lock"></i>
                </span>
                <Form.Control
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your password"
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
                  Logging in...
                </>
              ) : (
                'Sign In to Account'
              )}
            </Button>
          </Form>

          {/* Quick Demo Logins Box */}
          <div className="bg-light p-3 rounded-3 border mb-3">
            <div className="small fw-bold text-muted mb-2 text-center text-uppercase" style={{ fontSize: '0.72rem', letterSpacing: '0.05em' }}>
              Quick Demo Accounts (1-Click Fill)
            </div>
            <div className="d-flex flex-column gap-2">
              <Button
                variant="outline-primary"
                size="sm"
                className="d-flex justify-content-between align-items-center py-1"
                onClick={() => fillDemo('tenant@househunt.com', 'tenant123')}
              >
                <span><i className="bi bi-person-fill me-1"></i> Tenant</span>
                <span className="small font-monospace opacity-75">tenant@househunt.com</span>
              </Button>

              <Button
                variant="outline-success"
                size="sm"
                className="d-flex justify-content-between align-items-center py-1"
                onClick={() => fillDemo('landlord@househunt.com', 'landlord123')}
              >
                <span><i className="bi bi-houses me-1"></i> Landlord</span>
                <span className="small font-monospace opacity-75">landlord@househunt.com</span>
              </Button>

              <Button
                variant="outline-danger"
                size="sm"
                className="d-flex justify-content-between align-items-center py-1"
                onClick={() => fillDemo('admin@househunt.com', 'admin123')}
              >
                <span><i className="bi bi-shield-lock-fill me-1"></i> Admin</span>
                <span className="small font-monospace opacity-75">admin@househunt.com</span>
              </Button>
            </div>
          </div>

          <div className="text-center small text-muted">
            Don't have an account?{' '}
            <Link to="/register" className="fw-semibold text-primary text-decoration-none">
              Create one now
            </Link>
          </div>
        </Card>
      </Container>
    </div>
  );
};

export default Login;
