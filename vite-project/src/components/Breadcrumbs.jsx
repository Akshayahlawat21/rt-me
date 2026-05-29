import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function Breadcrumbs() {
  return (
    <div className="breadcrumbs-bar">
      <div className="breadcrumbs-inner">
        <span className="breadcrumb-path">Check out - Review</span>
        <button className="btn-back" onClick={() => alert('Navigating back to pricing plans...')}>
          <ArrowLeft size={16} />
          <span>Back to plans</span>
        </button>
      </div>
    </div>
  );
}