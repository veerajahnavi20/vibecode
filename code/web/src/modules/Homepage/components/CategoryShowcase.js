import React from 'react';
import styled from 'styled-jsx/style';

const Section = styled.section`
  padding: 80px 0;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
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

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-top: 40px;
`;

const CategoryCard = styled.div`
  position: relative;
  height: 300px;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to bottom,
      transparent 0%,
      rgba(0, 0, 0, 0.3) 50%,
      rgba(0, 0, 0, 0.7) 100%
    );
    z-index: 2;
  }
`;

const CategoryImage = styled.div`
  width: 100%;
  height: 100%;
  background: ${props => props.gradient};
  position: relative;
  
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
  
  ${CategoryCard}:hover &::before {
    transform: scale(1.1);
  }
`;

const CategoryContent = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 30px;
  color: white;
  z-index: 3;
`;

const CategoryName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const CategoryDescription = styled.p`
  font-size: 0.9rem;
  opacity: 0.9;
  margin-bottom: 1rem;
`;

const CategoryButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid white;
  padding: 8px 20px;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  
  &:hover {
    background: white;
    color: #2c3e50;
    transform: translateY(-2px);
  }
`;

const CategoryShowcase = () => {
  const categories = [
    {
      id: 1,
      name: "Living Room",
      description: "Sofas, coffee tables, and entertainment units",
      imageUrl: "/images/living-room.jpg",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      link: "/category/living-room"
    },
    {
      id: 2,
      name: "Bedroom",
      description: "Beds, wardrobes, and bedside tables",
      imageUrl: "/images/bedroom.jpg",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      link: "/category/bedroom"
    },
    {
      id: 3,
      name: "Dining Room",
      description: "Tables, chairs, and storage solutions",
      imageUrl: "/images/dining-room.jpg",
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      link: "/category/dining-room"
    },
    {
      id: 4,
      name: "Home Office",
      description: "Desks, chairs, and organizational furniture",
      imageUrl: "/images/home-office.jpg",
      gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      link: "/category/home-office"
    },
    {
      id: 5,
      name: "Outdoor",
      description: "Patio furniture and garden accessories",
      imageUrl: "/images/outdoor.jpg",
      gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      link: "/category/outdoor"
    },
    {
      id: 6,
      name: "Kids Room",
      description: "Children's furniture and storage solutions",
      imageUrl: "/images/kids-room.jpg",
      gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
      link: "/category/kids-room"
    }
  ];

  return (
    <Section>
      <SectionHeader>
        <SectionTitle>Shop by Category</SectionTitle>
        <SectionSubtitle>
          Find the perfect furniture for every room in your home
        </SectionSubtitle>
      </SectionHeader>
      
      <CategoriesGrid>
        {categories.map(category => (
          <CategoryCard 
            key={category.id}
            onClick={() => window.location.href = category.link}
          >
            <CategoryImage 
              imageUrl={category.imageUrl}
              gradient={category.gradient}
            />
            <CategoryContent>
              <CategoryName>{category.name}</CategoryName>
              <CategoryDescription>{category.description}</CategoryDescription>
              <CategoryButton>Explore</CategoryButton>
            </CategoryContent>
          </CategoryCard>
        ))}
      </CategoriesGrid>
    </Section>
  );
};

export default CategoryShowcase;