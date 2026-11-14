import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import FoodCard from '../components/FoodCard';
import FoodDetailModal from '../components/FoodDetailModal';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  ArrowRight,
  Sparkles,
  Clock,
  ShieldCheck,
  Truck,
  Star,
  Search,
  CheckCircle,
  Percent
} from 'lucide-react';

const CATEGORY_CARDS = [
  { name: 'Burgers', icon: '🍔', desc: 'Juicy, artisanal patties', count: '4 Items', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pizza', icon: '🍕', desc: 'Wood-fired crispy crusts', count: '4 Items', img: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=500&q=80' },
  { name: 'Indian', icon: '🍛', desc: 'Rich curries & royal dum biryani', count: '4 Items', img: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=500&q=80' },
  { name: 'Chinese', icon: '🥢', desc: 'Fiery woks & crystal dim sum', count: '4 Items', img: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=500&q=80' },
  { name: 'Desserts', icon: '🍰', desc: 'Molten cakes & pastries', count: '4 Items', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80' },
  { name: 'Beverages', icon: '🥤', desc: 'Cold brews & crafted lassis', count: '4 Items', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500&q=80' }
];

const REVIEWS = [
  {
    id: 1,
    name: 'Sophia Reynolds',
    rating: 5,
    role: 'Food Blogger & Regular Customer',
    comment: 'QuickBite is hands down the best delivery app in town! The Smash Cheeseburger arrived steaming hot in under 25 minutes. Crispy buns, amazing sauce!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 2,
    name: 'David Chen',
    rating: 5,
    role: 'Software Architect',
    comment: 'The Butter Chicken and Dum Biryani were incredibly authentic. Packaging kept everything fresh without spills. Ordering through the website is seamless.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 3,
    name: 'Emma Watson',
    rating: 5,
    role: 'Graphic Designer',
    comment: 'The Molten Lava Cake was pure perfection! Also love that delivery was free once my cart crossed ₹30. Will definitely order again this weekend.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  }
];

const Home = () => {
  const [popularFoods, setPopularFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPopularFoods = async () => {
      try {
        const response = await api.get('/foods?popular=true');
        if (response.data.success) {
          setPopularFoods(response.data.data.slice(0, 8));
        }
      } catch (err) {
        console.error('Failed to load popular foods:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPopularFoods();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/menu');
    }
  };

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge-pill">
              <Sparkles size={16} className="sparkle-icon" />
              <span>Fastest Food Delivery In Your City</span>
            </div>

            <h1 className="hero-title">
              Craving Delicious Food? We Deliver <span className="highlight-text">Fresh & Hot</span> In Minutes.
            </h1>

            <p className="hero-subtitle">
              Order handcrafted gourmet burgers, wood-fired artisanal pizzas, royal Indian curries, and heavenly desserts straight to your doorstep.
            </p>

            {/* Quick Hero Search Input */}
            <form onSubmit={handleSearchSubmit} className="hero-search-bar card">
              <Search size={20} className="hero-search-icon" />
              <input
                type="text"
                placeholder="Search food items (e.g. Butter Chicken, Burger, Pizza)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="hero-search-input"
              />
              <button type="submit" className="btn btn-primary hero-search-btn">
                Find Food
              </button>
            </form>

            {/* Trust Badges */}
            <div className="hero-trust-row">
              <div className="trust-item">
                <Clock size={18} className="trust-icon" />
                <span>30-40 Min Delivery</span>
              </div>
              <div className="trust-item">
                <Truck size={18} className="trust-icon" />
                <span>Free Delivery Over ₹30</span>
              </div>
              <div className="trust-item">
                <ShieldCheck size={18} className="trust-icon" />
                <span>100% Quality Guaranteed</span>
              </div>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-floating-card card floating-card-top animate-fade-in">
              <Star size={16} className="star-icon fill-gold" />
              <div>
                <strong>4.9 / 5.0 Rating</strong>
                <span>Over 2,500+ happy foodies</span>
              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
              alt="Delicious QuickBite food presentation"
              className="hero-main-img"
            />

            <div className="hero-floating-card card floating-card-bottom animate-fade-in">
              <div className="floating-badge-circle">⚡</div>
              <div>
                <strong>Super Fast Dispatch</strong>
                <span>Kitchen to doorstep tracking</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES SECTION */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-subtitle">Curated Flavors</span>
              <h2 className="section-title">Explore by Category</h2>
            </div>
            <Link to="/menu" className="btn btn-outline btn-sm">
              View All Menus <ArrowRight size={16} />
            </Link>
          </div>

          <div className="categories-grid">
            {CATEGORY_CARDS.map((cat) => (
              <Link
                key={cat.name}
                to={`/menu?category=${cat.name}`}
                className="category-card card"
              >
                <div className="cat-img-box">
                  <img src={cat.img} alt={cat.name} className="cat-bg-img" />
                  <span className="cat-emoji-badge">{cat.icon}</span>
                </div>
                <div className="cat-content">
                  <h3 className="cat-title">{cat.name}</h3>
                  <p className="cat-desc">{cat.desc}</p>
                  <span className="cat-count-link">Explore dishes &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DISHES SECTION */}
      <section className="section popular-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-subtitle">Most Ordered</span>
              <h2 className="section-title">Customer Favorites</h2>
            </div>
            <Link to="/menu" className="btn btn-secondary btn-sm">
              Browse Full Catalog <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner text="Fetching popular delicacies..." />
          ) : (
            <div className="food-grid">
              {popularFoods.map((food) => (
                <FoodCard
                  key={food._id}
                  food={food}
                  onQuickView={(f) => setSelectedFood(f)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROMO / SPECIAL OFFERS BANNER */}
      <section className="section promo-section">
        <div className="container">
          <div className="promo-banner card">
            <div className="promo-content">
              <div className="promo-tag">
                <Percent size={16} /> Special Limited Offer
              </div>
              <h2 className="promo-title">
                Get 20% OFF Your First QuickBite Order!
              </h2>
              <p className="promo-desc">
                Use code <span className="coupon-code">QUICKBITE20</span> at checkout to enjoy discounts on all orders above ₹25. Valid for new and returning users.
              </p>
              <Link to="/menu" className="btn btn-primary btn-lg mt-3">
                Claim Offer & Order Now <ArrowRight size={18} />
              </Link>
            </div>
            <div className="promo-image-box">
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80"
                alt="Promo pizza"
                className="promo-food-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS SECTION */}
      <section className="section reviews-section">
        <div className="container">
          <div className="section-header text-center-header">
            <span className="section-subtitle">Verified Feedback</span>
            <h2 className="section-title">What Our Foodies Say</h2>
            <p className="section-desc">
              Discover why thousands of customers choose QuickBite everyday for their breakfast, lunch, and late-night cravings.
            </p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((review) => (
              <div key={review.id} className="review-card card">
                <div className="review-stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="star-icon fill-gold" />
                  ))}
                </div>
                <p className="review-comment">"{review.comment}"</p>
                <div className="review-user-row">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="review-avatar"
                  />
                  <div>
                    <h4 className="reviewer-name">{review.name}</h4>
                    <span className="reviewer-role">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BANNER */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box card">
            <div className="cta-text-side">
              <h2 className="cta-title">Ready for Your Next Delicious Meal?</h2>
              <p className="cta-subtitle">
                Explore our full menu featuring over 24+ mouth-watering options. Fresh ingredients, chef prepared, fast delivery guaranteed.
              </p>
              <div className="cta-actions">
                <Link to="/menu" className="btn btn-primary btn-lg">
                  Explore Full Menu Now <ArrowRight size={18} />
                </Link>
                <Link to="/register" className="btn btn-secondary btn-lg">
                  Create An Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {selectedFood && (
        <FoodDetailModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      )}
    </div>
  );
};

export default Home;
