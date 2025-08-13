// Imports
import React, { useState, useRef, useEffect } from 'react'
import PropTypes from 'prop-types'

// UI Imports
import Icon from '../icon/Icon'
import { grey, grey2, white } from '../common/colors'
import { level1 } from '../common/shadows'

// Component
const SearchBar = (props) => {
  const { placeholder, onSearch, suggestions, style } = props
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef(null)
  const suggestionsRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleInputChange = (e) => {
    const value = e.target.value
    setQuery(value)
    setShowSuggestions(value.length > 0)
    
    if (onSearch) {
      onSearch(value)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion)
    setShowSuggestions(false)
    if (onSearch) {
      onSearch(suggestion)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setShowSuggestions(false)
      if (onSearch) {
        onSearch(query)
      }
    }
  }

  const clearSearch = () => {
    setQuery('')
    setShowSuggestions(false)
    if (onSearch) {
      onSearch('')
    }
    inputRef.current?.focus()
  }

  return (
    <div style={{ position: 'relative', ...style }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: white,
        borderRadius: '2em',
        padding: '0.5em 1em',
        boxShadow: level1,
        border: isFocused ? '2px solid #007bff' : '2px solid transparent',
        transition: 'all 0.2s ease'
      }}>
        <Icon style={{ 
          color: grey2,
          marginRight: '0.5em',
          fontSize: '1.2em'
        }}>
          search
        </Icon>
        
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => {
            setIsFocused(true)
            if (query.length > 0) {
              setShowSuggestions(true)
            }
          }}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || "Search products..."}
          aria-label="Search products"
          style={{
            border: 'none',
            outline: 'none',
            flex: 1,
            fontSize: '1em',
            backgroundColor: 'transparent'
          }}
        />
        
        {query && (
          <button
            onClick={clearSearch}
            aria-label="Clear search"
            style={{
              background: 'none',
              border: 'none',
              color: grey2,
              cursor: 'pointer',
              padding: '0.2em',
              marginLeft: '0.5em',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = grey
              e.target.style.color = white
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent'
              e.target.style.color = grey2
            }}
          >
            <Icon>close</Icon>
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: white,
            borderRadius: '0.5em',
            boxShadow: level1,
            marginTop: '0.5em',
            maxHeight: '300px',
            overflowY: 'auto',
            zIndex: 1000
          }}
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              style={{
                width: '100%',
                padding: '0.8em 1em',
                border: 'none',
                backgroundColor: 'transparent',
                textAlign: 'left',
                cursor: 'pointer',
                fontSize: '0.9em',
                borderBottom: index < suggestions.length - 1 ? `1px solid ${grey}` : 'none'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = grey
                e.target.style.color = white
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'transparent'
                e.target.style.color = 'inherit'
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Component Properties
SearchBar.propTypes = {
  placeholder: PropTypes.string,
  onSearch: PropTypes.func,
  suggestions: PropTypes.arrayOf(PropTypes.string),
  style: PropTypes.object
}

export default SearchBar