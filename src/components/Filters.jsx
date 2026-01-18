
import { useState, useEffect } from "react";
import "./Filters.css";

export default function Filters({ flights, onChange, currentFilters }) {
  // Get unique airlines from flights and sort alphabetically
  const airlines = flights.length > 0 
    ? [...new Set(flights.map(f => f.airline))].sort() 
    : [];
  
  // Calculate price range from available flights
  const prices = flights.map(f => f.price);
  const maxPrice = prices.length > 0 ? Math.max(...prices, 2000) : 2000;
  const minPrice = prices.length > 0 ? Math.min(...prices, 0) : 0;
  
  const [priceValue, setPriceValue] = useState(currentFilters?.maxPrice || maxPrice);

  // Sync price slider when filters change externally
  useEffect(() => {
    if (currentFilters?.maxPrice !== undefined) {
      setPriceValue(currentFilters.maxPrice);
    }
  }, [currentFilters]);

  // Handle price slider change
  const handlePriceChange = (e) => {
    const newPrice = Number(e.target.value);
    setPriceValue(newPrice);
    onChange(f => ({ ...f, maxPrice: newPrice }));
  };

  // Toggle airline filter on/off
  const handleAirlineToggle = (airline, checked) => {
    onChange(f => {
      if (checked) {
        // Add airline to filter
        return { ...f, airlines: [...f.airlines, airline] };
      } else {
        // Remove airline from filter
        return { ...f, airlines: f.airlines.filter(x => x !== airline) };
      }
    });
  };

  // Reset all filters to default
  const clearFilters = () => {
    setPriceValue(maxPrice);
    onChange({ maxPrice: maxPrice, airlines: [] });
  };

  // Check if any filters are currently active
  const hasActiveFilters = currentFilters?.airlines?.length > 0 || 
    (currentFilters?.maxPrice && currentFilters.maxPrice < maxPrice);

  return (
    <div className="filters-container">
      <div className="filters-card">
        <div className="filters-header">
          <div className="filters-title-section">
            <svg className="filter-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
            </svg>
            <h2 className="filters-title">Refine Your Search</h2>
          </div>
          {hasActiveFilters && (
            <button onClick={clearFilters} className="clear-filters-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
              Clear Filters
            </button>
          )}
        </div>

        <div className="filters-content">
          <div className="filter-section">
            <div className="filter-section-header">
              <label className="filter-label">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="1" x2="12" y2="23"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
                Maximum Price
              </label>
              <div className="price-display">
                <span className="price-currency">$</span>
                <span className="price-value">{priceValue.toFixed(0)}</span>
              </div>
            </div>
            <div 
              className="slider-container"
              style={{
                '--slider-percent': `${((priceValue - minPrice) / (maxPrice - minPrice || 1)) * 100}%`
              }}
            >
              <input
                type="range"
                min={minPrice}
                max={maxPrice}
                value={priceValue}
                onChange={handlePriceChange}
                className="price-slider"
              />
              <div className="price-range-labels">
                <span className="range-label">${minPrice.toFixed(0)}</span>
                <span className="range-label">${maxPrice.toFixed(0)}</span>
              </div>
            </div>
          </div>

          <div className="filter-divider"></div>

          <div className="filter-section">
            <label className="filter-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              Airlines
            </label>
            <div className="airlines-container">
              {airlines.length > 0 ? (
                <div className="airlines-grid">
                  {airlines.map(airline => (
                    <label key={airline} className="airline-checkbox">
                      <input
                        type="checkbox"
                        checked={currentFilters?.airlines?.includes(airline) || false}
                        onChange={e => handleAirlineToggle(airline, e.target.checked)}
                        className="checkbox-input"
                      />
                      <span className="checkbox-custom"></span>
                      <span className="airline-code">{airline}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <p className="no-airlines">No airlines available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
