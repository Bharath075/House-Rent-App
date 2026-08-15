import { useState, useEffect } from 'react';
import { Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const PropertyCard = ({ property, onFavoriteToggle }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    try {
      const favs = JSON.parse(localStorage.getItem('househunt_favorites') || '[]');
      setIsFavorite(favs.includes(property._id));
    } catch (e) {
      setIsFavorite(false);
    }
  }, [property._id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      let favs = JSON.parse(localStorage.getItem('househunt_favorites') || '[]');
      let updated;
      if (favs.includes(property._id)) {
        updated = favs.filter((id) => id !== property._id);
        setIsFavorite(false);
      } else {
        updated = [...favs, property._id];
        setIsFavorite(true);
      }
      localStorage.setItem('househunt_favorites', JSON.stringify(updated));
      window.dispatchEvent(new Event('favoritesUpdated'));
      if (onFavoriteToggle) onFavoriteToggle(property._id, !isFavorite);
    } catch (e) {
      console.error(e);
    }
  };

  const mainImage =
    property.images?.[0] ||
    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';

  const handleImgError = (e) => {
    e.target.onerror = null;
    e.target.src =
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <div className="property-card">
      <div className="property-card-img-wrapper">
        <img
          src={mainImage}
          alt={property.title}
          className="property-card-img"
          onError={handleImgError}
          loading="lazy"
        />

        <span className="property-badge-type">{property.type}</span>

        {property.featured && (
          <span className="property-badge-featured">
            <i className="bi bi-stars me-1"></i>Featured
          </span>
        )}

        <button
          type="button"
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={toggleFavorite}
          aria-label="Save to favorites"
          title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
        >
          <i className={`bi ${isFavorite ? 'bi-heart-fill' : 'bi-heart'}`}></i>
        </button>
      </div>

      <div className="property-card-body">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <div className="property-price">
            ${property.price?.toLocaleString()}
            <span className="property-price-period"> / month</span>
          </div>
          {property.rating && (
            <span className="badge bg-light text-dark border d-flex align-items-center gap-1 font-heading">
              <i className="bi bi-star-fill text-warning"></i>
              {property.rating.toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="property-title" title={property.title}>
          <Link to={`/properties/${property._id}`} className="text-dark">
            {property.title}
          </Link>
        </h3>

        <div className="property-location">
          <i className="bi bi-geo-alt-fill text-primary"></i>
          <span>
            {property.location?.city}
            {property.location?.state ? `, ${property.location.state}` : ''}
          </span>
          {property.furnishing && (
            <Badge bg="light" text="secondary" className="border ms-auto">
              {property.furnishing}
            </Badge>
          )}
        </div>

        <div className="property-specs-strip">
          <div className="property-spec-item" title="Bedrooms">
            <i className="bi bi-door-open"></i>
            <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
          </div>
          <div className="property-spec-item" title="Bathrooms">
            <i className="bi bi-droplet"></i>
            <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}</span>
          </div>
          {property.areaSqft && (
            <div className="property-spec-item" title="Area in square feet">
              <i className="bi bi-arrows-fullscreen"></i>
              <span>{property.areaSqft} sqft</span>
            </div>
          )}
        </div>

        <div className="mt-auto pt-2">
          <Link
            to={`/properties/${property._id}`}
            className="btn btn-primary-custom w-100 py-2"
          >
            <span>View Details</span>
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
