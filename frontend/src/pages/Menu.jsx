import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import FoodCard from '../components/FoodCard';
import FoodDetailModal from '../components/FoodDetailModal';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { SlidersHorizontal, ArrowUpDown, Filter } from 'lucide-react';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [foods, setFoods] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter States
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortOption, setSortOption] = useState('newest');
  const [dietaryFilter, setDietaryFilter] = useState('All');
  const [selectedFood, setSelectedFood] = useState(null);

  // Fetch Category Counts once
  useEffect(() => {
    const fetchCategoryCounts = async () => {
      try {
        const res = await api.get('/foods/categories');
        if (res.data.success) {
          const counts = {};
          let total = 0;
          res.data.data.forEach((c) => {
            counts[c.name] = c.count;
            total += c.count;
          });
          counts['All'] = total;
          setCategoryCounts(counts);
        }
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };

    fetchCategoryCounts();
  }, []);

  // Fetch Food Items based on search, category, sort, and dietary
  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (activeCategory && activeCategory !== 'All') {
          params.append('category', activeCategory);
        }
        if (searchQuery.trim()) {
          params.append('search', searchQuery.trim());
        }
        if (dietaryFilter && dietaryFilter !== 'All') {
          params.append('dietary', dietaryFilter);
        }
        if (sortOption) {
          params.append('sort', sortOption);
        }

        const res = await api.get(`/foods?${params.toString()}`);
        if (res.data.success) {
          setFoods(res.data.data);
        }
      } catch (err) {
        setError('Failed to fetch menu items. Please check backend connection.');
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchFoods();
    }, 250);

    return () => clearTimeout(timer);
  }, [activeCategory, searchQuery, sortOption, dietaryFilter]);

  // Handle category change & update URL
  const handleCategorySelect = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  // Handle search change & update URL
  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (!query) {
      searchParams.delete('search');
    } else {
      searchParams.set('search', query);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="menu-page">
      <div className="container">
        {/* Menu Header */}
        <div className="menu-header">
          <h1 className="menu-title">Our Delicious Menu</h1>
          <p className="menu-subtitle">
            Explore 24+ masterfully crafted dishes prepared with premium ingredients.
          </p>
        </div>

        {/* Category Horizontal Filter Bar */}
        <CategoryFilter
          activeCategory={activeCategory}
          onSelectCategory={handleCategorySelect}
          categoryCounts={categoryCounts}
        />

        {/* Controls Toolbar: Search, Dietary toggle, and Sort */}
        <div className="menu-toolbar card">
          <div className="toolbar-search">
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by dish name or ingredient..."
            />
          </div>

          <div className="toolbar-filters">
            {/* Dietary Toggle */}
            <div className="dietary-filter-group">
              <button
                className={`dietary-btn ${dietaryFilter === 'All' ? 'active' : ''}`}
                onClick={() => setDietaryFilter('All')}
              >
                All Diets
              </button>
              <button
                className={`dietary-btn veg ${dietaryFilter === 'Veg' ? 'active' : ''}`}
                onClick={() => setDietaryFilter('Veg')}
              >
                🌱 Veg Only
              </button>
              <button
                className={`dietary-btn nonveg ${dietaryFilter === 'Non-Veg' ? 'active' : ''}`}
                onClick={() => setDietaryFilter('Non-Veg')}
              >
                🍗 Non-Veg
              </button>
            </div>

            {/* Sort Select */}
            <div className="sort-group">
              <ArrowUpDown size={16} className="sort-icon" />
              <select
                className="sort-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                aria-label="Sort food items"
              >
                <option value="newest">Newest Added</option>
                <option value="rating">Highest Rated ★</option>
                <option value="price-asc">Price: Low to High ($ &rarr; $$$)</option>
                <option value="price-desc">Price: High to Low ($$$ &rarr; $)</option>
                <option value="name-asc">Alphabetical (A - Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="results-count-bar">
          <span>
            Showing <strong>{foods.length}</strong> items in <strong>{activeCategory}</strong>
            {dietaryFilter !== 'All' && ` (${dietaryFilter})`}
          </span>
          {(searchQuery || activeCategory !== 'All' || dietaryFilter !== 'All') && (
            <button
              className="clear-all-filters-btn"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
                setDietaryFilter('All');
                setSearchParams({}, { replace: true });
              }}
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Main Content Area */}
        {loading ? (
          <LoadingSpinner text="Fetching menu items..." />
        ) : error ? (
          <div className="error-box card">
            <p>{error}</p>
          </div>
        ) : foods.length === 0 ? (
          <EmptyState
            type="search"
            title="No Delicious Dishes Match Your Criteria"
            message={`We couldn't find any dishes matching "${searchQuery || activeCategory}". Try selecting another category or resetting filters.`}
            actionText="View All Menu Items"
            actionLink="/menu"
          />
        ) : (
          <div className="food-grid">
            {foods.map((food) => (
              <FoodCard
                key={food._id}
                food={food}
                onQuickView={(f) => setSelectedFood(f)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Food Detail Modal */}
      {selectedFood && (
        <FoodDetailModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      )}
    </div>
  );
};

export default Menu;
