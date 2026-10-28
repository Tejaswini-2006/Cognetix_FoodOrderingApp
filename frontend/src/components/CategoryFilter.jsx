import React from 'react';

const CATEGORIES = [
  { name: 'All', icon: '🍽️', label: 'All Items' },
  { name: 'Burgers', icon: '🍔', label: 'Burgers' },
  { name: 'Pizza', icon: '🍕', label: 'Pizza' },
  { name: 'Indian', icon: '🍛', label: 'Indian' },
  { name: 'Chinese', icon: '🥢', label: 'Chinese' },
  { name: 'Desserts', icon: '🍰', label: 'Desserts' },
  { name: 'Beverages', icon: '🥤', label: 'Beverages' }
];

const CategoryFilter = ({ activeCategory, onSelectCategory, categoryCounts = {} }) => {
  return (
    <div className="category-filter-wrapper">
      <div className="category-scroll-container">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.name;
          const count = categoryCounts[cat.name];

          return (
            <button
              key={cat.name}
              className={`category-pill ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.name)}
            >
              <span className="cat-icon">{cat.icon}</span>
              <span className="cat-label">{cat.label}</span>
              {count !== undefined && count > 0 && (
                <span className="cat-count-badge">{count}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryFilter;
