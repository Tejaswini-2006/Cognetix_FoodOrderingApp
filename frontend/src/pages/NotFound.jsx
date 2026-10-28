import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Home, Compass } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <div className="container not-found-container">
        <div className="not-found-card card text-center">
          <div className="not-found-emoji">🍽️ 404</div>
          <h1 className="not-found-title">Oops! Page Not Found</h1>
          <p className="not-found-desc">
            We searched high and low in the kitchen, but couldn't find the dish or page you were looking for.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary btn-md">
              <Home size={18} /> Return Home
            </Link>
            <Link to="/menu" className="btn btn-secondary btn-md">
              <Compass size={18} /> Browse Menu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
