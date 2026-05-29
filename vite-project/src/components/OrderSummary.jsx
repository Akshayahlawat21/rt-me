import React, { useState } from 'react';
import { Wallet, Tag, ChevronDown, RefreshCw, Check } from 'lucide-react';

export default function OrderSummary({ 
  currentPlan, 
  onTogglePlan, 
  isWalletApplied, 
  onToggleWallet,
  selectedCoupon,
  onSelectCoupon,
  onProceedToPayment
}) {
  const [isCouponOpen, setIsCouponOpen] = useState(true);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccessMsg, setCouponSuccessMsg] = useState('');

 
  const planInfo = currentPlan === 'Startup' ? {
    price: 4999,
    credits: '5,000 credits/mo.',
    name: 'Startup',
    subtotal: 14999.00,
    nextPlan: 'Growth Plan'
  } : {
    price: 9999,
    credits: '15,000 credits/mo.',
    name: 'Growth Plan',
    subtotal: 29999.00,
    nextPlan: 'Startup'
  };

  
  const subtotal = planInfo.subtotal;
  let tax = 0;
  let discountMsg = '';

  if (currentPlan === 'Startup') {
    if (selectedCoupon === 'WELCOME20') {
  
      tax = 1079.64;
      discountMsg = '20% off on your first month applied (-₹999.80 value)';
    } else if (selectedCoupon === 'ANNUAL50') {
      tax = 2699.82; 
      discountMsg = 'ANNUAL50 selected (0 discount - only valid for annual plans)';
    } else {
      tax = 2699.82; 
    }
  } else {
    
    if (selectedCoupon === 'WELCOME20') {
      tax = 2159.78; 
      discountMsg = '20% off on your first month applied (-₹1,999.80 value)';
    } else {
      tax = 5399.82; 
    }
  }

  const walletDeduction = isWalletApplied ? 500.00 : 0;
  const total = subtotal + tax - walletDeduction;

  const handleApplyCouponCode = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    if (code === 'WELCOME20') {
      onSelectCoupon('WELCOME20');
      setCouponSuccessMsg('Coupon WELCOME20 applied successfully!');
      setCouponError('');
    } else if (code === 'ANNUAL50') {
      onSelectCoupon('ANNUAL50');
      setCouponSuccessMsg('Coupon ANNUAL50 selected (only active on annual plans).');
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try WELCOME20.');
      setCouponSuccessMsg('');
    }
  };

  return (
    <div className="sidebar-stack">
    
      <div className="checkout-card order-summary-card">
        <h3 className="summary-card-title">Order Summary</h3>
        <div className="plan-info-box">
          <div className="plan-price-wrapper">
            <div className="plan-price">
              ₹{planInfo.price.toLocaleString('en-IN')}<span>/month</span>
            </div>
            <div className="plan-credits">{planInfo.credits}</div>
          </div>
          <div className="plan-badge-wrapper">
            <div className="plan-badge-label">SELECTED PLAN</div>
            <div className="plan-badge-name">{planInfo.name}</div>
          </div>
        </div>
        <button className="btn-change-plan" onClick={onTogglePlan}>
          <RefreshCw />
          <span>Upgrade to {planInfo.nextPlan}</span>
        </button>
      </div>

     
      <div className="checkout-card payment-adjustments-card">
       
        <div className={`wallet-row ${isWalletApplied ? 'applied' : ''}`}>
          <div className="wallet-left">
            <div className="wallet-icon-wrapper">
              <Wallet size={20} />
            </div>
            <div className="wallet-info">
              <span className="wallet-title">Wallet Balance</span>
              <span className="wallet-desc">₹500.00 available</span>
            </div>
          </div>
          <button 
            className={`btn-wallet-action ${isWalletApplied ? 'remove' : 'apply'}`}
            onClick={onToggleWallet}
          >
            {isWalletApplied ? 'Remove' : 'Apply'}
          </button>
        </div>

    
        <div className="coupon-container">
          <div className="coupon-header" onClick={() => setIsCouponOpen(!isCouponOpen)}>
            <div className="coupon-header-left">
              <div className="coupon-icon-wrapper" style={selectedCoupon ? { backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)' } : {}}>
                <Tag size={20} />
              </div>
              <span className="coupon-title">Apply Coupon</span>
            </div>
            <ChevronDown className={`coupon-arrow ${isCouponOpen ? 'open' : ''}`} />
          </div>

          <div className={`coupon-content ${isCouponOpen ? 'open' : ''}`}>
            <form onSubmit={handleApplyCouponCode} className="coupon-input-group">
              <input 
                type="text" 
                placeholder="Enter coupon code" 
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value);
                  setCouponError('');
                }}
                className="coupon-input"
              />
              <button type="submit" className="btn-coupon-apply">Apply</button>
            </form>

            {couponError && <div style={{ color: '#ef4444', fontSize: '12px', marginBottom: '12px', fontWeight: '500' }}>{couponError}</div>}
            {couponSuccessMsg && <div style={{ color: 'var(--success-color)', fontSize: '12px', marginBottom: '12px', fontWeight: '500' }}>{couponSuccessMsg}</div>}

            <div className="coupons-list">
             
              <div 
                className={`coupon-option ${selectedCoupon === 'WELCOME20' ? 'selected' : ''}`}
                onClick={() => {
                  onSelectCoupon('WELCOME20');
                  setCouponSuccessMsg('');
                  setCouponError('');
                }}
              >
                <div className="coupon-option-left">
                  <span className="coupon-code-badge">WELCOME20</span>
                  <span className="coupon-discount-text">20% off on your first month</span>
                </div>
                <div className="coupon-radio-outer">
                  <div className="coupon-radio-inner"></div>
                </div>
              </div>

           
              <div 
                className={`coupon-option ${selectedCoupon === 'ANNUAL50' ? 'selected' : ''}`}
                onClick={() => {
                  onSelectCoupon('ANNUAL50');
                  setCouponSuccessMsg('');
                  setCouponError('');
                }}
              >
                <div className="coupon-option-left">
                  <span className="coupon-code-badge">ANNUAL50</span>
                  <span className="coupon-discount-text">50% off on annual plans</span>
                </div>
                <div className="coupon-radio-outer">
                  <div className="coupon-radio-inner"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="checkout-card bill-breakdown-card">
        <div className="breakdown-row">
          <span>Subtotal</span>
          <span>₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
        
        {selectedCoupon === 'WELCOME20' && (
          <div className="breakdown-row discount">
            <span>Coupon Discount (WELCOME20)</span>
            <span>-₹{(currentPlan === 'Startup' ? 999.80 : 1999.80).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
        )}

        {isWalletApplied && (
          <div className="breakdown-row discount">
            <span>Wallet Deduction</span>
            <span>-₹500.00</span>
          </div>
        )}

        <div className="breakdown-row">
          <span>Tax (18% GST)</span>
          <span>₹{tax.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>

        <div className="breakdown-divider"></div>

        <div className="breakdown-row total">
          <span>Total due today</span>
          <span className="total-amount">₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>

        <button className="btn-proceed" onClick={() => onProceedToPayment(total)}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}
