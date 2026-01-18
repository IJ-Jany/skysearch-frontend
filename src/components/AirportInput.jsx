import { useState, useRef, useEffect } from "react";
import { searchAirports, airports } from "../data/airports";
import "./AirportInput.css";

export default function AirportInput({ 
  value, 
  onChange, 
  placeholder, 
  label,
  id 
}) {
  // Initialize query with airport info if value exists
  const getInitialQuery = () => {
    if (value) {
      const airport = airports.find(a => a.code === value);
      if (airport) {
        return `${airport.city} (${airport.code})`;
      }
      return value;
    }
    return "";
  };

  const [query, setQuery] = useState(getInitialQuery());
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Update query when value prop changes externally
  useEffect(() => {
    if (value) {
      const airport = airports.find(a => a.code === value);
      if (airport) {
        const newQuery = `${airport.city} (${airport.code})`;
        setQuery(prev => prev !== newQuery ? newQuery : prev);
      }
    }
  }, [value]);

  const handleInputChange = (e) => {
    const inputValue = e.target.value;
    setQuery(inputValue);
    setSelectedIndex(-1);

    if (inputValue.length > 0) {
      const results = searchAirports(inputValue);
      setSuggestions(results);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelect = (airport) => {
    setQuery(`${airport.city} (${airport.code})`);
    onChange(airport.code);
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown" && showSuggestions && suggestions.length > 0) {
      e.preventDefault();
      setSelectedIndex(prev => 
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp" && showSuggestions && suggestions.length > 0) {
      e.preventDefault();
      setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
    } else if (e.key === "Enter") {
      if (showSuggestions && selectedIndex >= 0 && suggestions[selectedIndex]) {
        e.preventDefault();
        handleSelect(suggestions[selectedIndex]);
      } else if (query.trim().length >= 3) {
        // Try to find exact code match if user typed a code
        const codeMatch = query.trim().toUpperCase();
        const airport = airports.find(a => a.code === codeMatch);
        if (airport) {
          e.preventDefault();
          handleSelect(airport);
        }
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  };

  const handleFocus = () => {
    if (query.length > 0 && suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleBlur = (e) => {
    // Delay to allow click on suggestion
    setTimeout(() => {
      if (!suggestionsRef.current?.contains(e.relatedTarget)) {
        setShowSuggestions(false);
      }
    }, 200);
  };

  return (
    <div className="airport-input-wrapper">
      <input
        ref={inputRef}
        id={id}
        type="text"
        className="input airport-input"
        placeholder={placeholder}
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
        autoComplete="off"
        required
      />
      {showSuggestions && suggestions.length > 0 && (
        <div 
          ref={suggestionsRef}
          className="airport-suggestions"
        >
          {suggestions.map((airport, index) => (
            <div
              key={`${airport.code}-${index}`}
              className={`suggestion-item ${index === selectedIndex ? 'selected' : ''}`}
              onClick={() => handleSelect(airport)}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div className="suggestion-main">
                <span className="suggestion-city">{airport.city}</span>
                <span className="suggestion-code">{airport.code}</span>
              </div>
              <div className="suggestion-details">
                <span className="suggestion-name">{airport.name}</span>
                <span className="suggestion-country">{airport.country}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
