import React, { useState, useEffect } from 'react';
import { FiCopy, FiCalendar, FiRefreshCw, FiDollarSign, FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './ReferralTool.css';

const ReferralTool = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Mock products data
  const mockProducts = [
    {
      id: 1,
      name: 'Amrutam Nari Sondarya Malt',
      description: 'Natural health supplement for women',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=160&h=160&fit=crop',
      price: 1200,
      commission: 15,
      productCode: 'AMU7382478'
    },
    {
      id: 2,
      name: 'Amrutam Ashwagandha Churna',
      description: 'Ayurvedic immunity booster and stress reliever',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=160&h=160&fit=crop',
      price: 800,
      commission: 20,
      productCode: 'AMU5678901'
    },
    {
      id: 3,
      name: 'Amrutam Brahmi Tablets',
      description: 'Memory and brain health supplement',
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=160&h=160&fit=crop',
      price: 950,
      commission: 18,
      productCode: 'AMU9012345'
    }
  ];

  useEffect(() => {
    setProducts(mockProducts);
    setSelectedProduct(mockProducts[0]);
  }, []);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
  };

  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard!`);
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const generateReferralLink = () => {
    if (!selectedProduct) return '';
    return `https://www.amrutam.global//nari-sondarya-malt?ref=DRLIAM2374`;
  };

  const generateCouponCode = () => {
    if (!selectedProduct) return '';
    return selectedProduct.productCode;
  };

  const stats = [
    {
      title: 'Total Referral',
      value: '255',
      icon: FiCalendar,
      color: '#3b82f6'
    },
    {
      title: 'Total Orders',
      value: '55',
      icon: FiRefreshCw,
      color: '#f59e0b'
    },
    {
      title: 'Total Revenue',
      value: '₹5,540',
      icon: FiDollarSign,
      color: '#10b981'
    },
    {
      title: 'Total Link/Coupon',
      value: '5',
      icon: FiUsers,
      color: '#8b5cf6'
    }
  ];

  return (
    <div className="referral-tool">
      <div className="breadcrumb">
        <span>Affiliate</span>
        <span className="breadcrumb-separator">/</span>
        <span>Referral Tool</span>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">{selectedProduct?.name}</span>
      </div>

      {/* Product Selection */}
      <div className="product-selection-card">
        <h2 className="card-title">Product Link/Coupon</h2>
        <div className="product-selector">
          <div className="form-group">
            <label className="form-label">Enter the name of Product *</label>
            <select
              className="form-select"
              value={selectedProduct?.id || ''}
              onChange={(e) => {
                const product = products.find(p => p.id === parseInt(e.target.value));
                setSelectedProduct(product);
              }}
            >
              {products.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
            <div className="form-helper">
              Enter or Select the name of product you want to refer to your patient.
            </div>
          </div>
        </div>
      </div>

      {/* Product Details and Links */}
      {selectedProduct && (
        <div className="product-card">
          <div className="product-header">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="product-image"
            />
            <div className="product-info">
              <h3>{selectedProduct.name}</h3>
              <p>{selectedProduct.description}</p>
            </div>
          </div>

          <div className="product-links">
            <div className="link-group">
              <label className="form-label">Product Link</label>
              <div className="input-with-button">
                <input
                  type="text"
                  className="link-input"
                  value={generateReferralLink()}
                  readOnly
                />
                <button
                  className="copy-btn"
                  onClick={() => copyToClipboard(generateReferralLink(), 'Product Link')}
                >
                  <FiCopy size={16} />
                  Copy
                </button>
              </div>
            </div>

            <div className="link-group">
              <label className="form-label">Product Coupon Code</label>
              <div className="input-with-button">
                <input
                  type="text"
                  className="link-input"
                  value={generateCouponCode()}
                  readOnly
                />
                <button
                  className="copy-btn"
                  onClick={() => copyToClipboard(generateCouponCode(), 'Coupon Code')}
                >
                  <FiCopy size={16} />
                  Copy
                </button>
              </div>
            </div>
          </div>

          <div className="note">
            Note: Share this Link/Coupon with your patient. For every purchase someone makes using your Link/Coupon. You get credit.
          </div>
        </div>
      )}

      {/* Summary Statistics */}
      <div className="dashboard-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
              <stat.icon size={24} />
            </div>
            <h3>{stat.title}</h3>
            <div className="stat-value">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Cart Discount */}
      <div className="cart-discount-card">
        <h2 className="card-title">Cart Discount</h2>
        <div className="discount-section">
          <label className="form-label">Discount Code</label>
          <div className="input-with-button">
            <input
              type="text"
              className="link-input"
              value="DRLIAM2374"
              readOnly
            />
            <button
              className="copy-btn"
              onClick={() => copyToClipboard('DRLIAM2374', 'Discount Code')}
            >
              <FiCopy size={16} />
              Copy
            </button>
          </div>
          <div className="note">
            Note: Share this Link/Coupon with your patient. For every purchase someone makes using your Link/Coupon. You get credit.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralTool;
