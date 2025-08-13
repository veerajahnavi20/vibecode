// Imports
import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'

// Component
const PerformanceMonitor = (props) => {
  const { onMetrics } = props
  const [metrics, setMetrics] = useState({})

  useEffect(() => {
    // Measure page load performance
    const measurePerformance = () => {
      if (typeof window !== 'undefined' && window.performance) {
        const navigation = performance.getEntriesByType('navigation')[0]
        const paint = performance.getEntriesByType('paint')
        
        const performanceMetrics = {
          // Navigation timing
          domContentLoaded: navigation?.domContentLoadedEventEnd - navigation?.domContentLoadedEventStart,
          loadComplete: navigation?.loadEventEnd - navigation?.loadEventStart,
          firstPaint: paint.find(entry => entry.name === 'first-paint')?.startTime,
          firstContentfulPaint: paint.find(entry => entry.name === 'first-contentful-paint')?.startTime,
          
          // Resource timing
          totalResources: performance.getEntriesByType('resource').length,
          
          // Memory usage (if available)
          memory: performance.memory ? {
            used: performance.memory.usedJSHeapSize,
            total: performance.memory.totalJSHeapSize,
            limit: performance.memory.jsHeapSizeLimit
          } : null,
          
          // User timing
          timestamp: Date.now()
        }

        setMetrics(performanceMetrics)
        
        if (onMetrics) {
          onMetrics(performanceMetrics)
        }

        // Log performance issues
        if (performanceMetrics.domContentLoaded > 3000) {
          console.warn('Slow DOM content loaded:', performanceMetrics.domContentLoaded + 'ms')
        }
        
        if (performanceMetrics.loadComplete > 5000) {
          console.warn('Slow page load:', performanceMetrics.loadComplete + 'ms')
        }
      }
    }

    // Measure performance after page load
    if (document.readyState === 'complete') {
      measurePerformance()
    } else {
      window.addEventListener('load', measurePerformance)
      return () => window.removeEventListener('load', measurePerformance)
    }
  }, [onMetrics])

  // Monitor for performance issues during runtime
  useEffect(() => {
    let frameCount = 0
    let lastTime = performance.now()
    
    const checkFrameRate = (currentTime) => {
      frameCount++
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime))
        
        if (fps < 30) {
          console.warn('Low frame rate detected:', fps + ' FPS')
        }
        
        frameCount = 0
        lastTime = currentTime
      }
      
      requestAnimationFrame(checkFrameRate)
    }
    
    requestAnimationFrame(checkFrameRate)
  }, [])

  // Monitor for memory leaks
  useEffect(() => {
    if (performance.memory) {
      const checkMemory = () => {
        const memoryUsage = performance.memory.usedJSHeapSize / performance.memory.jsHeapSizeLimit
        
        if (memoryUsage > 0.8) {
          console.warn('High memory usage detected:', Math.round(memoryUsage * 100) + '%')
        }
      }
      
      const interval = setInterval(checkMemory, 30000) // Check every 30 seconds
      return () => clearInterval(interval)
    }
  }, [])

  return null // This component doesn't render anything
}

// Component Properties
PerformanceMonitor.propTypes = {
  onMetrics: PropTypes.func
}

export default PerformanceMonitor