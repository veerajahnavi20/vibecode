// Imports
import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Redirect, withRouter } from 'react-router-dom'
import { Helmet } from 'react-helmet'

// UI Imports
import { Grid, GridCell } from '../../ui/grid'
import Card from '../../ui/card/Card'
import { H2, H3, H4 } from '../../ui/typography'
import { grey, grey2, primary, white, black } from '../../ui/common/colors'

// App Imports
import { routeImage, routes } from '../../setup/routes'
import { renderIf } from '../../setup/helpers'
import { get } from './api/actions'
import Loading from '../common/Loading'
import Related from './Related'

// Component
class Detail extends PureComponent {
  constructor(props) {
    super(props)
    this.state = {
      selectedSize: 'medium',
      quantity: 1,
      selectedImage: 0,
      selectedVideo: null
    }
  }

  // Runs on server only for SSR
  static fetchData({ store, params }) {
    return store.dispatch(get(params.slug))
  }

  // Runs on client only
  componentDidMount() {
    this.refresh(this.props.match.params.slug)
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.match.params.slug !== this.props.match.params.slug) {
      this.refresh(nextProps.match.params.slug)
    }
  }

  refresh = (slug) => {
    this.props.get(slug)
  }

  handleSizeChange = (size) => {
    this.setState({ selectedSize: size })
  }

  handleQuantityChange = (change) => {
    const newQuantity = Math.max(1, this.state.quantity + change)
    this.setState({ quantity: newQuantity })
  }

  handleImageSelect = (index) => {
    this.setState({ selectedImage: index, selectedVideo: null })
  }

  handleVideoSelect = (videoIndex) => {
    this.setState({ selectedVideo: videoIndex, selectedImage: 0 })
  }

  handleAddToCart = () => {
    // Add to cart logic here
    console.log('Adding to cart:', {
      product: this.props.product.item,
      size: this.state.selectedSize,
      quantity: this.state.quantity
    })
    // You can dispatch an action here to add to cart
  }

  render() {
    const { isLoading, item, error } = this.props.product
    const { selectedSize, quantity, selectedImage, selectedVideo } = this.state

    // Mock data for demonstration - replace with actual product data
    const productData = item || {
      id: '1',
      name: 'Personalized Pet Collar - Premium Collection',
      slug: 'personalized-pet-collar-premium',
      description: 'Handcrafted personalized pet collar with premium materials',
      price: 29.99,
      originalPrice: 39.99,
      images: [
        '/images/collar-main.jpg',
        '/images/collar-side.jpg',
        '/images/collar-detail.jpg',
        '/images/collar-packaging.jpg'
      ],
      videos: [
        '/videos/collar-demo.mp4',
        '/videos/collar-sizing.mp4'
      ],
      sizes: [
        { value: 'small', label: 'Small (8-12")', inStock: true },
        { value: 'medium', label: 'Medium (12-16")', inStock: true },
        { value: 'large', label: 'Large (16-20")', inStock: true },
        { value: 'xlarge', label: 'X-Large (20-24")', inStock: false }
      ],
      features: [
        'Premium leather construction',
        'Custom name embroidery',
        'Adjustable buckle design',
        'Reflective safety strip',
        'Water-resistant finish',
        'Lifetime guarantee'
      ],
      specifications: {
        material: 'Genuine leather',
        width: '1 inch',
        weight: '2-4 oz',
        care: 'Wipe clean with damp cloth'
      },
      reviews: {
        average: 4.8,
        count: 127
      }
    }

    return (
      <div>
        {
          !error
            ? isLoading
              ? <Loading/>
              : renderIf(productData && productData.id, () => (
                  <div>
                    {/* SEO */}
                    <Helmet>
                      <title>{`${productData.name} - Personalized Pet Collars`}</title>
                      <meta name="description" content={`Premium personalized pet collar with custom embroidery. ${productData.description}. Free shipping on orders over $50.`} />
                      <meta property="og:title" content={productData.name} />
                      <meta property="og:image" content={routeImage + productData.images[0]} />
                      <meta property="og:description" content={productData.description} />
                      <meta property="og:type" content="product" />
                      <meta property="product:price:amount" content={productData.price} />
                      <meta property="product:price:currency" content="USD" />
                    </Helmet>

                    {/* Top title bar */}
                    <Grid style={{ backgroundColor: grey }}>
                      <GridCell style={{ padding: '2em', textAlign: 'center' }}>
                        <H3 font="secondary">Personalized Pet Collars</H3>
                      </GridCell>
                    </Grid>

                    {/* Product Details */}
                    <Grid gutter={true} alignCenter={true} style={{ padding: '2em' }}>
                      {/* Left Content - Image Gallery */}
                      <GridCell style={{ maxWidth: '45em' }}>
                        <Card>
                          {/* Main Image/Video Display */}
                          <div style={{ position: 'relative', marginBottom: '1em' }}>
                            {selectedVideo !== null ? (
                              <video 
                                controls 
                                style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                                src={productData.videos[selectedVideo]}
                              >
                                Your browser does not support the video tag.
                              </video>
                            ) : (
                              <img 
                                src={routeImage + productData.images[selectedImage]} 
                                alt={productData.name} 
                                style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                              />
                            )}
                          </div>

                          {/* Thumbnail Gallery */}
                          <div style={{ display: 'flex', gap: '0.5em', marginBottom: '1em' }}>
                            {productData.images.map((image, index) => (
                              <img
                                key={index}
                                src={routeImage + image}
                                alt={`${productData.name} - View ${index + 1}`}
                                style={{
                                  width: '80px',
                                  height: '80px',
                                  objectFit: 'cover',
                                  cursor: 'pointer',
                                  border: selectedImage === index ? `2px solid ${primary}` : '2px solid transparent',
                                  opacity: selectedImage === index ? 1 : 0.7
                                }}
                                onClick={() => this.handleImageSelect(index)}
                              />
                            ))}
                          </div>

                          {/* Video Thumbnails */}
                          {productData.videos && productData.videos.length > 0 && (
                            <div style={{ display: 'flex', gap: '0.5em' }}>
                              {productData.videos.map((video, index) => (
                                <div
                                  key={`video-${index}`}
                                  style={{
                                    width: '80px',
                                    height: '80px',
                                    backgroundColor: grey,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    border: selectedVideo === index ? `2px solid ${primary}` : '2px solid transparent'
                                  }}
                                  onClick={() => this.handleVideoSelect(index)}
                                >
                                  ▶️
                                </div>
                              ))}
                            </div>
                          )}
                        </Card>
                      </GridCell>

                      {/* Right Content - Product Info */}
                      <GridCell style={{ maxWidth: '35em' }}>
                        <div style={{ padding: '0 1em' }}>
                          {/* Product Title */}
                          <H2 font="secondary" style={{ marginBottom: '0.5em' }}>
                            {productData.name}
                          </H2>

                          {/* Reviews */}
                          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1em' }}>
                            <div style={{ display: 'flex', marginRight: '0.5em' }}>
                              {[...Array(5)].map((_, i) => (
                                <span key={i} style={{ color: i < Math.floor(productData.reviews.average) ? '#FFD700' : grey2 }}>
                                  ★
                                </span>
                              ))}
                            </div>
                            <span style={{ color: grey2 }}>
                              {productData.reviews.average} ({productData.reviews.count} reviews)
                            </span>
                          </div>

                          {/* Price */}
                          <div style={{ marginBottom: '1.5em' }}>
                            <span style={{ fontSize: '2em', fontWeight: 'bold', color: primary }}>
                              ${productData.price}
                            </span>
                            {productData.originalPrice && (
                              <span style={{ 
                                fontSize: '1.2em', 
                                textDecoration: 'line-through', 
                                color: grey2, 
                                marginLeft: '0.5em' 
                              }}>
                                ${productData.originalPrice}
                              </span>
                            )}
                          </div>

                          {/* Product Description */}
                          <H4 style={{ marginBottom: '1em' }}>Product Description</H4>
                          <p style={{ color: grey3, lineHeight: '1.6', marginBottom: '1.5em' }}>
                            {productData.description}
                          </p>

                          {/* Features */}
                          <div style={{ marginBottom: '1.5em' }}>
                            <H4 style={{ marginBottom: '0.5em' }}>Key Features</H4>
                            <ul style={{ color: grey3, lineHeight: '1.6' }}>
                              {productData.features.map((feature, index) => (
                                <li key={index} style={{ marginBottom: '0.3em' }}>✓ {feature}</li>
                              ))}
                            </ul>
                          </div>

                          {/* Size Selection */}
                          <div style={{ marginBottom: '1.5em' }}>
                            <H4 style={{ marginBottom: '0.5em' }}>Select Size</H4>
                            <div style={{ display: 'flex', gap: '0.5em', flexWrap: 'wrap' }}>
                              {productData.sizes.map((size) => (
                                <button
                                  key={size.value}
                                  onClick={() => this.handleSizeChange(size.value)}
                                  disabled={!size.inStock}
                                  style={{
                                    padding: '0.5em 1em',
                                    border: selectedSize === size.value ? `2px solid ${primary}` : '2px solid #ddd',
                                    backgroundColor: selectedSize === size.value ? primary : white,
                                    color: selectedSize === size.value ? white : black,
                                    cursor: size.inStock ? 'pointer' : 'not-allowed',
                                    opacity: size.inStock ? 1 : 0.5,
                                    borderRadius: '4px'
                                  }}
                                >
                                  {size.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Quantity */}
                          <div style={{ marginBottom: '1.5em' }}>
                            <H4 style={{ marginBottom: '0.5em' }}>Quantity</H4>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5em' }}>
                              <button
                                onClick={() => this.handleQuantityChange(-1)}
                                style={{
                                  width: '40px',
                                  height: '40px',
                                  border: '1px solid #ddd',
                                  backgroundColor: white,
                                  cursor: 'pointer',
                                  borderRadius: '4px'
                                }}
                              >
                                -
                              </button>
                              <span style={{ 
                                padding: '0.5em 1em', 
                                border: '1px solid #ddd', 
                                minWidth: '60px',
                                textAlign: 'center'
                              }}>
                                {quantity}
                              </span>
                              <button
                                onClick={() => this.handleQuantityChange(1)}
                                style={{
                                  width: '40px',
                                  height: '40px',
                                  border: '1px solid #ddd',
                                  backgroundColor: white,
                                  cursor: 'pointer',
                                  borderRadius: '4px'
                                }}
                              >
                                +
                              </button>
                            </div>
                          </div>

                          {/* Add to Cart Button */}
                          <button
                            onClick={this.handleAddToCart}
                            style={{
                              width: '100%',
                              padding: '1em',
                              backgroundColor: primary,
                              color: white,
                              border: 'none',
                              borderRadius: '8px',
                              fontSize: '1.2em',
                              fontWeight: 'bold',
                              cursor: 'pointer',
                              marginBottom: '1em',
                              transition: 'background-color 0.3s'
                            }}
                            onMouseOver={(e) => e.target.style.backgroundColor = '#5a4fd8'}
                            onMouseOut={(e) => e.target.style.backgroundColor = primary}
                          >
                            🛒 Add to Cart - ${(productData.price * quantity).toFixed(2)}
                          </button>

                          {/* Trust Badges */}
                          <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            padding: '1em',
                            backgroundColor: grey,
                            borderRadius: '8px'
                          }}>
                            <div style={{ textAlign: 'center' }}>
                              <div style={{ fontSize: '1.5em' }}>🚚</div>
                              <div style={{ fontSize: '0.8em', color: grey3 }}>Free Shipping</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                              <div style={{ fontSize: '1.5em' }}>🔄</div>
                              <div style={{ fontSize: '0.8em', color: grey3 }}>30-Day Returns</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                              <div style={{ fontSize: '1.5em' }}>🛡️</div>
                              <div style={{ fontSize: '0.8em', color: grey3 }}>Lifetime Warranty</div>
                            </div>
                          </div>
                        </div>
                      </GridCell>
                    </Grid>

                    {/* Product Specifications */}
                    <Grid style={{ backgroundColor: grey, padding: '2em' }}>
                      <GridCell>
                        <H3 font="secondary" style={{ textAlign: 'center', marginBottom: '1em' }}>
                          Product Specifications
                        </H3>
                        <Grid>
                          {Object.entries(productData.specifications).map(([key, value]) => (
                            <GridCell key={key} style={{ textAlign: 'center' }}>
                              <H4 style={{ marginBottom: '0.5em' }}>
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                              </H4>
                              <p style={{ color: grey3 }}>{value}</p>
                            </GridCell>
                          ))}
                        </Grid>
                      </GridCell>
                    </Grid>

                    {/* Related products title bar */}
                    <Grid style={{ backgroundColor: grey }}>
                      <GridCell style={{ padding: '2em', textAlign: 'center' }}>
                        <H3 font="secondary">You Might Also Like</H3>
                      </GridCell>
                    </Grid>

                    {/* Related products list */}
                    <Related productId={productData.id}/>
                  </div>
                ))
            : <Redirect to={routes.home.path}/>
        }
      </div>
    )
  }
}

// Component Properties
Detail.propTypes = {
  product: PropTypes.object.isRequired,
  get: PropTypes.func.isRequired
}

// Component State
function detailState(state) {
  return {
    product: state.product
  }
}

export default withRouter(connect(detailState, { get })(Detail))
