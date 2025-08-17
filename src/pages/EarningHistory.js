import React, { useState, useEffect } from 'react';
import { FiSearch, FiRefreshCw, FiFilter, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import './EarningHistory.css';

const EarningHistory = () => {
  const [earnings, setEarnings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Mock earnings data
  const mockEarnings = [
    {
      id: 1,
      productName: 'Amrutam Nari Sondarya Malt',
      productImage: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=80&h=80&fit=crop',
      date: '19 Oct, 2024',
      time: '04:10 PM',
      couponCode: 'AMU2344',
      commission: 15,
      earning: 120,
      status: 'Paid',
      isNew: true
    },
    {
      id: 2,
      productName: 'Amrutam Ashwagandha Churna',
      productImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=80&h=80&fit=crop',
      date: '19 Oct, 2024',
      time: '05:10 PM',
      couponCode: 'AMU5678',
      commission: 15,
      earning: 112,
      status: 'Paid',
      isNew: false
    },
    {
      id: 3,
      productName: 'Amrutam Brahmi Tablets',
      productImage: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=80&h=80&fit=crop',
      date: '18 Oct, 2024',
      time: '06:10 PM',
      couponCode: 'AMU9012',
      commission: 25,
      earning: 82,
      status: 'Pending',
      isNew: false
    }
  ];

  useEffect(() => {
    setEarnings(mockEarnings);
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const filteredEarnings = earnings.filter(earning =>
    earning.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    earning.couponCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'status-paid';
      case 'pending':
        return 'status-pending';
      default:
        return 'status-pending';
    }
  };

  return (
    <div className="earning-history">
      <div className="breadcrumb">
        <span>Affiliate</span>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">Earning History</span>
      </div>

      <div className="page-header">
        <h1 className="page-title">Earning History</h1>
      </div>

      {/* Table Container */}
      <div className="table-container">
        <div className="table-header">
          <div className="table-controls">
            <div className="search-container">
              <FiSearch className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search here"
                className="search-input"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
            <button className="btn-icon" onClick={handleRefresh} disabled={loading}>
              <FiRefreshCw size={20} className={loading ? 'spinning' : ''} />
            </button>
          </div>
          <div className="table-actions">
            <button className="btn-icon">
              <FiArrowUp size={20} />
            </button>
            <button className="btn-icon">
              <FiFilter size={20} />
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: '50px' }}></th>
                <th>S. No.</th>
                <th>Product Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Coupon/Link</th>
                <th>Commission</th>
                <th>Earning</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredEarnings.map((earning, index) => (
                <tr key={earning.id}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>{index + 1}</td>
                  <td>
                    <div className="product-info">
                      <img
                        src={earning.productImage}
                        alt={earning.productName}
                        className="product-image"
                      />
                      <div className="product-details">
                        <span className="product-name">{earning.productName}</span>
                        {earning.isNew && <span className="status-badge status-new">New</span>}
                      </div>
                    </div>
                  </td>
                  <td>{earning.date}</td>
                  <td>{earning.time}</td>
                  <td>{earning.couponCode}</td>
                  <td>{earning.commission}%</td>
                  <td>₹{earning.earning}</td>
                  <td>
                    <span className={`status-badge ${getStatusBadgeClass(earning.status)}`}>
                      {earning.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination">
          <div className="pagination-info">
            Rows per page: 8
          </div>
          <div className="pagination-controls">
            <span className="pagination-info">1-8 of 80</span>
            <button className="pagination-btn" disabled>
              ←
            </button>
            <button className="pagination-btn">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningHistory;
