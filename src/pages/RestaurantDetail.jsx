import { useCallback } from 'react';
import { IoStar } from 'react-icons/io5';
import { MdDeliveryDining, MdRestaurantMenu } from 'react-icons/md';
import { useLocation, useNavigate } from 'react-router-dom';
import './RestaurantDetail.css';

const RestaurantDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const restaurant = location.state?.restaurant;

  const handleBack = useCallback(() => {
    navigate('/restaurants');
  }, [navigate]);

 
  if (!restaurant) {
    navigate('/restaurants');
    return null;
  }

  return (
    <div className="detail-container">
      <button onClick={handleBack} className="detail-back-button" type="button">
        &lt;
      </button>

      <div className="detail-image-container">
        {restaurant.logo ? (
          <img 
            src={restaurant.logo} 
            alt={restaurant.restaurant_name}
            className="detail-image"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; font-size: 5rem; opacity: 0.3;"><svg width="120" height="120" viewBox="0 0 24 24" fill="#999"><path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.2-1.1-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/></svg></div>';
            }}
          />
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '5rem', opacity: 0.3 }}>
            <MdRestaurantMenu size={120} color="#999" />
          </div>
        )}
      </div>

      <div className="detail-content">
        <div className="detail-header">
          <div className="detail-info">
            <h1 className="detail-name">{restaurant.restaurant_name}</h1>
            {restaurant.address_complete && restaurant.address_complete !== 'null' && (
              <p className="detail-location">{restaurant.address_complete}</p>
            )}
          </div>
          <div className="detail-rating">
            <IoStar className="rating-star" />
            <span className="rating-value">4.5</span>
          </div>
        </div>

        <div className="detail-offers">
          <MdDeliveryDining className="offers-icon" />
          <span className="offers-text">4 Offers Trending</span>
        </div>

        <div className="detail-description">
          <p>
            Our delicate vanilla cake swirled with chocolate and filled with mocha 
            chocolate chip cream and a layer of dark chocolate ganache
          </p>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;
