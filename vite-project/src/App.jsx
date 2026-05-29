import React, { useState } from 'react';
import Header from './components/Header';
import Breadcrumbs from './components/Breadcrumbs';
import BillingForm from './components/BillingForm';
import OrderSummary from './components/OrderSummary';
import { Check, Loader2, Sparkles } from 'lucide-react';
import './App.css';

function App() {
  const [currentPlan, setCurrentPlan] = useState('Startup');
  const [isWalletApplied, setIsWalletApplied] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');
  const [toasts, setToasts] = useState([]);
  const [paymentState, setPaymentState] = useState('idle'); 
  const [paymentAmount, setPaymentAmount] = useState(0);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleTogglePlan = () => {
    const newPlan = currentPlan === 'Startup' ? 'Growth' : 'Startup';
    setCurrentPlan(newPlan);
    addToast(`Switched plan to ${newPlan === 'Startup' ? 'Startup Plan' : 'Growth Plan'}`, 'success');
  };

  const handleToggleWallet = () => {
    setIsWalletApplied(!isWalletApplied);
    if (!isWalletApplied) {
      addToast('Wallet balance of ₹500.00 applied to checkout', 'success');
    } else {
      addToast('Wallet balance removed from checkout', 'success');
    }
  };

  
  const handleSelectCoupon = (couponCode) => {
    setSelectedCoupon(couponCode);
    if (couponCode) {
      addToast(`Applied coupon code: ${couponCode}`, 'success');
    } else {
      addToast('Coupon code cleared', 'success');
    }
  };

  
  const handleSaveSuccess = (formData) => {
    addToast(`Billing details for "${formData.companyName}" saved successfully!`, 'success');
  };

  const handleProceedToPayment = (finalAmount) => {
    setPaymentAmount(finalAmount);
    setPaymentState('processing');

  
    setTimeout(() => {
      setPaymentState('success');
      addToast('Payment transaction completed successfully!', 'success');
    }, 2500);
  };

  const handleClosePaymentModal = () => {
    setPaymentState('idle');
  };

  return (
    <div className="app-container">
  
      <Header />

  
      <Breadcrumbs />

    
      <main className="main-content">
        <div className="checkout-grid">
        
          <BillingForm onSaveSuccess={handleSaveSuccess} />

     
          <OrderSummary 
            currentPlan={currentPlan}
            onTogglePlan={handleTogglePlan}
            isWalletApplied={isWalletApplied}
            onToggleWallet={handleToggleWallet}
            selectedCoupon={selectedCoupon}
            onSelectCoupon={handleSelectCoupon}
            onProceedToPayment={handleProceedToPayment}
          />
        </div>
      </main>

     
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <Check className="toast-icon" size={18} />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

     
      {paymentState !== 'idle' && (
        <div className="modal-overlay">
          <div className="payment-modal">
            {paymentState === 'processing' ? (
              <>
                <div className="spinner"></div>
                <h3 className="modal-title">Processing Payment</h3>
                <p className="modal-desc">
                  Please do not refresh or close this window. Securing your connection and routing payment of <strong>₹{paymentAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>...
                </p>
              </>
            ) : (
              <>
                <div className="success-pulse">
                  <Check size={36} strokeWidth={3} />
                </div>
                <h3 className="modal-title">Payment Successful!</h3>
                <p className="modal-desc">
                  Thank you! Your transaction of <strong>₹{paymentAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> has been processed successfully. Your <strong>{currentPlan}</strong> plan has been activated.
                </p>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                  <button className="btn-modal-close" onClick={handleClosePaymentModal}>
                    Go to Dashboard
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
