import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiGrid, 
  FiUsers, 
  FiCalendar, 
  FiMessageSquare, 
  FiBookOpen, 
  FiCreditCard,
  FiTag,
  FiChevronRight,
  FiChevronDown
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState({
    wallet: false,
    affiliate: false
  });

  // Auto-expand affiliate section when on affiliate pages
  React.useEffect(() => {
    if (isAffiliateActive()) {
      setExpandedSections(prev => ({ ...prev, affiliate: true }));
    }
  }, [location.pathname]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const isAffiliateActive = () => {
    return location.pathname.startsWith('/affiliate') || 
           location.pathname === '/referral-tool' || 
           location.pathname === '/earning-history';
  };

  const isWalletActive = () => {
    return location.pathname === '/wallet';
  };

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FiGrid },
    { path: '/patients', label: 'Patients', icon: FiUsers },
    { path: '/schedule', label: 'Doctor Schedule', icon: FiCalendar },
    { path: '/appointments', label: 'Appointments', icon: FiCalendar },
    { path: '/chat', label: 'Chat', icon: FiMessageSquare },
    { path: '/consultation', label: 'Consultation', icon: FiBookOpen },
    { 
      path: '/wallet', 
      label: 'Wallet', 
      icon: FiCreditCard,
      hasSubmenu: true,
      key: 'wallet'
    },
    { 
      path: '/affiliate', 
      label: 'Affiliate', 
      icon: FiTag,
      hasSubmenu: true,
      key: 'affiliate',
      subItems: [
        { path: '/affiliate', label: 'Dashboard' },
        { path: '/referral-tool', label: 'Referral Tool' },
        { path: '/earning-history', label: 'Earning History' }
      ]
    }
  ];

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3 className="sidebar-title">Main</h3>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <div key={item.path}>
              {item.hasSubmenu ? (
                <div className="nav-section">
                  <button
                    className={`nav-item ${item.key === 'affiliate' ? (isAffiliateActive() ? 'section-active' : '') : (item.key === 'wallet' ? (isWalletActive() ? 'section-active' : '') : '')}`}
                    onClick={() => toggleSection(item.key)}
                  >
                    <item.icon size={20} />
                    <span>{item.label}</span>
                    {expandedSections[item.key] ? (
                      <FiChevronDown size={16} />
                    ) : (
                      <FiChevronRight size={16} />
                    )}
                  </button>
                  
                  {expandedSections[item.key] && item.subItems && (
                    <div className="submenu">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className={`submenu-item ${isActive(subItem.path) ? 'active' : ''}`}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
