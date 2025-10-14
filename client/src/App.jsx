import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:3000/api';

function App() {
  const [trains, setTrains] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('trains');
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [formData, setFormData] = useState({ passengerName: '', age: '' });
  const [searchPNR, setSearchPNR] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [seatMap, setSeatMap] = useState(null);

  useEffect(() => {
    fetchTrains();
    fetchBookings();
  }, []);

  const fetchTrains = async () => {
    try {
      const res = await fetch(`${API_URL}/trains`);
      const data = await res.json();
      setTrains(data);
    } catch (error) {
      showMessage('Error fetching trains', 'error');
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/bookings`);
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      showMessage('Error fetching bookings', 'error');
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  const fetchSeats = async (trainNumber) => {
    try {
      const res = await fetch(`${API_URL}/seats/${trainNumber}`);
      const data = await res.json();
      setSeatMap(data);
    } catch (error) {
      showMessage('Error fetching seats', 'error');
    }
  };

  const handleTrainSelect = (train) => {
    if (train.availableSeats > 0) {
      setSelectedTrain(train);
      fetchSeats(train.trainNumber);
    }
  };

  const handleBookTicket = async (e) => {
    e.preventDefault();
    if (!selectedTrain || !formData.passengerName || !formData.age) {
      showMessage('Please fill all fields', 'error');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trainNumber: selectedTrain.trainNumber,
          passengerName: formData.passengerName,
          age: parseInt(formData.age)
        })
      });

      const data = await res.json();
      
      if (res.ok) {
        showMessage(`Booking successful! PNR: ${data.booking.pnr}, Seat: ${data.booking.seatNumber}`, 'success');
        setFormData({ passengerName: '', age: '' });
        setSelectedTrain(null);
        setSeatMap(null);
        fetchTrains();
        fetchBookings();
      } else {
        showMessage(data.error || 'Booking failed', 'error');
      }
    } catch (error) {
      showMessage('Error booking ticket', 'error');
    }
  };

  const handleCancelBooking = async (pnr) => {
    if (!confirm(`Are you sure you want to cancel booking PNR ${pnr}?`)) return;

    try {
      const res = await fetch(`${API_URL}/bookings/${pnr}`, {
        method: 'DELETE'
      });

      const data = await res.json();
      
      if (res.ok) {
        showMessage(`Booking cancelled! Refund: ₹${data.refund}`, 'success');
        fetchTrains();
        fetchBookings();
      } else {
        showMessage(data.error || 'Cancellation failed', 'error');
      }
    } catch (error) {
      showMessage('Error cancelling booking', 'error');
    }
  };

  const handleSearchPNR = async (e) => {
    e.preventDefault();
    if (!searchPNR) return;

    try {
      const res = await fetch(`${API_URL}/bookings/${searchPNR}`);
      
      if (res.ok) {
        const data = await res.json();
        setSearchResult(data);
        showMessage('Booking found!', 'success');
      } else {
        setSearchResult(null);
        showMessage('Booking not found', 'error');
      }
    } catch (error) {
      showMessage('Error searching booking', 'error');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🚂 Railway Reservation System</h1>
        <p className="subtitle">DSA Implementation with React & Node.js</p>
      </header>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="tabs">
        <button 
          className={activeTab === 'trains' ? 'active' : ''} 
          onClick={() => setActiveTab('trains')}
        >
          Available Trains
        </button>
        <button 
          className={activeTab === 'book' ? 'active' : ''} 
          onClick={() => setActiveTab('book')}
        >
          Book Ticket
        </button>
        <button 
          className={activeTab === 'bookings' ? 'active' : ''} 
          onClick={() => setActiveTab('bookings')}
        >
          My Bookings
        </button>
        <button 
          className={activeTab === 'search' ? 'active' : ''} 
          onClick={() => setActiveTab('search')}
        >
          Search PNR
        </button>
      </div>

      <div className="content">
        {activeTab === 'trains' && (
          <div className="trains-section">
            <h2>Available Trains</h2>
            <div className="trains-grid">
              {trains.map(train => (
                <div key={train.trainNumber} className="train-card">
                  <div className="train-header">
                    <h3>{train.trainName}</h3>
                    <span className="train-number">#{train.trainNumber}</span>
                  </div>
                  <div className="train-route">
                    <span className="station">{train.source}</span>
                    <span className="arrow">→</span>
                    <span className="station">{train.destination}</span>
                  </div>
                  <div className="train-details">
                    <div className="detail">
                      <span className="label">Fare:</span>
                      <span className="value">₹{train.fare}</span>
                    </div>
                    <div className="detail">
                      <span className="label">Available Seats:</span>
                      <span className={`value ${train.availableSeats < 10 ? 'low' : ''}`}>
                        {train.availableSeats}/{train.totalSeats}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'book' && (
          <div className="book-section">
            <h2>Book Ticket</h2>
            <div className="book-form">
              <div className="train-select">
                <h3>Select Train</h3>
                <div className="trains-list">
                  {trains.map(train => (
                    <div 
                      key={train.trainNumber}
                      className={`train-option ${selectedTrain?.trainNumber === train.trainNumber ? 'selected' : ''} ${train.availableSeats === 0 ? 'disabled' : ''}`}
                      onClick={() => handleTrainSelect(train)}
                    >
                      <div className="train-info">
                        <strong>{train.trainName}</strong>
                        <span className="route">{train.source} → {train.destination}</span>
                      </div>
                      <div className="train-price">₹{train.fare}</div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedTrain && seatMap && (
                <div className="seat-visualization">
                  <h3>Seat Availability for {selectedTrain.trainName}</h3>
                  <div className="seat-legend">
                    <span className="legend-item"><span className="seat-demo available"></span> Available</span>
                    <span className="legend-item"><span className="seat-demo occupied"></span> Occupied</span>
                  </div>
                  <div className="seat-map">
                    {seatMap.seats.map(seat => (
                      <div 
                        key={seat.seatNumber}
                        className={`seat ${seat.occupied ? 'occupied' : 'available'}`}
                        title={`Seat ${seat.seatNumber} - ${seat.occupied ? 'Occupied' : 'Available'}`}
                      >
                        {seat.seatNumber}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedTrain && (
                <form onSubmit={handleBookTicket} className="passenger-form">
                  <h3>Passenger Details</h3>
                  <div className="form-group">
                    <label>Passenger Name</label>
                    <input
                      type="text"
                      value={formData.passengerName}
                      onChange={(e) => setFormData({...formData, passengerName: e.target.value})}
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                      placeholder="Enter age"
                      min="1"
                      max="120"
                      required
                    />
                  </div>
                  <p className="info-text">Next available seat will be automatically assigned</p>
                  <button type="submit" className="btn-primary">Book Ticket</button>
                </form>
              )}
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bookings-section">
            <h2>All Bookings</h2>
            {bookings.length === 0 ? (
              <p className="empty-state">No bookings found</p>
            ) : (
              <div className="bookings-table">
                <table>
                  <thead>
                    <tr>
                      <th>PNR</th>
                      <th>Passenger</th>
                      <th>Age</th>
                      <th>Train</th>
                      <th>Seat</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map(booking => {
                      const train = trains.find(t => t.trainNumber === booking.trainNumber);
                      return (
                        <tr key={booking.pnr}>
                          <td className="pnr">{booking.pnr}</td>
                          <td>{booking.passengerName}</td>
                          <td>{booking.age}</td>
                          <td>{train?.trainName || booking.trainNumber}</td>
                          <td>{booking.seatNumber}</td>
                          <td>
                            <button 
                              className="btn-cancel"
                              onClick={() => handleCancelBooking(booking.pnr)}
                            >
                              Cancel
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'search' && (
          <div className="search-section">
            <h2>Search Booking by PNR</h2>
            <form onSubmit={handleSearchPNR} className="search-form">
              <input
                type="number"
                value={searchPNR}
                onChange={(e) => setSearchPNR(e.target.value)}
                placeholder="Enter PNR Number"
                className="search-input"
              />
              <button type="submit" className="btn-primary">Search</button>
            </form>

            {searchResult && (
              <div className="search-result">
                <h3>Booking Details</h3>
                <div className="booking-card">
                  <div className="detail-row">
                    <span className="label">PNR:</span>
                    <span className="value">{searchResult.pnr}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Passenger:</span>
                    <span className="value">{searchResult.passengerName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Age:</span>
                    <span className="value">{searchResult.age}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Train:</span>
                    <span className="value">{searchResult.train?.trainName} (#{searchResult.trainNumber})</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Route:</span>
                    <span className="value">{searchResult.train?.source} → {searchResult.train?.destination}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Seat Number:</span>
                    <span className="value">{searchResult.seatNumber}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Fare:</span>
                    <span className="value">₹{searchResult.train?.fare}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
