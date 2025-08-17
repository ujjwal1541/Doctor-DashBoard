import React, { useState, useEffect } from 'react';
import { FiCalendar, FiRefreshCw, FiDollarSign, FiUsers, FiSearch, FiFilter, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import axios from 'axios';
import './AffiliateDashboard.css';

const AffiliateDashboard = () => {
  const [timeFilter, setTimeFilter] = useState('month');
  const [statistics, setStatistics] = useState({
    totalCouponClicks: 255,
    totalOrders: 55,
    totalRevenue: 5540,
    totalLinks: 5
  });
  const [referrals, setReferrals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const timeFilters = [
    { key: 'today', label: 'Today So Far' },
    { key: 'week', label: 'Week So Far' },
    { key: 'month', label: 'Month So Far' },
    { key: 'custom', label: 'Custom' }
  ];

  // Mock data for referrals
  const mockReferrals = [
    {
      id: 1,
      patientName: 'Andrea Lalema',
      gender: 'Female',
      visits: 2,
      date: '19 Oct, 2024',
      time: '04:10 PM',
      couponCode: 'AMU2344',
      commission: 15,
      clicks: 2,
      orders: 2,
      revenue: 345,
      isNew: true
    },
    {
      id: 2,
      patientName: 'Smith Bruklin',
      gender: 'Male',
      visits: 4,
      date: '19 Oct, 2024',
      time: '05:10 PM',
      couponCode: 'AMU2344',
      commission: 15,
      clicks: 4,
      orders: 4,
      revenue: 564,
      isNew: false
    },
    {
      id: 3,
      patientName: 'William Stephin',
      gender: 'Female',
      visits: 1,
      date: '18 Oct, 2024',
      time: '06:10 PM',
      couponCode: 'AMU2344',
      commission: 25,
      clicks: 1,
      orders: 1,
      revenue: 200,
      isNew: false
    }
  ];

  useEffect(() => {
    // In a real app, this would fetch data from the API
    setReferrals(mockReferrals);
  }, []);

  const handleTimeFilterChange = (filter) => {
    setTimeFilter(filter);
    // In a real app, this would trigger an API call to fetch data for the selected time period
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    // In a real app, this would filter the referrals based on search term
  };

  const handleRefresh = () => {
    setLoading(true);
    // In a real app, this would refresh the data from the API
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const filteredReferrals = referrals.filter(referral =>
    referral.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    referral.couponCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="affiliate-dashboard">
      <div className="breadcrumb">
        <span>Affiliate</span>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">Dashboard</span>
      </div>

      {/* Time Filter Tabs */}
      <div className="time-filter">
        {timeFilters.map((filter) => (
          <button
            key={filter.key}
            className={`time-tab ${timeFilter === filter.key ? 'active' : ''}`}
            onClick={() => handleTimeFilterChange(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Statistics Cards */}
      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <FiCalendar size={24} />
          </div>
          <h3>Total Coupons clicks</h3>
          <div className="stat-value">{statistics.totalCouponClicks}</div>
          <div className="stat-period">/month</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <FiRefreshCw size={24} />
          </div>
          <h3>Total Orders</h3>
          <div className="stat-value">{statistics.totalOrders}</div>
          <div className="stat-period">/month</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <FiDollarSign size={24} />
          </div>
          <h3>Total Revenue</h3>
          <div className="stat-value">₹{statistics.totalRevenue.toLocaleString()}</div>
          <div className="stat-period">/month</div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <FiUsers size={24} />
          </div>
          <h3>Total Link/Coupon</h3>
          <div className="stat-value">{statistics.totalLinks}</div>
          <div className="stat-period">/month</div>
        </div>
      </div>

      {/* Referral Overview */}
      <div className="table-container">
        <div className="table-header">
          <div className="table-title">Referral Overview</div>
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
                <th>Product Name</th>
                <th>Date</th>
                <th>Time</th>
                <th>Coupon/Link</th>
                <th>Commission</th>
                <th>Clicks</th>
                <th>Orders</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {filteredReferrals.map((referral) => (
                <tr key={referral.id}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>
                    <div className="patient-info">
                      <div className="patient-avatar">
                        <FiUsers size={16} />
                      </div>
                      <div className="patient-details">
                        <span className="patient-name">{referral.patientName}</span>
                        {referral.isNew && <span className="status-badge status-new">New</span>}
                      </div>
                    </div>
                  </td>
                  <td>{referral.date}</td>
                  <td>{referral.time}</td>
                  <td>{referral.couponCode}</td>
                  <td>{referral.commission}%</td>
                  <td>{referral.clicks}</td>
                  <td>{referral.orders}</td>
                  <td>₹{referral.revenue}</td>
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

export default AffiliateDashboard;
