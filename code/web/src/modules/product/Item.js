// Imports
import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

// UI Imports
import Card from '../../ui/card/Card'
import H4 from '../../ui/typography/H4'
import { white, grey2, black, primary, grey } from '../../ui/common/colors'

// App Imports
import { routeImage, routes } from '../../setup/routes'

// Component
class Item extends Component {
  constructor(props) {
    super(props)
    this.state = {
      isHovered: false,
      showQuickAdd: false
    }
  }

  handleMouseEnter = () => {
    this.setState({ isHovered: true })
  }

  handleMouseLeave = () => {
    this.setState({ isHovered: false })
  }

  handleQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    // Add to cart logic here
    console.log('Quick add to cart:', this.props.product)
  }

  render() {
    const { name, slug, description, image, price, originalPrice, reviews, isNew, isOnSale } = this.props.product
    const { isHovered } = this.state

    // Mock data for demonstration
    const productData = {
      name: name || 'Personalized Pet Collar',
      slug: slug || 'personalized-pet-collar',
      description: description || 'Premium leather collar with custom embroidery',
      image: image || '/images/collar-main.jpg',
      price: price || 29.99,
      originalPrice: originalPrice || 39.99,
      reviews: reviews || { average: 4.8, count: 127 },
      isNew: isNew || false,
      isOnSale: isOnSale || true
    }

    const discountPercentage = productData.originalPrice 
      ? Math.round(((productData.originalPrice - productData.price) / productData.originalPrice) * 100)
      : 0

    return (
      <Link to={routes.product.path(productData.slug)} style={{ textDecoration: 'none' }}>
        <Card 
          style={{ 
            width: '280px', 
            margin: '1em auto', 
            backgroundColor: white,
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
            boxShadow: isHovered ? '0 8px 25px rgba(0,0,0,0.15)' : '0 2px 10px rgba(0,0,0,0.1)'
          }}
          onMouseEnter={this.handleMouseEnter}
          onMouseLeave={this.handleMouseLeave}
        >
          {/* Product Image Container */}
          <div style={{ position: 'relative' }}>
            <img 
              src={routeImage + productData.image} 
              alt={productData.name} 
              style={{ 
                width: '100%', 
                height: '250px', 
                objectFit: 'cover',
                borderTopLeftRadius: '8px',
                borderTopRightRadius: '8px'
              }}
            />
            
            {/* Badges */}
            <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '5px' }}>
              {productData.isNew && (
                <span style={{
                  backgroundColor: '#4CAF50',
                  color: white,
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '0.7em',
                  fontWeight: 'bold'
                }}>
                  NEW
                </span>
              )}
              {productData.isOnSale && (
                <span style={{
                  backgroundColor: '#f44336',
                  color: white,
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '0.7em',
                  fontWeight: 'bold'
                }}>
                  -{discountPercentage}%
                </span>
              )}
            </div>

            {/* Quick Add Button */}
            {isHovered && (
              <button
                onClick={this.handleQuickAdd}
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '10px',
                  backgroundColor: primary,
                  color: white,
                  border: 'none',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  cursor: 'pointer',
                  fontSize: '1.2em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background-color 0.3s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#5a4fd8'}
                onMouseOut={(e) => e.target.style.backgroundColor = primary}
              >
                🛒
              </button>
            )}
          </div>

          {/* Product Info */}
          <div style={{ padding: '1em 1.2em' }}>
            {/* Product Name */}
            <H4 
              font="secondary" 
              style={{ 
                color: black, 
                marginBottom: '0.5em',
                fontSize: '1.1em',
                lineHeight: '1.3'
              }}
            >
              {productData.name}
            </H4>

            {/* Reviews */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5em' }}>
              <div style={{ display: 'flex', marginRight: '0.5em' }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ 
                    color: i < Math.floor(productData.reviews.average) ? '#FFD700' : grey2,
                    fontSize: '0.8em'
                  }}>
                    ★
                  </span>
                ))}
              </div>
              <span style={{ color: grey2, fontSize: '0.8em' }}>
                ({productData.reviews.count})
              </span>
            </div>

            {/* Description */}
            <p style={{ 
              color: grey2, 
              marginBottom: '1em',
              fontSize: '0.9em',
              lineHeight: '1.4',
              height: '2.8em',
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical'
            }}>
              {productData.description}
            </p>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{ 
                  fontSize: '1.3em', 
                  fontWeight: 'bold', 
                  color: primary 
                }}>
                  ${productData.price}
                </span>
                {productData.originalPrice && (
                  <span style={{ 
                    fontSize: '1em', 
                    textDecoration: 'line-through', 
                    color: grey2, 
                    marginLeft: '0.5em' 
                  }}>
                    ${productData.originalPrice}
                  </span>
                )}
              </div>
              
              {/* Quick View Button */}
              <button
                style={{
                  backgroundColor: 'transparent',
                  color: primary,
                  border: `1px solid ${primary}`,
                  padding: '0.5em 1em',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.8em',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = primary
                  e.target.style.color = white
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = 'transparent'
                  e.target.style.color = primary
                }}
              >
                View Details
              </button>
            </div>
          </div>
        </Card>
      </Link>
    )
  }
}

// Component Properties
Item.propTypes = {
  product: PropTypes.object.isRequired
}

export default Item
