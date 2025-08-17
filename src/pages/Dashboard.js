import React from 'react';
import { Link } from 'react-router-dom';
import { FiGrid, FiUsers, FiCalendar, FiMessageSquare } from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Patients',
      value: '156',
      icon: FiUsers,
      color: '#3b82f6',
      link: '/patients'
    },
    {
      title: 'Today\'s Appointments',
      value: '8',
      icon: FiCalendar,
      color: '#f59e0b',
      link: '/appointments'
    },
    {
      title: 'Pending Messages',
      value: '12',
      icon: FiMessageSquare,
      color: '#ef4444',
      link: '/chat'
    },
    {
      title: 'Total Consultations',
      value: '89',
      icon: FiGrid,
      color: '#10b981',
      link: '/consultation'
    }
  ];

  const quickActions = [
    {
      title: 'Schedule Appointment',
      description: 'Book a new patient appointment',
      icon: FiCalendar,
      link: '/appointments',
      color: '#3b82f6'
    },
    {
      title: 'Patient Records',
      description: 'View and manage patient information',
      icon: FiUsers,
      link: '/patients',
      color: '#10b981'
    },
    {
      title: 'Chat with Patients',
      description: 'Respond to patient messages',
      icon: FiMessageSquare,
      link: '/chat',
      color: '#f59e0b'
    },
    {
      title: 'Affiliate Dashboard',
      description: 'Manage referrals and earnings',
      icon: FiGrid,
      link: '/affiliate',
      color: '#8b5cf6'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">Welcome back, Dr. Liam Michael</p>
      </div>

      {/* Statistics Cards */}
      <div className="dashboard-grid">
        {stats.map((stat, index) => (
          <Link key={index} to={stat.link} className="stat-card stat-card-clickable">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
              <stat.icon size={24} />
            </div>
            <h3 className="stat-title">{stat.title}</h3>
            <div className="stat-value">{stat.value}</div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-section">
        <h2 className="section-title">Quick Actions</h2>
        <div className="quick-actions-grid">
          {quickActions.map((action, index) => (
            <Link key={index} to={action.link} className="action-card">
              <div className="action-icon" style={{ backgroundColor: `${action.color}20`, color: action.color }}>
                <action.icon size={24} />
              </div>
              <div className="action-content">
                <h3 className="action-title">{action.title}</h3>
                <p className="action-description">{action.description}</p>
              </div>
              <div className="action-arrow">→</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="recent-activity-section">
        <h2 className="section-title">Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">
              <FiUsers size={20} />
            </div>
            <div className="activity-content">
              <p className="activity-text">New patient Andrea Lalema registered</p>
              <span className="activity-time">2 hours ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">
              <FiCalendar size={20} />
            </div>
            <div className="activity-content">
              <p className="activity-text">Appointment scheduled with Smith Bruklin</p>
              <span className="activity-time">4 hours ago</span>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-icon">
              <FiMessageSquare size={20} />
            </div>
            <div className="activity-content">
              <p className="activity-text">Message received from William Stephin</p>
              <span className="activity-time">6 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
