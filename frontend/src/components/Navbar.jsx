import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import {
  ShoppingBag,
  User,
  LogOut,
  Menu as MenuIcon,
  X,
  ShieldCheck,
  ClipboardList,
  UtensilsCrossed
} from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { totalItemsCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="navbar-wrapper">
      <div className="container nav-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={closeMobile}>
          <div className="logo-icon-badge">
            <UtensilsCrossed size={22} className="logo-svg" />
          </div>
          <span className="logo-text">
            Quick<span className="logo-accent">Bite</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Home
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Explore Menu
          </NavLink>
          {isAuthenticated && (
            <NavLink
              to="/my-orders"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              My Orders
            </NavLink>
          )}
          {isAdmin && (
            <NavLink
              to="/admin/orders"
              className={({ isActive }) => (isActive ? 'nav-link admin-nav active' : 'nav-link admin-nav')}
            >
              <ShieldCheck size={16} /> Admin Portal
            </NavLink>
          )}
        </nav>

        {/* Action Controls */}
        <div className="nav-actions">
          {/* Cart Icon Button */}
          <Link to="/cart" className="cart-btn" aria-label="Shopping Cart">
            <ShoppingBag size={22} />
            {totalItemsCount > 0 && (
              <span className="cart-badge animate-badge">{totalItemsCount}</span>
            )}
          </Link>

          {/* User Auth Section */}
          {isAuthenticated ? (
            <div className="user-menu-wrapper">
              <button
                className="user-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                aria-label="User Menu"
              >
                <div className="user-avatar">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="user-name-label">{user?.name?.split(' ')[0]}</span>
              </button>

              {userDropdownOpen && (
                <div className="dropdown-menu card glass">
                  <div className="dropdown-header">
                    <p className="dropdown-name">{user?.name}</p>
                    <p className="dropdown-email">{user?.email}</p>
                    {isAdmin && <span className="admin-tag">Administrator</span>}
                  </div>
                  <div className="dropdown-divider"></div>
                  <Link
                    to="/my-orders"
                    className="dropdown-item"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <ClipboardList size={16} /> My Orders
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin/orders"
                      className="dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <ShieldCheck size={16} /> Admin Orders
                    </Link>
                  )}
                  <div className="dropdown-divider"></div>
                  <button onClick={handleLogout} className="dropdown-item logout-item">
                    <LogOut size={16} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-btns">
              <Link to="/login" className="btn btn-secondary btn-sm">
                Log In
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Hamburger Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer card animate-fade-in">
          <div className="mobile-links">
            <Link to="/" onClick={closeMobile} className="mobile-link">
              Home
            </Link>
            <Link to="/menu" onClick={closeMobile} className="mobile-link">
              Explore Menu
            </Link>
            {isAuthenticated && (
              <Link to="/my-orders" onClick={closeMobile} className="mobile-link">
                My Orders
              </Link>
            )}
            {isAdmin && (
              <Link to="/admin/orders" onClick={closeMobile} className="mobile-link admin-link">
                <ShieldCheck size={18} /> Admin Portal
              </Link>
            )}
            <Link to="/cart" onClick={closeMobile} className="mobile-link cart-link">
              <ShoppingBag size={18} /> View Cart ({totalItemsCount} items)
            </Link>

            <div className="mobile-divider"></div>

            {isAuthenticated ? (
              <div className="mobile-user-section">
                <div className="mobile-user-info">
                  <div className="user-avatar">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="user-name">{user?.name}</div>
                    <div className="user-email">{user?.email}</div>
                  </div>
                </div>
                <button onClick={handleLogout} className="btn btn-secondary btn-block mt-2">
                  <LogOut size={16} /> Sign Out
                </button>
              </div>
            ) : (
              <div className="mobile-auth-grid">
                <Link to="/login" onClick={closeMobile} className="btn btn-secondary btn-block">
                  Log In
                </Link>
                <Link to="/register" onClick={closeMobile} className="btn btn-primary btn-block">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
