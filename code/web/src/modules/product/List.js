// Imports
import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Helmet } from 'react-helmet'

// UI Imports
import { Grid, GridCell } from '../../ui/grid'
import { H2, H3, H4 } from '../../ui/typography'
import { grey, grey2, primary, white, black } from '../../ui/common/colors'

// App Imports
import Item from './Item'

// Component
class List extends Component {
  constructor(props) {
    super(props)
    this.state = {
      sortBy: 'featured',
      filterBy: 'all',
      viewMode: 'grid', // grid or list
      products: this.getMockProducts()
    }
  }

  getMockProducts = () => {
    return [
      {
        id: '1',
        name: 'Premium Leather Collar - Classic',
        slug: 'premium-leather-collar-classic',
        description: 'Handcrafted genuine leather collar with custom name embroidery',
        image: '/images/collar-leather-classic.jpg',
        price: 34.99,
        originalPrice: 44.99,
        reviews: { average: 4.9, count: 156 },
        isNew: false,
        isOnSale: true,
        category: 'leather',
        colors: ['brown', 'black', 'tan']
      },
      {
        id: '2',
        name: 'Nylon Adventure Collar',
        slug: 'nylon-adventure-collar',
        description: 'Lightweight, durable nylon collar perfect for active pets',
        image: '/images/collar-nylon-adventure.jpg',
        price: 24.99,
        originalPrice: null,
        reviews: { average: 4.7, count: 89 },
        isNew: true,
        isOnSale: false,
        category: 'nylon',
        colors: ['blue', 'red', 'green', 'orange']
      },
      {
        id: '3',
        name: 'Luxury Silk Collar',
        slug: 'luxury-silk-collar',
        description: 'Elegant silk collar with premium hardware and custom embroidery',
        image: '/images/collar-silk-luxury.jpg',
        price: 49.99,
        originalPrice: 59.99,
        reviews: { average: 4.8, count: 67 },
        isNew: false,
        isOnSale: true,
        category: 'silk',
        colors: ['purple', 'pink', 'gold']
      },
      {
        id: '4',
        name: 'Reflective Safety Collar',
        slug: 'reflective-safety-collar',
        description: 'High-visibility collar with reflective strips for nighttime safety',
        image: '/images/collar-reflective-safety.jpg',
        price: 19.99,
        originalPrice: 24.99,
        reviews: { average: 4.6, count: 203 },
        isNew: false,
        isOnSale: true,
        category: 'safety',
        colors: ['neon-yellow', 'neon-orange', 'neon-green']
      },
      {
        id: '5',
        name: 'Designer Pattern Collar',
        slug: 'designer-pattern-collar',
        description: 'Stylish collar with unique patterns and premium materials',
        image: '/images/collar-designer-pattern.jpg',
        price: 39.99,
        originalPrice: null,
        reviews: { average: 4.5, count: 78 },
        isNew: true,
        isOnSale: false,
        category: 'designer',
        colors: ['floral', 'geometric', 'tropical']
      },
      {
        id: '6',
        name: 'Eco-Friendly Hemp Collar',
        slug: 'eco-friendly-hemp-collar',
        description: 'Sustainable hemp collar with organic materials and natural dyes',
        image: '/images/collar-hemp-eco.jpg',
        price: 29.99,
        originalPrice: 34.99,
        reviews: { average: 4.7, count: 112 },
        isNew: false,
        isOnSale: true,
        category: 'eco',
        colors: ['natural', 'sage', 'terracotta']
      }
    ]
  }

  handleSortChange = (sortBy) => {
    this.setState({ sortBy })
  }

  handleFilterChange = (filterBy) => {
    this.setState({ filterBy })
  }

  handleViewModeChange = (viewMode) => {
    this.setState({ viewMode })
  }

  getFilteredAndSortedProducts = () => {
    let { products } = this.state
    const { filterBy, sortBy } = this.state

    // Filter products
    if (filterBy !== 'all') {
      products = products.filter(product => product.category === filterBy)
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        products = [...products].sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        products = [...products].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        products = [...products].sort((a, b) => b.reviews.average - a.reviews.average)
        break
      case 'newest':
        products = [...products].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      case 'sale':
        products = [...products].sort((a, b) => (b.isOnSale ? 1 : 0) - (a.isOnSale ? 1 : 0))
        break
      default: // featured
        products = [...products].sort((a, b) => b.reviews.count - a.reviews.count)
    }

    return products
  }

