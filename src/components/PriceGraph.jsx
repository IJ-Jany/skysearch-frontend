
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import "./PriceGraph.css";

// Format price for display in tooltip
function formatPriceForTooltip(value) {
  return `$${value.toFixed(0)}`;
}

// Custom tooltip component for the chart
function CustomTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const flightData = payload[0].payload;
  const stopsText = flightData.stops === 1 ? 'stop' : 'stops';

  return (
    <div className="custom-tooltip">
      <p className="tooltip-time">{flightData.time || 'N/A'}</p>
      <p className="tooltip-price">{formatPriceForTooltip(flightData.price)}</p>
      <p className="tooltip-airline">{flightData.airline} • {flightData.stops} {stopsText}</p>
    </div>
  );
}

export default function PriceGraph({ flights }) {
  // Show empty state message
  if (!flights || flights.length === 0) {
    return (
      <div className="price-graph-container">
        <div className="price-graph-card">
          <h2 className="graph-title">Price Trends</h2>
          <div className="empty-state">
            <p>No flight data available. Search for flights to see price trends.</p>
          </div>
        </div>
      </div>
    );
  }

  // Sort by departure time so the graph makes sense chronologically
  const sortedFlights = [...flights].sort((a, b) => {
    const timeA = a.time ? parseInt(a.time.replace(':', '')) : 0;
    const timeB = b.time ? parseInt(b.time.replace(':', '')) : 0;
    return timeA - timeB;
  });

  // Calculate stats for display
  const prices = sortedFlights.map(f => f.price);
  const lowestPrice = Math.min(...prices);
  const highestPrice = Math.max(...prices);
  const averagePrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;

  return (
    <div className="price-graph-container">
      <div className="price-graph-card">
        <div className="graph-header">
          <h2 className="graph-title">Price Trends Over Time</h2>
          <p className="graph-subtitle">{sortedFlights.length} flights found</p>
        </div>
        <div className="graph-wrapper">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sortedFlights} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="time" 
                stroke="#64748b"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#64748b' }}
              />
              <YAxis 
                stroke="#64748b"
                style={{ fontSize: '12px' }}
                tick={{ fill: '#64748b' }}
                tickFormatter={formatPriceForTooltip}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#2563eb" 
                strokeWidth={3}
                dot={{ fill: '#2563eb', r: 4 }}
                activeDot={{ r: 6, fill: '#1d4ed8' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="graph-stats">
          <div className="stat-item">
            <span className="stat-label">Lowest</span>
            <span className="stat-value">${lowestPrice.toFixed(2)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Average</span>
            <span className="stat-value">${averagePrice.toFixed(2)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Highest</span>
            <span className="stat-value">${highestPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
