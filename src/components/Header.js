import React, { useState, useEffect } from 'react';
import { FiMenu, FiSearch, FiBell, FiMessageCircle, FiSettings, FiX } from 'react-icons/fi';
import { useSearch } from '../contexts/SearchContext';
import './Header.css';

const Header = ({ onMenuClick }) => {
  const { 
    globalSearchTerm, 
    setGlobalSearchTerm, 
    searchResults, 
    isSearching, 
    performGlobalSearch, 
    clearSearch 
  } = useSearch();
  const [showSearchResults, setShowSearchResults] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setGlobalSearchTerm(value);
    performGlobalSearch(value);
    setShowSearchResults(value.length > 0);
  };

  const handleResultClick = (result) => {
    // Navigate to the result page
    window.location.href = result.url;
    clearSearch();
    setShowSearchResults(false);
  };

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.search-container')) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <FiMenu size={24} />
        </button>
        <div className="logo">
          <span className="logo-text">AMRUTAM</span>
        </div>
      </div>

      <div className="header-center">
        <div className="search-container">
          <FiSearch className="search-icon" size={20} />
          <input
            type="text"
            placeholder="Search here"
            className="search-input"
            value={globalSearchTerm}
            onChange={handleSearch}
            onFocus={() => globalSearchTerm.length > 0 && setShowSearchResults(true)}
          />
          {globalSearchTerm && (
            <button 
              className="clear-search-btn" 
              onClick={() => {
                clearSearch();
                setShowSearchResults(false);
              }}
            >
              <FiX size={16} />
            </button>
          )}
          
          {/* Search Results Dropdown */}
          {showSearchResults && (
            <div className="search-results-dropdown">
              {isSearching ? (
                <div className="search-loading">
                  <div className="loading-spinner"></div>
                  <span>Searching...</span>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="search-results-list">
                  {searchResults.map((result, index) => (
                    <div
                      key={index}
                      className="search-result-item"
                      onClick={() => handleResultClick(result)}
                    >
                      <div className="result-icon">
                        {result.type === 'product' && '🏥'}
                        {result.type === 'earning' && '💰'}
                        {result.type === 'referral' && '👥'}
                      </div>
                      <div className="result-content">
                        <div className="result-title">{result.title}</div>
                        <div className="result-description">{result.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-results">
                  <span>No results found</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="header-right">
        <div className="notifications">
          <button className="notification-btn">
            <FiMessageCircle size={20} />
            <span className="notification-dot red"></span>
          </button>
          <button className="notification-btn">
            <FiBell size={20} />
            <span className="notification-dot red"></span>
          </button>
        </div>

        <div className="user-profile">
          <div className="user-info">
            <div className="user-name">Dr. Liam Michael</div>
            <div className="user-role">Doctor</div>
          </div>
          <div className="user-avatar">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80&h=80&fit=crop&crop=face"
              alt="Profile"
              className="avatar-image"
            />
          </div>
          <button className="settings-btn">
            <FiSettings size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
