import React, { useState } from 'react';
import './SubscriptionPlan.css';

const SubscriptionPlan = ({ onSubscribe, onClose }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'yearly'
  const [showBenefits, setShowBenefits] = useState(false);

  const plans = [
    {
      id: 'basic',
      name: 'Basic Plan',
      description: 'Perfect for beginners',
      monthlyPrice: 39.99,
      yearlyPrice: 399.99,
      savings: 20,
      features: [
        'NAD+ 300mg capsules',
        '30-day supply',
        'Free shipping',
        'Basic support',
        '30-day money-back guarantee'
      ],
      popular: false,
      color: '#667eea'
    },
    {
      id: 'pro',
      name: 'Pro Plan',
      description: 'Most popular choice',
      monthlyPrice: 79.99,
      yearlyPrice: 799.99,
      savings: 25,
      features: [
        'NAD+ 1,000mg capsules',
        '30-day supply',
        'Free shipping',
        'Priority support',
        '30-day money-back guarantee',
        'Exclusive health tips',
        'Personalized recommendations'
      ],
      popular: true,
      color: '#764ba2'
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      description: 'Maximum benefits',
      monthlyPrice: 119.99,
      yearlyPrice: 1199.99,
      savings: 30,
      features: [
        'NAD+ 1,500mg capsules',
        '30-day supply',
        'Free express shipping',
        'VIP support',
        '30-day money-back guarantee',
        'Exclusive health tips',
        'Personalized recommendations',
        'Quarterly health consultation',
        'Early access to new products'
      ],
      popular: false,
      color: '#f093fb'
    }
  ];

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
  };

  const handleSubscribe = () => {
    if (selectedPlan) {
      const plan = plans.find(p => p.id === selectedPlan);
      const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
      const cycle = billingCycle === 'monthly' ? 'monthly' : 'yearly';
      
      onSubscribe({
        plan: plan.name,
        price: price,
        cycle: cycle,
        savings: plan.savings
      });
    }
  };

  const toggleBillingCycle = () => {
    setBillingCycle(prev => prev === 'monthly' ? 'yearly' : 'monthly');
  };

  const getPrice = (plan) => {
    return billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
  };

  const getBillingText = () => {
    return billingCycle === 'monthly' ? 'per month' : 'per year';
  };

  return (
    <div className="subscription-overlay">
      <div className="subscription-container">
        <div className="subscription-header">
          <h2>Choose Your Subscription Plan</h2>
          <p>Get the best value with our subscription plans. Cancel anytime.</p>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        {/* Billing Toggle */}
        <div className="billing-toggle">
          <span className={billingCycle === 'monthly' ? 'active' : ''}>Monthly</span>
          <div className="toggle-switch" onClick={toggleBillingCycle}>
            <div className={`toggle-slider ${billingCycle === 'yearly' ? 'yearly' : ''}`}></div>
          </div>
          <span className={billingCycle === 'yearly' ? 'active' : ''}>
            Yearly 
            <span className="savings-badge">Save up to 30%</span>
          </span>
        </div>

        {/* Plans Grid */}
        <div className="plans-grid">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`plan-card ${selectedPlan === plan.id ? 'selected' : ''} ${plan.popular ? 'popular' : ''}`}
              onClick={() => handlePlanSelect(plan.id)}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              
              <div className="plan-header">
                <h3 style={{ color: plan.color }}>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
              </div>

              <div className="plan-pricing">
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">{getPrice(plan)}</span>
                </div>
                <div className="billing-period">{getBillingText()}</div>
                {billingCycle === 'yearly' && (
                  <div className="savings">Save {plan.savings}%</div>
                )}
              </div>

              <div className="plan-features">
                <ul>
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <span className="checkmark">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                className={`plan-select-btn ${selectedPlan === plan.id ? 'selected' : ''}`}
                style={{ backgroundColor: plan.color }}
              >
                {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="subscription-benefits">
          <h3>Why Choose Subscription?</h3>
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">🚚</div>
              <h4>Free Shipping</h4>
              <p>Free shipping on all subscription orders</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">💰</div>
              <h4>Save Money</h4>
              <p>Up to 30% savings with yearly plans</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🔄</div>
              <h4>Flexible</h4>
              <p>Skip, pause, or cancel anytime</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">🎁</div>
              <h4>Exclusive Perks</h4>
              <p>Access to exclusive content and early releases</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="subscription-actions">
          <button 
            className="subscribe-btn"
            onClick={handleSubscribe}
            disabled={!selectedPlan}
          >
            {selectedPlan ? `Subscribe to ${plans.find(p => p.id === selectedPlan)?.name}` : 'Select a Plan'}
          </button>
          <button className="learn-more-btn" onClick={() => setShowBenefits(!showBenefits)}>
            {showBenefits ? 'Hide' : 'Show'} Benefits Details
          </button>
        </div>

        {/* Detailed Benefits */}
        {showBenefits && (
          <div className="detailed-benefits">
            <h4>Subscription Benefits Explained</h4>
            <div className="benefit-details">
              <div className="benefit-detail">
                <h5>🔄 Automatic Delivery</h5>
                <p>Never run out of your NAD+ supplement. We'll automatically ship your order based on your chosen frequency.</p>
              </div>
              <div className="benefit-detail">
                <h5>💰 Significant Savings</h5>
                <p>Save up to 30% compared to one-time purchases. The longer you commit, the more you save.</p>
              </div>
              <div className="benefit-detail">
                <h5>🎯 Personalized Experience</h5>
                <p>Get personalized recommendations and health tips based on your subscription history and preferences.</p>
              </div>
              <div className="benefit-detail">
                <h5>🛡️ Risk-Free</h5>
                <p>30-day money-back guarantee on all subscription orders. Cancel anytime with no penalties.</p>
              </div>
            </div>
          </div>
        )}

        {/* FAQ Section */}
        <div className="subscription-faq">
          <h4>Frequently Asked Questions</h4>
          <div className="faq-items">
            <div className="faq-item">
              <h5>Can I change my plan later?</h5>
              <p>Yes! You can upgrade, downgrade, or change your billing cycle at any time from your account dashboard.</p>
            </div>
            <div className="faq-item">
              <h5>What if I want to skip a delivery?</h5>
              <p>You can skip any delivery up to 3 days before your next shipment date. Just log into your account to manage your deliveries.</p>
            </div>
            <div className="faq-item">
              <h5>Is there a minimum commitment?</h5>
              <p>No minimum commitment required. You can cancel your subscription at any time with no penalties or fees.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPlan;
