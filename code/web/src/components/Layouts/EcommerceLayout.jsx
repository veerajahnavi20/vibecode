import React, { useState } from 'react';

const EcommerceLayout = ({ children, products, categoryTitle, categoryDescription }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const categories = ['all', 'electronics', 'clothing', 'home', 'books', 'sports'];

  return (
    <div className="ecommerce-layout">
      <style jsx>{`
        .ecommerce-layout {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #f8fafc;
          min-height: 100vh;
        }

        .hero-banner {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 4rem 2rem;
          text-align: center;
        }

        .hero-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-bottom: 2rem;
        }

        .search-bar {
          max-width: 500px;
          margin: 0 auto;
          position: relative;
        }

        .search-input {
          width: 100%;
          padding: 1rem 1.5rem;
          border: none;
          border-radius: 50px;
          font-size: 1rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .search-button {
          position: absolute;
          right: 0.5rem;
          top: 50%;
          transform: translateY(-50%);
          background: linear-gradient(45deg, #ff6b6b, #ee5a24);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .search-button:hover {
          transform: translateY(-50%) scale(1.05);
        }

        .main-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
        }

        .filters-section {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .filters-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .category-filters {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .category-button {
          padding: 0.5rem 1.5rem;
          border: 2px solid #e2e8f0;
          background: white;
          color: #4a5568;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .category-button.active {
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
          border-color: #667eea;
        }

        .category-button:hover {
          border-color: #667eea;
          color: #667eea;
        }

        .sort-select {
          padding: 0.5rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          color: #4a5568;
          font-weight: 500;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .product-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          position: relative;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .product-image {
          width: 100%;
          height: 250px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.05);
        }

        .product-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: linear-gradient(45deg, #ff6b6b, #ee5a24);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .product-info {
          padding: 1.5rem;
        }

        .product-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #2d3748;
        }

        .product-description {
          color: #718096;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          line-height: 1.5;
        }

        .product-price {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .current-price {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2d3748;
        }

        .original-price {
          font-size: 1rem;
          color: #a0aec0;
          text-decoration: line-through;
        }

        .discount {
          background: #48bb78;
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .product-actions {
          display: flex;
          gap: 0.5rem;
        }

        .add-to-cart {
          flex: 1;
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 0.75rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .add-to-cart:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
        }

        .wishlist-btn {
          background: white;
          border: 2px solid #e2e8f0;
          color: #4a5568;
          padding: 0.75rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .wishlist-btn:hover {
          border-color: #ff6b6b;
          color: #ff6b6b;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .stars {
          color: #f6ad55;
          font-size: 0.9rem;
        }

        .rating-text {
          color: #718096;
          font-size: 0.8rem;
        }

        .quick-view {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 25px;
          cursor: pointer;
          opacity: 0;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .product-card:hover .quick-view {
          opacity: 1;
        }

        .featured-section {
          background: white;
          padding: 3rem 2rem;
          border-radius: 12px;
          margin-bottom: 2rem;
          text-align: center;
        }

        .featured-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #2d3748;
        }

        .featured-description {
          color: #718096;
          margin-bottom: 2rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .cta-section {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 3rem 2rem;
          text-align: center;
          border-radius: 12px;
          margin-bottom: 2rem;
        }

        .cta-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .cta-description {
          margin-bottom: 2rem;
          opacity: 0.9;
        }

        .cta-button {
          background: white;
          color: #667eea;
          border: none;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.1rem;
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2rem;
          }

          .filters-row {
            flex-direction: column;
            align-items: stretch;
          }

          .category-filters {
            justify-content: center;
          }

          .products-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 1rem;
          }
        }
      `}</style>

      <div className="hero-banner">
        <h1 className="hero-title">{categoryTitle || 'Shop Our Products'}</h1>
        <p className="hero-subtitle">{categoryDescription || 'Discover amazing products at unbeatable prices'}</p>
        
        <div className="search-bar">
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search for products..."
          />
          <button className="search-button">🔍</button>
        </div>
      </div>

      <div className="main-content">
        <div className="filters-section">
          <div className="filters-row">
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-button ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
            
            <select 
              className="sort-select" 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <div className="products-grid">
          {products?.map((product, index) => (
            <div key={product.id || index} className="product-card">
              {product.badge && (
                <div className="product-badge">{product.badge}</div>
              )}
              
              <div className="quick-view">Quick View</div>
              
              <img 
                src={product.image} 
                alt={product.title}
                className="product-image"
              />
              
              <div className="product-info">
                <h3 className="product-title">{product.title}</h3>
                <p className="product-description">{product.description}</p>
                
                <div className="product-rating">
                  <div className="stars">★★★★☆</div>
                  <span className="rating-text">({product.rating || 4.2})</span>
                </div>
                
                <div className="product-price">
                  <span className="current-price">${product.price}</span>
                  {product.originalPrice && (
                    <span className="original-price">${product.originalPrice}</span>
                  )}
                  {product.discount && (
                    <span className="discount">{product.discount}% OFF</span>
                  )}
                </div>
                
                <div className="product-actions">
                  <button className="add-to-cart">Add to Cart</button>
                  <button className="wishlist-btn">♡</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="featured-section">
          <h2 className="featured-title">Featured Products</h2>
          <p className="featured-description">
            Our most popular items that customers love. Don't miss out on these amazing deals!
          </p>
        </div>

        <div className="cta-section">
          <h2 className="cta-title">Ready to Shop?</h2>
          <p className="cta-description">
            Join thousands of satisfied customers and start shopping today!
          </p>
          <button className="cta-button">Start Shopping Now</button>
        </div>

        {children}
      </div>
    </div>
  );
};

export default EcommerceLayout;