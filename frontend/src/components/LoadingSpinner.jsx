import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ text = 'Loading delicious items...' }) => {
  return (
    <div className="loading-spinner-wrapper animate-fade-in">
      <Loader2 size={36} className="spinner-icon" />
      <p className="loading-text">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
