import React from 'react';
import { Truck, ShieldCheck, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/currency';

const PriceSummary = ({ subtotalOverride, deliveryFeeOverride, totalOverride }) => {
  const cart = useCart();

  const subtotal = subtotalOverride !== undefined ? subtotalOverride : cart.subtotal;
  const deliveryFee = deliveryFeeOverride !== undefined ? deliveryFeeOverride : cart.deliveryFee;
  const total = totalOverride !== undefined ? totalOverride : cart.finalTotal;
  const freeRemaining = cart.freeDeliveryRemaining;
  const threshold = cart.deliveryThreshold;

  const progressPercent = Math.min(100, (subtotal / threshold) * 100);

  return (
    <div className="price-summary-card card">
      <h3 className="summary-title">Order Summary</h3>

      {/* Free Delivery Banner / Progress */}
      {subtotal > 0 && (
        <div className="free-delivery-box">
          <div className="free-delivery-header">
            <Truck size={16} className="truck-icon" />
            {subtotal >= threshold ? (
              <span className="free-congrats">
                <Sparkles size={14} /> You unlocked <strong>FREE Delivery!</strong>
              </span>
            ) : (
              <span>
                Add <strong>{formatCurrency(freeRemaining)}</strong> more for <strong>FREE Delivery</strong>
              </span>
            )}
          </div>
          <div className="delivery-progress-bar">
            <div
              className="delivery-progress-fill"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Breakdown Rows */}
      <div className="summary-breakdown">
        <div className="summary-row">
          <span className="row-label">Item Subtotal</span>
          <span className="row-val">{formatCurrency(subtotal)}</span>
        </div>

        <div className="summary-row">
          <span className="row-label">Delivery Fee</span>
          <span className="row-val">
            {deliveryFee === 0 ? (
              <span className="free-badge-text">FREE</span>
            ) : (
              formatCurrency(deliveryFee)
            )}
          </span>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-row total-row">
          <span className="total-label">Total to Pay</span>
          <span className="total-val">{formatCurrency(total)}</span>
        </div>
      </div>

      <div className="security-note">
        <ShieldCheck size={16} className="shield-icon" />
        <span>Verified backend pricing & contactless delivery guarantee</span>
      </div>
    </div>
  );
};

export default PriceSummary;
