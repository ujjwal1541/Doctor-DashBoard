import React, { createContext, useContext, useState } from 'react';

const SearchContext = createContext();

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};

export const SearchProvider = ({ children }) => {
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const performGlobalSearch = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    // Simulate search across different data types
    // In a real app, this would search across products, referrals, earnings, etc.
    setTimeout(() => {
      const mockResults = [
        {
          type: 'product',
          id: 1,
          title: 'Amrutam Nari Sondarya Malt',
          description: 'Natural health supplement for women',
          url: '/referral-tool'
        },
        {
          type: 'earning',
          id: 2,
          title: 'Earning Record',
          description: 'Commission from Nari Sondarya Malt referral',
          url: '/earning-history'
        },
        {
          type: 'referral',
          id: 3,
          title: 'Patient Referral',
          description: 'Andrea Lalema - Nari Sondarya Malt',
          url: '/affiliate'
        }
      ].filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );

      setSearchResults(mockResults);
      setIsSearching(false);
    }, 300);
  };

  const clearSearch = () => {
    setGlobalSearchTerm('');
    setSearchResults([]);
  };

  const value = {
    globalSearchTerm,
    setGlobalSearchTerm,
    searchResults,
    isSearching,
    performGlobalSearch,
    clearSearch
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};
