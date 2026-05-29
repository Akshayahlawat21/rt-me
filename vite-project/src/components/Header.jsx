import React from "react";
import { Search, Sparkles, Plus, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-left">
          <div className="search-container">
            <Search className="search-icon" />
            <input 
              type="text" 
              placeholder="Find influencers to collaborate with" 
              className="search-input"
            />
          </div>
        </div>

         
        <div className="header-right">
          <button className="btn-upgrade">
            <Sparkles size={14} fill="currentColor" />
            <span>Upgrade</span>
          </button>
          
          <button className="btn-create">
            <Plus size={16} strokeWidth={2.5} />
            <span>Create Campaign</span>
          </button>
          
          <div className="user-profile" title="User Profile">
       
            <svg 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="#64748b" 
              strokeWidth="1.5" 
              className="user-avatar-img"
              style={{ padding: '6px', backgroundColor: '#f1f5f9' }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </div>
          
          <button className="btn-menu" aria-label="Toggle Menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}

        
