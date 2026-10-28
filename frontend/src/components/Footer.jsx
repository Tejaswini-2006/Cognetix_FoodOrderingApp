import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Phone, Mail, MapPin, Heart, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="container footer-container">
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <Link to="/" className="brand-logo footer-logo">
            <div className="logo-icon-badge">
              <UtensilsCrossed size={20} className="logo-svg" />
            </div>
            <span className="logo-text">
              Quick<span className="logo-accent">Bite</span>
            </span>
          </Link>
          <p className="footer-desc">
            Bringing your favorite restaurant flavors straight to your doorstep with lightning-fast delivery and uncompromising quality.
          </p>
          <div className="delivery-badge-pill">
            <Clock size={16} /> Average Delivery: <strong>30-40 mins</strong>
          </div>
        </div>

        {/* Categories Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li><Link to="/menu?category=Burgers">Gourmet Burgers</Link></li>
            <li><Link to="/menu?category=Pizza">Artisan Pizzas</Link></li>
            <li><Link to="/menu?category=Indian">Royal Indian Curries</Link></li>
            <li><Link to="/menu?category=Chinese">Wok Chinese Specials</Link></li>
            <li><Link to="/menu?category=Desserts">Decadent Desserts</Link></li>
            <li><Link to="/menu?category=Beverages">Refreshing Drinks</Link></li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Explore Menu</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><Link to="/my-orders">Order Tracking</Link></li>
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/register">Create Account</Link></li>
          </ul>
        </div>

        {/* Contact & Hours Column */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact & Hours</h4>
          <div className="contact-item">
            <Clock size={16} className="contact-icon" />
            <div>
              <p className="contact-title">Operating Hours</p>
              <p className="contact-val">Mon - Sun: 10:00 AM - 11:30 PM</p>
            </div>
          </div>
          <div className="contact-item">
            <Phone size={16} className="contact-icon" />
            <div>
              <p className="contact-title">Phone Support</p>
              <p className="contact-val">+1 (800) 555-BITE</p>
            </div>
          </div>
          <div className="contact-item">
            <Mail size={16} className="contact-icon" />
            <div>
              <p className="contact-title">Email Inquiries</p>
              <p className="contact-val">support@quickbite.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container bottom-container">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} QuickBite Food Ordering App. Built for <strong>Cognetix Technology Full Stack Internship</strong> by <strong>Tejaswini Rakhunde</strong>.
          </p>
          <p className="tagline">
            Crafted with <Heart size={14} className="heart-icon" /> for food lovers everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
