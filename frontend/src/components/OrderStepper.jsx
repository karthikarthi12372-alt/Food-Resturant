import React from 'react';
import './OrderStepper.css';

const OrderStepper = ({ status }) => {
  const steps = [
    { label: 'Pending', icon: '📝', key: 'Pending' },
    { label: 'Confirmed', icon: '👍', key: 'Confirmed' },
    { label: 'Preparing', icon: '🍳', key: 'Preparing' },
    { label: 'On the Way', icon: '🛵', key: 'OutForDelivery' },
    { label: 'Delivered', icon: '🎁', key: 'Delivered' },
  ];

  if (status === 'Cancelled') {
    return (
      <div className="cancelled-banner glass-panel">
        <span className="banner-icon">❌</span>
        <div>
          <h4>Order Cancelled</h4>
          <p>This order has been cancelled by the restaurant or administrator.</p>
        </div>
      </div>
    );
  }

  // Get index of current status
  const currentStepIndex = steps.findIndex((step) => step.key === status);

  return (
    <div className="stepper-wrapper">
      <div className="stepper-progress-line">
        <div 
          className="stepper-progress-line-fill" 
          style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
        ></div>
      </div>
      <div className="stepper-container">
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isActive = index === currentStepIndex;
          
          return (
            <div 
              key={step.key} 
              className={`step-item ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
            >
              <div className="step-circle glass-panel">
                <span className="step-icon">{step.icon}</span>
              </div>
              <span className="step-label">{step.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderStepper;
