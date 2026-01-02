import { memo } from 'react';
import { IoStar } from 'react-icons/io5';
import { MdDeliveryDining, MdRestaurantMenu } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

const RestaurantCard = memo(({ restaurant }) => {
  const navigate = useNavigate();

  const handleImageError = (e) => {
    e.target.style.display = 'none';
    e.target.nextSibling.style.display = 'flex';
  };

  const handleClick = () => {
    navigate(`/restaurant/${restaurant.restaurant_id}`, {
      state: { restaurant }
    });
  };

  return (
    <div className="restaurant-card" onClick={handleClick}>
      <div className="restaurant-image">
        {restaurant.logo ? (
          <img 
            src={restaurant.logo} 
            alt={restaurant.restaurant_name}
            onError={handleImageError}
            loading="lazy"
          />
        ) : null}
        <div 
          className="placeholder-image" 
          style={{ display: restaurant.logo ? 'none' : 'flex' }}
        >
          <MdRestaurantMenu size={48} />
        </div>
      </div>
      
      <div className="restaurant-info">
        <h4 className="restaurant-name">{restaurant.restaurant_name}</h4>
        <p className="restaurant-cuisine">Cakes, Pastry, Pizzas</p>
        {restaurant.address_complete && restaurant.address_complete !== 'null' && (
          <p className="restaurant-address">{restaurant.address_complete}</p>
        )}
        <div className="restaurant-meta">
          <div className="rating">
            <IoStar className="star" />
            <span className="rating-value">4.5</span>
            <span className="rating-count">(25)</span>
          </div>
          <div className="delivery-info">
            <MdDeliveryDining className="delivery-icon" />
            <span className="delivery-text">Offers trending</span>
          </div>
        </div>
      </div>
      
      <div className="restaurant-price">
        <div className="price-tag">$ 200</div>
        <div className="price-label">For two</div>
      </div>
    </div>
  );
});

RestaurantCard.displayName = 'RestaurantCard';

export default RestaurantCard;
