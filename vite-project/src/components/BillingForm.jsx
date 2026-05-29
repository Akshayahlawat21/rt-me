import React, { useState, useEffect } from 'react';

const locationData = {
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik", "Aurangabad"],
  "Karnataka": ["Bengaluru", "Mysuru", "Hubli", "Mangaluru", "Belagavi"],
  "Delhi": ["New Delhi", "Dwarka", "Rohini", "Saket", "Vasant Kunj"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
  "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam"],
  "West Bengal": ["Kolkata", "Howrah", "Darjeeling", "Siliguri", "Asansol"],
  "Uttar Pradesh": ["Noida", "Lucknow", "Kanpur", "Agra", "Ghaziabad", "Varanasi"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"],
  "Haryana": ["Gurugram", "Faridabad", "Panipat", "Ambala", "Karnal"]
};

export default function BillingForm({ onSaveSuccess }) {
  const [formData, setFormData] = useState({
    companyName: 'abhigyan',
    email: 'abhigyan.pandey@getreelax.com',
    gstNumber: '',
    panNumber: '',
    premiseNo: '',
    street: '',
    state: '',
    city: '',
    country: 'India',
    pinCode: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

   useEffect(() => {
    setFormData(prev => ({ ...prev, city: '' }));
  }, [formData.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.premiseNo.trim()) {
      newErrors.premiseNo = 'Premise/House no. is required';
    }
    
    if (!formData.street.trim()) {
      newErrors.street = 'Street address is required';
    }
    
    if (!formData.state) {
      newErrors.state = 'Please select a state';
    }
    
    if (!formData.city) {
      newErrors.city = 'Please select a city';
    }
    
    if (!formData.pinCode.trim()) {
      newErrors.pinCode = 'PIN code is required';
    } else if (!/^\d{6}$/.test(formData.pinCode)) {
      newErrors.pinCode = 'PIN code must be exactly 6 digits';
    }
    if (formData.gstNumber.trim() && formData.gstNumber.trim().length !== 15) {
      newErrors.gstNumber = 'GST Number must be 15 characters (optional)';
    }
    if (formData.panNumber.trim() && formData.panNumber.trim().length !== 10) {
      newErrors.panNumber = 'PAN Number must be 10 characters (optional)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    if (validateForm()) {
      onSaveSuccess(formData);
    }
  };


   const handleCancel = () => {
    if (window.confirm('Reset all changes?')) {
      setFormData({
        companyName: 'abhigyan',
        email: 'abhigyan.pandey@getreelax.com',
        gstNumber: '',
        panNumber: '',
        premiseNo: '',
        street: '',
        state: '',
        city: '',
        country: 'India',
        pinCode: ''
      });
      setErrors({});
      setIsSubmitted(false);
    }
  };

  return (
    <div className="checkout-card billing-card">
      <div className="billing-card-header">
        <h2 className="billing-title">Review your details</h2>
        <h3 className="billing-subtitle">Billing Information</h3>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
         
          <div className="form-group">
            <label className="form-label" htmlFor="companyName">
              Company Name <span style={{ color: 'red', marginLeft: '2px' }}>*</span>
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="Company Name"
              className="form-input"
              style={errors.companyName ? { borderColor: '#ef4444' } : {}}
            />
            {errors.companyName && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.companyName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email <span style={{ color: 'red', marginLeft: '2px' }}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@company.com"
              className="form-input"
              style={errors.email ? { borderColor: '#ef4444' } : {}}
            />
            {errors.email && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.email}</span>}
          </div>

        
          <div className="form-group">
            <label className="form-label" htmlFor="gstNumber">
              GST Number <span className="form-label-optional">(Optional)</span>
            </label>
            <input
              type="text"
              id="gstNumber"
              name="gstNumber"
              value={formData.gstNumber}
              onChange={handleChange}
              placeholder="GST Number"
              className="form-input"
              style={errors.gstNumber ? { borderColor: '#ef4444' } : {}}
            />
            {errors.gstNumber && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.gstNumber}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="panNumber">
              PAN Number <span className="form-label-optional">(Optional)</span>
            </label>
            <input
              type="text"
              id="panNumber"
              name="panNumber"
              value={formData.panNumber}
              onChange={handleChange}
              placeholder="PAN Number"
              className="form-input"
              style={errors.panNumber ? { borderColor: '#ef4444' } : {}}
            />
            {errors.panNumber && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.panNumber}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="premiseNo">
              Premise/House no. <span style={{ color: 'red', marginLeft: '2px' }}>*</span>
            </label>
            <input
              type="text"
              id="premiseNo"
              name="premiseNo"
              value={formData.premiseNo}
              onChange={handleChange}
              placeholder="Premise/House no."
              className="form-input"
              style={errors.premiseNo ? { borderColor: '#ef4444' } : {}}
            />
            {errors.premiseNo && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.premiseNo}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="street">
              Street <span style={{ color: 'red', marginLeft: '2px' }}>*</span>
            </label>
            <input
              type="text"
              id="street"
              name="street"
              value={formData.street}
              onChange={handleChange}
              placeholder="Street"
              className="form-input"
              style={errors.street ? { borderColor: '#ef4444' } : {}}
            />
            {errors.street && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.street}</span>}
          </div>

       
          <div className="form-group">
            <label className="form-label" htmlFor="state">
              State <span style={{ color: 'red', marginLeft: '2px' }}>*</span>
            </label>
            <select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="form-select"
              style={errors.state ? { borderColor: '#ef4444' } : {}}
            >
              <option value="">Select state</option>
              {Object.keys(locationData).map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
            {errors.state && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.state}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="city">
              City <span style={{ color: 'red', marginLeft: '2px' }}>*</span>
            </label>
            <select
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="form-select"
              disabled={!formData.state}
              style={errors.city ? { borderColor: '#ef4444' } : {}}
            >
              <option value="">Select city</option>
              {formData.state && locationData[formData.state]?.map((ct) => (
                <option key={ct} value={ct}>{ct}</option>
              ))}
            </select>
            {errors.city && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.city}</span>}
          </div>

          
          <div className="form-group">
            <label className="form-label" htmlFor="country">
              Country <span style={{ color: 'red', marginLeft: '2px' }}>*</span>
            </label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              disabled
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="pinCode">
              Pin Code <span style={{ color: 'red', marginLeft: '2px' }}>*</span>
            </label>
            <input
              type="text"
              id="pinCode"
              name="pinCode"
              value={formData.pinCode}
              onChange={handleChange}
              placeholder="Pincode"
              maxLength={6}
              className="form-input"
              style={errors.pinCode ? { borderColor: '#ef4444' } : {}}
            />
            {errors.pinCode && <span style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px' }}>{errors.pinCode}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={handleCancel} className="btn-cancel">
            Cancel
          </button>
          <button type="submit" className="btn-save">
            Save Details
          </button>
        </div>
      </form>
    </div>
  );
}
