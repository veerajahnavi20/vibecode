import React from 'react';
import styled from 'styled-jsx/style';

const Section = styled.section`
  padding: 80px 0;
  background: white;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const SectionTitle = styled.h2`
  font-size: 3rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.2rem;
  color: #7f8c8d;
  max-width: 600px;
  margin: 0 auto;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-top: 40px;
`;

const ProductCard = styled.div`
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

const ProductImage = styled.div`
  height: 250px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url(${props => props.imageUrl}) center/cover;
    transition: transform 0.3s ease;
  }
  
  ${ProductCard}:hover &::before {
    transform: scale(1.1);
  }
`;

const ProductBadge = styled.span`
  position: absolute;
  top: 15px;
  right: 15px;
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  z-index: 2;
`;

const ProductInfo = styled.div`
  padding: 25px;
`;

const ProductName = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
`;

const ProductDescription = styled.p`
  color: #7f8c8d;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  line-height: 1.5;
`;

const ProductPrice = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
`;

const Price = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: #e74c3c;
`;

const OriginalPrice = styled.span`
  font-size: 1rem;
  color: #bdc3c7;
  text-decoration: line-through;
  margin-left: 10px;
`;

const AddToCartButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  }
`;

const ViewAllButton = styled.button`
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
  padding: 15px 30px;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 40px;
  
  &:hover {
    background: #667eea;
    color: white;
    transform: translateY(-2px);
  }
`;

const FeaturedProducts = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Modern Leather Sofa",
      description: "Premium leather sofa with ergonomic design and built-in USB charging ports",
      price: "$1,299",
      originalPrice: "$1,599",
      imageUrl: "/images/leather-sofa.jpg",
      badge: "Best Seller"
    },
    {
      id: 2,
      name: "Rustic Dining Table",
      description: "Solid oak dining table perfect for family gatherings and dinner parties",
      price: "$899",
      originalPrice: "$1,199",
      imageUrl: "/images/dining-table.jpg",
      badge: "Sale"
    },
    {
      id: 3,
      name: "Minimalist Bed Frame",
      description: "Clean-lined bed frame with upholstered headboard and LED lighting",
      price: "$649",
      originalPrice: "$799",
      imageUrl: "/images/bed-frame.jpg",
      badge: "New"
    },
    {
      id: 4,
      name: "Accent Armchair",
      description: "Stylish accent chair with velvet upholstery and gold-finished legs",
      price: "$449",
      originalPrice: "$599",
      imageUrl: "/images/accent-chair.jpg",
      badge: "Limited"
    }
  ];

  return (
    <Section>
      <SectionHeader>
        <SectionTitle>Featured Products</SectionTitle>
        <SectionSubtitle>
          Discover our most popular pieces that customers love
        </SectionSubtitle>
      </SectionHeader>
      
      <ProductsGrid>
        {featuredProducts.map(product => (
          <ProductCard key={product.id}>
            <ProductImage imageUrl={product.imageUrl}>
              <ProductBadge>{product.badge}</ProductBadge>
            </ProductImage>
            
            <ProductInfo>
              <ProductName>{product.name}</ProductName>
              <ProductDescription>{product.description}</ProductDescription>
              
              <ProductPrice>
                <div>
                  <Price>{product.price}</Price>
                  <OriginalPrice>{product.originalPrice}</OriginalPrice>
                </div>
              </ProductPrice>
              
              <AddToCartButton onClick={() => console.log(`Add ${product.name} to cart`)}>
                Add to Cart
              </AddToCartButton>
            </ProductInfo>
          </ProductCard>
        ))}
      </ProductsGrid>
      
      <div style={{ textAlign: 'center' }}>
        <ViewAllButton onClick={() => window.location.href = '/products'}>
          View All Products
        </ViewAllButton>
      </div>
    </Section>
  );
};

export default FeaturedProducts;