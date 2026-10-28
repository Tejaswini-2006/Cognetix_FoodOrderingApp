import React from 'react';
import { CheckCircle2, Clock, ChefHat, Bike, PackageCheck, XCircle } from 'lucide-react';

const STEPS = [
  { key: 'Placed', label: 'Order Placed', icon: Clock, desc: 'We received your order' },
  { key: 'Confirmed', label: 'Confirmed', icon: CheckCircle2, desc: 'Restaurant confirmed' },
  { key: 'Preparing', label: 'Preparing', icon: ChefHat, desc: 'Chef is cooking' },
  { key: 'Out for Delivery', label: 'Out for Delivery', icon: Bike, desc: 'Driver is on the way' },
  { key: 'Delivered', label: 'Delivered', icon: PackageCheck, desc: 'Enjoy your meal!' }
];

const OrderStatusStepper = ({ currentStatus }) => {
  if (currentStatus === 'Cancelled') {
    return (
      <div className="order-cancelled-banner card">
        <XCircle size={32} className="cancelled-icon" />
        <div>
          <h4>Order Cancelled</h4>
          <p>This order was cancelled. Please contact support if you have questions.</p>
        </div>
      </div>
    );
  }

  const currentIndex = STEPS.findIndex((s) => s.key === currentStatus);
  const activeIdx = currentIndex >= 0 ? currentIndex : 0;

  return (
    <div className="stepper-wrapper card">
      <div className="stepper-track">
        {STEPS.map((step, idx) => {
          const isCompleted = idx < activeIdx;
          const isCurrent = idx === activeIdx;
          const StepIcon = step.icon;

          return (
            <div
              key={step.key}
              className={`stepper-node ${isCompleted ? 'completed' : ''} ${
                isCurrent ? 'current' : ''
              }`}
            >
              <div className="stepper-indicator">
                <StepIcon size={20} />
              </div>
              <div className="stepper-text">
                <span className="stepper-label">{step.label}</span>
                <span className="stepper-desc">{step.desc}</span>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  className={`stepper-line ${idx < activeIdx ? 'line-completed' : ''}`}
                ></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderStatusStepper;
