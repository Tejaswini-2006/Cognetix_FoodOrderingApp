import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search, ClipboardList, Utensils } from 'lucide-react';

const iconsMap = {
  cart: ShoppingBag,
  search: Search,
  orders: ClipboardList,
  food: Utensils
};

const EmptyState = ({
  type = 'food',
  title = 'No Items Found',
  message = 'Try searching with different keywords or exploring other categories.',
  actionText = 'Browse Menu',
  actionLink = '/menu'
}) => {
  const IconComponent = iconsMap[type] || Utensils;

  return (
    <div className="empty-state-card card animate-fade-in">
      <div className="empty-state-icon-circle">
        <IconComponent size={36} className="empty-state-svg" />
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-msg">{message}</p>
      {actionText && actionLink && (
        <Link to={actionLink} className="btn btn-primary btn-sm mt-3">
          {actionText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
