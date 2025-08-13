import React from 'react';
import EcommerceLayout from '../components/Layouts/EcommerceLayout';

const EcommerceExample = () => {
  const sampleProducts = [
    {
      id: 1,
      title: "Wireless Bluetooth Headphones",
      description: "Premium noise-canceling headphones with 30-hour battery life and crystal-clear sound quality.",
      price: 129.99,
      originalPrice: 199.99,
      discount: 35,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
      category: "electronics",
      rating: 4.8,
      badge: "Best Seller"
    },
    {
      id: 2,
      title: "Smart Fitness Watch",
      description: "Track your health metrics, receive notifications, and monitor your workouts with this advanced smartwatch.",
      price: 249.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
      category: "electronics",
      rating: 4.6
    },
    {
      id: 3,
      title: "Organic Cotton T-Shirt",
      description: "Comfortable and sustainable t-shirt made from 100% organic cotton. Available in multiple colors.",
      price: 29.99,
      originalPrice: 39.99,
      discount: 25,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
      category: "clothing",
      rating: 4.4,
      badge: "Eco-Friendly"
    },
    {
      id: 4,
      title: "Modern Coffee Table",
      description: "Elegant wooden coffee table with storage shelf. Perfect for living rooms and home offices.",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=400&h=300&fit=crop",
      category: "home",
      rating: 4.7
    },
    {
      id: 5,
      title: "Programming Fundamentals Book",
      description: "Comprehensive guide to programming basics, perfect for beginners and intermediate developers.",
      price: 34.99,
      originalPrice: 49.99,
      discount: 30,
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop",
      category: "books",
      rating: 4.9,
      badge: "Bestseller"
    },
    {
      id: 6,
      title: "Yoga Mat Premium",
      description: "Non-slip yoga mat with alignment lines. Perfect for yoga, pilates, and home workouts.",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",
      category: "sports",
      rating: 4.5
    },
    {
      id: 7,
      title: "Wireless Charging Pad",
      description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design for any desk.",
      price: 39.99,
      originalPrice: 59.99,
      discount: 33,
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
      category: "electronics",
      rating: 4.3
    },
    {
      id: 8,
      title: "Designer Sunglasses",
      description: "Stylish sunglasses with UV400 protection and polarized lenses. Multiple frame colors available.",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",
      category: "clothing",
      rating: 4.6
    }
  ];

  return (
    <EcommerceLayout
      products={sampleProducts}
      categoryTitle="Shop Our Premium Collection"
      categoryDescription="Discover high-quality products at unbeatable prices. From electronics to home goods, we have everything you need."
    >
      <div style={{ textAlign: 'center', padding: '2rem', background: 'white', borderRadius: '12px', marginTop: '2rem' }}>
        <h2 style={{ color: '#2d3748', marginBottom: '1rem' }}>Why Choose Our Store?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🚚</div>
            <h3 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>Free Shipping</h3>
            <p style={{ color: '#718096' }}>Free shipping on all orders over $50</p>
          </div>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔄</div>
            <h3 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>Easy Returns</h3>
            <p style={{ color: '#718096' }}>30-day return policy on all items</p>
          </div>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
            <h3 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>Secure Payment</h3>
            <p style={{ color: '#718096' }}>SSL encrypted secure payment processing</p>
          </div>
          <div>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📞</div>
            <h3 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>24/7 Support</h3>
            <p style={{ color: '#718096' }}>Round-the-clock customer support</p>
          </div>
        </div>
      </div>
    </EcommerceLayout>
  );
};

export default EcommerceExample;