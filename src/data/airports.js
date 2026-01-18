// Popular airports database
// Format: { code, city, name, country }
export const airports = [
  // US Major Cities
  { code: 'NYC', city: 'New York', name: 'New York Area', country: 'USA' },
  { code: 'JFK', city: 'New York', name: 'John F. Kennedy International', country: 'USA' },
  { code: 'LGA', city: 'New York', name: 'LaGuardia Airport', country: 'USA' },
  { code: 'EWR', city: 'Newark', name: 'Newark Liberty International', country: 'USA' },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles International', country: 'USA' },
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco International', country: 'USA' },
  { code: 'ORD', city: 'Chicago', name: "O'Hare International", country: 'USA' },
  { code: 'DFW', city: 'Dallas', name: 'Dallas/Fort Worth International', country: 'USA' },
  { code: 'MIA', city: 'Miami', name: 'Miami International', country: 'USA' },
  { code: 'SEA', city: 'Seattle', name: 'Seattle-Tacoma International', country: 'USA' },
  { code: 'LAS', city: 'Las Vegas', name: 'McCarran International', country: 'USA' },
  { code: 'DEN', city: 'Denver', name: 'Denver International', country: 'USA' },
  { code: 'BOS', city: 'Boston', name: 'Logan International', country: 'USA' },
  { code: 'ATL', city: 'Atlanta', name: 'Hartsfield-Jackson Atlanta International', country: 'USA' },
  { code: 'PHX', city: 'Phoenix', name: 'Phoenix Sky Harbor International', country: 'USA' },
  
  // International Major Cities
  { code: 'LHR', city: 'London', name: 'Heathrow Airport', country: 'UK' },
  { code: 'LGW', city: 'London', name: 'Gatwick Airport', country: 'UK' },
  { code: 'CDG', city: 'Paris', name: 'Charles de Gaulle', country: 'France' },
  { code: 'FRA', city: 'Frankfurt', name: 'Frankfurt Airport', country: 'Germany' },
  { code: 'AMS', city: 'Amsterdam', name: 'Schiphol Airport', country: 'Netherlands' },
  { code: 'DXB', city: 'Dubai', name: 'Dubai International', country: 'UAE' },
  { code: 'SIN', city: 'Singapore', name: 'Changi Airport', country: 'Singapore' },
  { code: 'HKG', city: 'Hong Kong', name: 'Hong Kong International', country: 'Hong Kong' },
  { code: 'NRT', city: 'Tokyo', name: 'Narita International', country: 'Japan' },
  { code: 'HND', city: 'Tokyo', name: 'Haneda Airport', country: 'Japan' },
  { code: 'ICN', city: 'Seoul', name: 'Incheon International', country: 'South Korea' },
  { code: 'PEK', city: 'Beijing', name: 'Beijing Capital International', country: 'China' },
  { code: 'PVG', city: 'Shanghai', name: 'Shanghai Pudong International', country: 'China' },
  { code: 'SYD', city: 'Sydney', name: 'Sydney Airport', country: 'Australia' },
  { code: 'MEL', city: 'Melbourne', name: 'Melbourne Airport', country: 'Australia' },
  { code: 'YYZ', city: 'Toronto', name: 'Toronto Pearson International', country: 'Canada' },
  { code: 'YVR', city: 'Vancouver', name: 'Vancouver International', country: 'Canada' },
  
  // South Asia
  { code: 'DAC', city: 'Dhaka', name: 'Hazrat Shahjalal International', country: 'Bangladesh' },
  { code: 'DEL', city: 'Delhi', name: 'Indira Gandhi International', country: 'India' },
  { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj International', country: 'India' },
  { code: 'BKK', city: 'Bangkok', name: 'Suvarnabhumi Airport', country: 'Thailand' },
  { code: 'KUL', city: 'Kuala Lumpur', name: 'Kuala Lumpur International', country: 'Malaysia' },
  { code: 'CGK', city: 'Jakarta', name: 'Soekarno-Hatta International', country: 'Indonesia' },
  
  // Middle East
  { code: 'DOH', city: 'Doha', name: 'Hamad International', country: 'Qatar' },
  { code: 'AUH', city: 'Abu Dhabi', name: 'Abu Dhabi International', country: 'UAE' },
  { code: 'IST', city: 'Istanbul', name: 'Istanbul Airport', country: 'Turkey' },
  
  // Europe
  { code: 'MAD', city: 'Madrid', name: 'Adolfo Suárez Madrid-Barajas', country: 'Spain' },
  { code: 'BCN', city: 'Barcelona', name: 'Barcelona-El Prat', country: 'Spain' },
  { code: 'FCO', city: 'Rome', name: 'Leonardo da Vinci-Fiumicino', country: 'Italy' },
  { code: 'MXP', city: 'Milan', name: 'Malpensa Airport', country: 'Italy' },
  { code: 'ZUR', city: 'Zurich', name: 'Zurich Airport', country: 'Switzerland' },
];

// Search function to find airports by query
export function searchAirports(query) {
  if (!query || query.length < 1) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  
  return airports.filter(airport => {
    const codeMatch = airport.code.toLowerCase().includes(lowerQuery);
    const cityMatch = airport.city.toLowerCase().includes(lowerQuery);
    const nameMatch = airport.name.toLowerCase().includes(lowerQuery);
    const countryMatch = airport.country.toLowerCase().includes(lowerQuery);
    
    return codeMatch || cityMatch || nameMatch || countryMatch;
  }).slice(0, 8); // Limit to 8 results
}
