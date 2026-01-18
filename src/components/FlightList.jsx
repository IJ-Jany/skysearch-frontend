
import "./FlightList.css";

// Helper function to format price with currency symbol
function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price);
}

// Convert stops number to readable text
function getStopsText(stops) {
  if (stops === 0) return 'Non-stop';
  if (stops === 1) return '1 stop';
  return `${stops} stops`;
}

// Get CSS class based on number of stops
function getStopsClass(stops) {
  if (stops === 0) return 'stops-badge stops-badge-direct';
  return 'stops-badge stops-badge-stops';
}

export default function FlightList({ flights }) {
  // Show empty state if no flights
  if (!flights || flights.length === 0) {
    return (
      <div className="flight-list-container">
        <div className="flight-list-card">
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="empty-icon">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"></path>
            </svg>
            <h3>No flights found</h3>
            <p>Try adjusting your filters or search criteria</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flight-list-container">
      <div className="flight-list-header">
        <h2 className="flight-list-title">Flight Options</h2>
        <span className="flight-count">{flights.length} {flights.length === 1 ? 'flight' : 'flights'} available</span>
      </div>
      
      <div className="flight-list">
        {flights.map((flight, index) => (
          <div key={flight.id || index} className="flight-card">
            <div className="flight-card-header">
              <div className="airline-section">
                <div className="airline-logo">
                  <span className="airline-code-large">{flight.airline}</span>
                </div>
                <div className="airline-info">
                  <span className="airline-label">Airline</span>
                  <span className="airline-name">{flight.airline}</span>
                </div>
              </div>
              
              <div className="price-section">
                <span className="flight-price">{formatPrice(flight.price)}</span>
                <span className="price-label">Total Price</span>
              </div>
            </div>
            
            <div className="flight-card-body">
              <div className="flight-detail">
                <span className="detail-label">Departure Time</span>
                <span className="detail-value">{flight.time || 'N/A'}</span>
              </div>
              
              <div className="flight-detail">
                <span className="detail-label">Stops</span>
                <span className={getStopsClass(flight.stops)}>
                  {getStopsText(flight.stops)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
