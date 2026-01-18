
import { useState } from "react";
import AirportInput from "./AirportInput";
import "./SearchForm.css";

export default function SearchForm({ onSearch, isLoading }) {
  const [form, setForm] = useState({ 
    origin: "NYC", 
    destination: "LAX", 
    date: "2026-02-01",
    adults: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(form);
  };

  // Handle passenger count change from dropdown
  const handleAdultsChange = (e) => {
    setForm({ ...form, adults: parseInt(e.target.value) });
  };

  // Handle airport selection
  const handleOriginChange = (code) => {
    setForm({ ...form, origin: code });
  };

  const handleDestinationChange = (code) => {
    setForm({ ...form, destination: code });
  };

  return (
    <div className="search-form-container">
      <div className="search-form-card">
        <h1 className="search-form-title">Find Your Perfect Flight</h1>
        <p className="search-form-subtitle">Search and compare flights from hundreds of airlines</p>
        
        <form onSubmit={handleSubmit} className="search-form">
          <div className="search-form-grid">
            <div className="form-group">
              <label className="label">From</label>
              <AirportInput
                value={form.origin}
                onChange={handleOriginChange}
                placeholder="Search city or airport code..."
                id="origin-input"
              />
            </div>
            
            <div className="form-group">
              <label className="label">To</label>
              <AirportInput
                value={form.destination}
                onChange={handleDestinationChange}
                placeholder="Search city or airport code..."
                id="destination-input"
              />
            </div>
            
            <div className="form-group">
              <label className="label">Departure Date</label>
              <input
                type="date"
                className="input"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div className="form-group">
              <label className="label">Passengers</label>
              <select
                className="input passenger-select"
                value={form.adults}
                onChange={handleAdultsChange}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Adult' : 'Adults'}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="form-group form-group-button">
              <button 
                type="submit" 
                className="btn btn-primary search-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner-small"></span>
                    Searching...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.35-4.35"></path>
                    </svg>
                    Search Flights
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