  render() {
    const { sortBy, filterBy, viewMode } = this.state
    const products = this.getFilteredAndSortedProducts()

    const categories = [
      { value: 'all', label: 'All Collars' },
      { value: 'leather', label: 'Leather' },
      { value: 'nylon', label: 'Nylon' },
      { value: 'silk', label: 'Silk' },
      { value: 'safety', label: 'Safety' },
      { value: 'designer', label: 'Designer' },
      { value: 'eco', label: 'Eco-Friendly' }
    ]

    const sortOptions = [
      { value: 'featured', label: 'Featured' },
      { value: 'price-low', label: 'Price: Low to High' },
      { value: 'price-high', label: 'Price: High to Low' },
      { value: 'rating', label: 'Highest Rated' },
      { value: 'newest', label: 'Newest' },
      { value: 'sale', label: 'On Sale' }
    ]

    return (
      <div>
        {/* SEO */}
        <Helmet>
          <title>Personalized Pet Collars - Premium Collection</title>
          <meta name="description" content="Discover our premium collection of personalized pet collars. Handcrafted with love, featuring custom embroidery, premium materials, and perfect fit for your beloved pet." />
          <meta property="og:title" content="Personalized Pet Collars - Premium Collection" />
          <meta property="og:description" content="Premium personalized pet collars with custom embroidery. Free shipping on orders over $50." />
          <meta property="og:type" content="website" />
        </Helmet>

        {/* Hero Section */}
        <Grid style={{ backgroundColor: primary, color: white }}>
          <GridCell style={{ padding: '3em 2em', textAlign: 'center' }}>
            <H2 font="secondary" style={{ marginBottom: '0.5em' }}>
              Personalized Pet Collars
            </H2>
            <H4 style={{ marginBottom: '1em', opacity: 0.9 }}>
              Handcrafted with love, designed for your beloved pet
            </H4>
            <p style={{ fontSize: '1.1em', opacity: 0.8 }}>
              Premium materials • Custom embroidery • Perfect fit • Lifetime guarantee
            </p>
          </GridCell>
        </Grid>

        {/* Filters and Controls */}
        <Grid style={{ backgroundColor: grey, padding: '1em 2em' }}>
          <GridCell style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1em' }}>
            {/* Category Filter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1em' }}>
              <span style={{ fontWeight: 'bold', color: grey4 }}>Filter:</span>
              <select
                value={filterBy}
                onChange={(e) => this.handleFilterChange(e.target.value)}
                style={{
                  padding: '0.5em',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: white
                }}
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1em' }}>
              <span style={{ fontWeight: 'bold', color: grey4 }}>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => this.handleSortChange(e.target.value)}
                style={{
                  padding: '0.5em',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  backgroundColor: white
                }}
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* View Mode Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5em' }}>
              <button
                onClick={() => this.handleViewModeChange('grid')}
                style={{
                  padding: '0.5em',
                  border: viewMode === 'grid' ? `2px solid ${primary}` : '2px solid #ddd',
                  backgroundColor: viewMode === 'grid' ? primary : white,
                  color: viewMode === 'grid' ? white : black,
                  cursor: 'pointer',
                  borderRadius: '4px'
                }}
              >
                ⊞
              </button>
              <button
                onClick={() => this.handleViewModeChange('list')}
                style={{
                  padding: '0.5em',
                  border: viewMode === 'list' ? `2px solid ${primary}` : '2px solid #ddd',
                  backgroundColor: viewMode === 'list' ? primary : white,
                  color: viewMode === 'list' ? white : black,
                  cursor: 'pointer',
                  borderRadius: '4px'
                }}
              >
                ☰
              </button>
            </div>
          </GridCell>
        </Grid>

        {/* Results Count */}
        <Grid style={{ padding: '1em 2em' }}>
          <GridCell>
            <p style={{ color: grey2 }}>
              Showing {products.length} of {this.state.products.length} products
            </p>
          </GridCell>
        </Grid>

        {/* Products Grid */}
        <Grid style={{ padding: '0 2em 2em' }}>
          {products.map(product => (
            <GridCell key={product.id} style={{ 
              display: 'flex', 
              justifyContent: 'center',
              marginBottom: '2em'
            }}>
              <Item product={product} />
            </GridCell>
          ))}
        </Grid>

        {/* No Results */}
        {products.length === 0 && (
          <Grid style={{ padding: '3em 2em', textAlign: 'center' }}>
            <GridCell>
              <H3 font="secondary" style={{ marginBottom: '1em' }}>
                No products found
              </H3>
              <p style={{ color: grey2 }}>
                Try adjusting your filters or browse our complete collection.
              </p>
            </GridCell>
          </Grid>
        )}

        {/* Trust Section */}
        <Grid style={{ backgroundColor: grey, padding: '2em' }}>
          <GridCell>
            <H3 font="secondary" style={{ textAlign: 'center', marginBottom: '1em' }}>
              Why Choose Our Pet Collars?
            </H3>
            <Grid>
              <GridCell style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2em', marginBottom: '0.5em' }}>🎨</div>
                <H4 style={{ marginBottom: '0.5em' }}>Custom Embroidery</H4>
                <p style={{ color: grey3 }}>Personalize with your pet's name</p>
              </GridCell>
              <GridCell style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2em', marginBottom: '0.5em' }}>🛡️</div>
                <H4 style={{ marginBottom: '0.5em' }}>Premium Materials</H4>
                <p style={{ color: grey3 }}>Only the finest leather and fabrics</p>
              </GridCell>
              <GridCell style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2em', marginBottom: '0.5em' }}>📏</div>
                <H4 style={{ marginBottom: '0.5em' }}>Perfect Fit</H4>
                <p style={{ color: grey3 }}>Adjustable sizing for all breeds</p>
              </GridCell>
              <GridCell style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2em', marginBottom: '0.5em' }}>🚚</div>
                <H4 style={{ marginBottom: '0.5em' }}>Free Shipping</H4>
                <p style={{ color: grey3 }}>On orders over $50</p>
              </GridCell>
            </Grid>
          </GridCell>
        </Grid>
      </div>
    )
  }
}

// Component Properties
List.propTypes = {
  // Add any props if needed
}

export default List