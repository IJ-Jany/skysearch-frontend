
import { useState, useEffect } from "react";
import axios from "axios";
import SearchForm from "./components/SearchForm";
import Filters from "./components/Filters";
import FlightList from "./components/FlightList";
import PriceGraph from "./components/PriceGraph";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./components/About";

export default function App() {
  const [flights, setFlights] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ maxPrice: 2000, airlines: [] });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Handle flight search - called from SearchForm
  async function search(params) {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const res = await axios.get("https://skysearch-backend.vercel.app/api/flights", { params });
      const flightData = res.data;
      
      setFlights(flightData);
      setFiltered(flightData);
      
      // Auto-adjust price filter to match available flights
      // This way users don't have to manually set it
      if (flightData.length > 0) {
        const prices = flightData.map(f => f.price);
        const maxPrice = Math.max(...prices, 2000);
        setFilters(prev => ({ ...prev, maxPrice }));
      }
    } catch (err) {
      setError("Failed to fetch flights. Please try again.");
      console.error("Search error:", err);
    } finally {
      setIsLoading(false);
    }
  }

  // Apply filters whenever flights or filter settings change
  useEffect(() => {
    let filteredFlights = flights.filter(flight => flight.price <= filters.maxPrice);
    
    // Filter by selected airlines if any are selected
    if (filters.airlines.length > 0) {
      filteredFlights = filteredFlights.filter(flight => 
        filters.airlines.includes(flight.airline)
      );
    }
    
    setFiltered(filteredFlights);
  }, [filters, flights]);

  return (
    <div className="app">
      <Navbar />
      <div className="container">
        <SearchForm onSearch={search} isLoading={isLoading} />
        
        {error && (
          <div className="error-message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {error}
          </div>
        )}

        {isLoading && flights.length === 0 && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Searching for flights...</p>
          </div>
        )}

        {!isLoading && hasSearched && flights.length > 0 && (
          <>
            <Filters flights={flights} onChange={setFilters} currentFilters={filters} />
            <PriceGraph flights={filtered} />
            <FlightList flights={filtered} />
          </>
        )}

        {!isLoading && hasSearched && flights.length === 0 && !error && (
          <div className="no-results">
            <h2>No flights found</h2>
            <p>Try adjusting your search criteria or date</p>
          </div>
        )}
         <About/>
   
      </div>
        <Footer/>
    </div>
  );
}
