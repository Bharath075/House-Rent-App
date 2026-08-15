import { useEffect, useState, useCallback } from 'react';
import { Container, Row, Col, Form, Button, Spinner, Alert, Pagination, Badge } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';

const initialFilters = {
  search: '',
  city: '',
  type: '',
  furnishing: '',
  minPrice: '',
  maxPrice: '',
  bedrooms: '',
  bathrooms: '',
  sort: '-createdAt',
};

const Properties = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const [filters, setFilters] = useState(() => ({
    search: searchParams.get('search') || '',
    city: searchParams.get('city') || '',
    type: searchParams.get('type') || '',
    furnishing: searchParams.get('furnishing') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    bathrooms: searchParams.get('bathrooms') || '',
    sort: searchParams.get('sort') || '-createdAt',
  }));

  const fetchProperties = useCallback(
    async (targetPage = 1) => {
      setLoading(true);
      setError('');
      try {
        const params = { ...filters, page: targetPage, limit: 9 };
        Object.keys(params).forEach((k) => {
          if (!params[k] && params[k] !== 0) delete params[k];
        });

        const res = await api.get('/properties', { params });
        setProperties(res.data.properties || []);
        setTotal(res.data.total || 0);
        setPages(res.data.pages || 1);
        setPage(res.data.page || 1);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load properties. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    fetchProperties(1);
    // Update URL query params
    const newParams = {};
    Object.keys(filters).forEach((k) => {
      if (filters[k]) newParams[k] = filters[k];
    });
    setSearchParams(newParams);
  }, [filters, fetchProperties, setSearchParams]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleResetFilters = () => {
    setFilters({ ...initialFilters });
  };

  const removeFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: '' }));
  };

  const hasActiveFilters = Object.keys(filters).some(
    (k) => k !== 'sort' && filters[k] !== ''
  );

  return (
    <div className="py-4">
      <Container>
        {/* Page Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 pb-3 border-bottom">
          <div>
            <h1 className="h2 mb-1">Explore Rental Houses & Properties</h1>
            <p className="text-muted mb-0">
              Showing <strong className="text-dark">{total}</strong> verified listings available for rent
            </p>
          </div>

          <div className="d-flex align-items-center gap-3 mt-3 mt-md-0">
            {/* Sort Dropdown */}
            <div className="d-flex align-items-center gap-2">
              <span className="small text-muted text-nowrap">Sort by:</span>
              <Form.Select
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
                size="sm"
                className="custom-input py-1"
                style={{ width: 170 }}
              >
                <option value="-createdAt">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
              </Form.Select>
            </div>

            {/* Grid / List view toggle */}
            <div className="btn-group btn-group-sm">
              <button
                type="button"
                className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
              >
                <i className="bi bi-grid-fill"></i>
              </button>
              <button
                type="button"
                className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => setViewMode('list')}
                title="List View"
              >
                <i className="bi bi-list-task"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="d-flex flex-wrap align-items-center gap-2 mb-4 p-2 bg-white rounded-3 border">
            <span className="small text-muted fw-bold me-1">Active Filters:</span>
            {filters.city && (
              <span className="filter-chip active">
                City: {filters.city}
                <i className="bi bi-x-circle-fill ms-1" onClick={() => removeFilter('city')}></i>
              </span>
            )}
            {filters.type && (
              <span className="filter-chip active">
                Type: {filters.type}
                <i className="bi bi-x-circle-fill ms-1" onClick={() => removeFilter('type')}></i>
              </span>
            )}
            {filters.furnishing && (
              <span className="filter-chip active">
                {filters.furnishing}
                <i className="bi bi-x-circle-fill ms-1" onClick={() => removeFilter('furnishing')}></i>
              </span>
            )}
            {filters.minPrice && (
              <span className="filter-chip active">
                Min: ${filters.minPrice}
                <i className="bi bi-x-circle-fill ms-1" onClick={() => removeFilter('minPrice')}></i>
              </span>
            )}
            {filters.maxPrice && (
              <span className="filter-chip active">
                Max: ${filters.maxPrice}
                <i className="bi bi-x-circle-fill ms-1" onClick={() => removeFilter('maxPrice')}></i>
              </span>
            )}
            {filters.bedrooms && (
              <span className="filter-chip active">
                {filters.bedrooms}+ Beds
                <i className="bi bi-x-circle-fill ms-1" onClick={() => removeFilter('bedrooms')}></i>
              </span>
            )}
            {filters.search && (
              <span className="filter-chip active">
                "{filters.search}"
                <i className="bi bi-x-circle-fill ms-1" onClick={() => removeFilter('search')}></i>
              </span>
            )}
            <Button
              variant="link"
              size="sm"
              className="text-danger small p-0 ms-auto text-decoration-none fw-semibold"
              onClick={handleResetFilters}
            >
              <i className="bi bi-trash3 me-1"></i> Clear All
            </Button>
          </div>
        )}

        <Row>
          {/* LEFT FILTER SIDEBAR */}
          <Col lg={3} className="mb-4">
            <div className="filter-sidebar">
              <div className="filter-title">
                <span><i className="bi bi-funnel-fill text-primary me-2"></i>Filter Houses</span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="btn btn-sm btn-link text-primary text-decoration-none p-0"
                    onClick={handleResetFilters}
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Keyword Search */}
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">Keyword Search</Form.Label>
                <div className="input-group">
                  <span className="input-group-text bg-white border-end-0">
                    <i className="bi bi-search text-muted"></i>
                  </span>
                  <Form.Control
                    type="text"
                    placeholder="e.g. Garden, Skyline, Pool..."
                    name="search"
                    value={filters.search}
                    onChange={handleFilterChange}
                    className="border-start-0 custom-input"
                  />
                </div>
              </Form.Group>

              {/* City Filter */}
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">Location / City</Form.Label>
                <Form.Select
                  name="city"
                  value={filters.city}
                  onChange={handleFilterChange}
                  className="custom-input"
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
                  <option value="Atlanta">Atlanta, GA</option>
                  <option value="Dallas">Dallas, TX</option>
                  <option value="San Francisco">San Francisco, CA</option>
                </Form.Select>
              </Form.Group>

              {/* Property Type */}
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">Property Type</Form.Label>
                <Form.Select
                  name="type"
                  value={filters.type}
                  onChange={handleFilterChange}
                  className="custom-input"
                >
                  <option value="">All Types</option>
                  <option value="Apartment">Apartment</option>
                  <option value="House">Independent House</option>
                  <option value="Villa">Luxury Villa</option>
                  <option value="Studio">Studio Apartment</option>
                  <option value="Condo">Condo / Loft</option>
                  <option value="Room">Private Room</option>
                </Form.Select>
              </Form.Group>

              {/* Furnishing Status */}
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">Furnishing</Form.Label>
                <Form.Select
                  name="furnishing"
                  value={filters.furnishing}
                  onChange={handleFilterChange}
                  className="custom-input"
                >
                  <option value="">Any Furnishing</option>
                  <option value="Furnished">Fully Furnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </Form.Select>
              </Form.Group>

              {/* Price Range */}
              <Form.Group className="mb-3">
                <Form.Label className="small fw-bold text-muted">Monthly Rent ($)</Form.Label>
                <Row className="g-2">
                  <Col xs={6}>
                    <Form.Control
                      type="number"
                      placeholder="Min $"
                      name="minPrice"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      className="custom-input"
                      min={0}
                    />
                  </Col>
                  <Col xs={6}>
                    <Form.Control
                      type="number"
                      placeholder="Max $"
                      name="maxPrice"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      className="custom-input"
                      min={0}
                    />
                  </Col>
                </Row>
              </Form.Group>

              {/* Bedrooms & Bathrooms */}
              <Row className="g-2 mb-4">
                <Col xs={6}>
                  <Form.Group>
                    <Form.Label className="small fw-bold text-muted">Min Beds</Form.Label>
                    <Form.Select
                      name="bedrooms"
                      value={filters.bedrooms}
                      onChange={handleFilterChange}
                      className="custom-input"
                    >
                      <option value="">Any</option>
                      <option value="1">1+ BHK</option>
                      <option value="2">2+ BHK</option>
                      <option value="3">3+ BHK</option>
                      <option value="4">4+ BHK</option>
                      <option value="5">5+ BHK</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col xs={6}>
                  <Form.Group>
                    <Form.Label className="small fw-bold text-muted">Min Baths</Form.Label>
                    <Form.Select
                      name="bathrooms"
                      value={filters.bathrooms}
                      onChange={handleFilterChange}
                      className="custom-input"
                    >
                      <option value="">Any</option>
                      <option value="1">1+ Bath</option>
                      <option value="2">2+ Baths</option>
                      <option value="3">3+ Baths</option>
                      <option value="4">4+ Baths</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>

              <Button
                variant="primary"
                className="btn-primary-custom w-100"
                onClick={() => fetchProperties(1)}
              >
                <i className="bi bi-search me-1"></i> Apply Filters
              </Button>
            </div>
          </Col>

          {/* RIGHT PROPERTIES LISTING AREA */}
          <Col lg={9}>
            {error && <Alert variant="danger">{error}</Alert>}

            {loading ? (
              <div className="text-center py-5 bg-white rounded-3 border">
                <Spinner animation="border" variant="primary" />
                <p className="text-muted mt-3 mb-0">Searching available properties...</p>
              </div>
            ) : properties.length === 0 ? (
              <div className="text-center py-5 px-4 bg-white rounded-3 border">
                <div className="display-4 text-muted mb-3">
                  <i className="bi bi-search"></i>
                </div>
                <h4 className="font-heading">No Properties Found</h4>
                <p className="text-muted mb-4 max-w-md mx-auto">
                  We couldn't find any rental properties matching your current filter criteria. Try adjusting your search keywords, budget, or location filters.
                </p>
                <Button variant="primary" className="btn-primary-custom" onClick={handleResetFilters}>
                  <i className="bi bi-arrow-counterclockwise me-1"></i> Reset All Filters
                </Button>
              </div>
            ) : (
              <>
                {viewMode === 'grid' ? (
                  <Row xs={1} md={2} lg={3} className="g-4">
                    {properties.map((p) => (
                      <Col key={p._id}>
                        <PropertyCard property={p} />
                      </Col>
                    ))}
                  </Row>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {properties.map((p) => (
                      <div key={p._id} className="card border rounded-3 p-3 shadow-sm flex-md-row gap-3 align-items-md-center">
                        <img
                          src={p.images?.[0] || 'https://placehold.co/300x200?text=House'}
                          alt={p.title}
                          style={{ width: 220, height: 150, objectFit: 'cover', borderRadius: 8 }}
                        />
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <Badge bg="primary" className="mb-1">{p.type}</Badge>
                              <h5 className="font-heading mb-1">{p.title}</h5>
                              <p className="text-muted small mb-2">
                                <i className="bi bi-geo-alt-fill text-danger me-1"></i>
                                {p.location?.address}, {p.location?.city}, {p.location?.state}
                              </p>
                            </div>
                            <div className="text-end">
                              <h4 className="text-primary font-heading mb-0">${p.price?.toLocaleString()}</h4>
                              <span className="text-muted small">/ month</span>
                            </div>
                          </div>

                          <div className="d-flex gap-3 text-muted small border-top pt-2">
                            <span><i className="bi bi-door-open me-1"></i>{p.bedrooms} Beds</span>
                            <span><i className="bi bi-droplet me-1"></i>{p.bathrooms} Baths</span>
                            {p.areaSqft && <span><i className="bi bi-arrows-fullscreen me-1"></i>{p.areaSqft} sqft</span>}
                            {p.furnishing && <span className="ms-auto badge bg-light text-dark border">{p.furnishing}</span>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* PAGINATION */}
                {pages > 1 && (
                  <div className="d-flex justify-content-center mt-5">
                    <Pagination>
                      <Pagination.Prev
                        disabled={page === 1}
                        onClick={() => fetchProperties(page - 1)}
                      />
                      {Array.from({ length: pages }, (_, i) => (
                        <Pagination.Item
                          key={i + 1}
                          active={i + 1 === page}
                          onClick={() => fetchProperties(i + 1)}
                        >
                          {i + 1}
                        </Pagination.Item>
                      ))}
                      <Pagination.Next
                        disabled={page === pages}
                        onClick={() => fetchProperties(page + 1)}
                      />
                    </Pagination>
                  </div>
                )}
              </>
            )}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Properties;
