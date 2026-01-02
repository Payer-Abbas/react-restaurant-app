import { useCallback, useEffect, useState } from 'react';
import { FaBirthdayCake } from 'react-icons/fa';
import { GiCupcake } from 'react-icons/gi';
import { IoWalletOutline } from 'react-icons/io5';
import { MdLocalOffer, MdRestaurant } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/Common/ErrorMessage';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import RestaurantCard from '../components/Restaurant/RestaurantCard';
import { useAuth } from '../context/AuthContext';
import { restaurantAPI } from '../services/api';
import './Restaurants.css';

const Restaurants = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRestaurants = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await restaurantAPI.getRestaurants();
      
      // Extract restaurants from the API response
      const restaurantData = response.data?.results || [];
      
      setRestaurants(restaurantData);
    } catch (err) {
      console.error('API Error:', err);
      setError(err.response?.data?.message || 'Failed to fetch restaurants. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  const handleLogout = useCallback(() => {
    logout();
    navigate('/');
  }, [logout, navigate]);

  return (
    <div className="restaurants-container">
      <header className="restaurants-header">
        <div className="header-top">
          <div className="location-info">
            <span className="location-label">Pre Order from 📍</span>
            <h2 className="location-name">Connaught Place</h2>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
        
        <div className="greeting-section">
          <div className="greeting-text">
            <h1 className="greeting-title">Karan</h1>
            <p className="greeting-subtitle">Let's explore this evening</p>
          </div>
          <div className="header-actions">
            <button className="action-button offers-button">
              <MdLocalOffer className="action-icon" />
              <span className="action-label">Offers</span>
            </button>
            <button className="action-button wallet-button">
              <IoWalletOutline className="action-icon" />
              <span className="action-label">Wallet</span>
            </button>
          </div>
        </div>
      </header>

      <div className="restaurants-content">
        {loading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchRestaurants} />
        ) : !Array.isArray(restaurants) || restaurants.length === 0 ? (
          <div className="no-restaurants">
            <p>No restaurants found</p>
          </div>
        ) : (
          <>
            {/* Your taste section */}
            <div className="section-header">
              <h3>Your taste</h3>
              <button className="see-all" onClick={(e) => e.preventDefault()}>see all →</button>
            </div>
            
            <div className="taste-cards">
              <div className="taste-card">
                <div className="taste-image" style={{ background: 'linear-gradient(135deg, #FFE5E5 0%, #FFD1D1 100%)' }}>
                  <MdRestaurant className="taste-emoji" />
                </div>
                <h4 className="taste-name">Nik Baker's</h4>
                <p className="taste-location">Connaught Place, New Delhi</p>
              </div>
              
              <div className="taste-card">
                <div className="taste-image" style={{ background: 'linear-gradient(135deg, #E0F7FA 0%, #B2EBF2 100%)' }}>
                  <GiCupcake className="taste-emoji" />
                </div>
                <h4 className="taste-name">It's Bake</h4>
                <p className="taste-location">Connaught Place, New Delhi</p>
              </div>
              
              <div className="taste-card">
                <div className="taste-image" style={{ background: 'linear-gradient(135deg, #F3E5F5 0%, #E1BEE7 100%)' }}>
                  <FaBirthdayCake className="taste-emoji" />
                </div>
                <h4 className="taste-name">Cakery</h4>
                <p className="taste-location">Connaught Place, New Delhi</p>
              </div>
            </div>

            <div className="carousel-banner">
              <div className="banner-content">
                <h3>VEGGIE FRIENDLY EATERIES</h3>
                <button className="banner-button">Try Now</button>
              </div>
              <div className="banner-image">
                <MdRestaurant className="banner-emoji" />
              </div>
              <div className="carousel-dots">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>

            {/* Popular Ones section */}
            <div className="section-header">
              <h3>Popular Ones</h3>
            </div>
            
            <div className="restaurants-list">
              {restaurants.map((restaurant) => (
                <RestaurantCard 
                  key={restaurant.restaurant_id} 
                  restaurant={restaurant} 
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Restaurants;
