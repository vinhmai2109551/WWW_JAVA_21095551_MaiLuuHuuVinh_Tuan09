import { mockTours, mockUsers, mockBookings, mockToursForComponent } from '../mockData';
import './MockDataDashboard.css';

export default function MockDataDashboard() {
  return (
    <div className="mock-data-dashboard">
      <h1>Mock Data Summary</h1>

      {/* Tours Section */}
      <section className="mock-section">
        <h2>Mock Tours (API Format: TourResponse)</h2>
        <div className="data-grid">
          {mockTours.map((tour) => (
            <div key={tour.tourId} className="data-card">
              <h4>{tour.tourName}</h4>
              <p>
                <strong>ID:</strong> {tour.tourId}
              </p>
              <p>
                <strong>Price:</strong> ${tour.price}
              </p>
              <p>
                <strong>Status:</strong> {tour.status}
              </p>
              <p>
                <strong>Available Slots:</strong> {tour.availableSlots}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tours for Component Section */}
      <section className="mock-section">
        <h2>Mock Tours (Component Format: with title)</h2>
        <div className="data-grid">
          {mockToursForComponent.map((tour) => (
            <div key={tour.tourId} className="data-card">
              <h4>{tour.tourName}</h4>
              <p>
                <strong>ID:</strong> {tour.tourId}
              </p>
              <p>
                <strong>Price:</strong> ${tour.price}
              </p>
              <p>
                <strong>Status:</strong> {tour.status}
              </p>
              <p>
                <strong>Available Slots:</strong> {tour.availableSlots}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Users Section */}
      <section className="mock-section">
        <h2>Mock Users (UserResponse)</h2>
        <div className="data-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bookings Section */}
      <section className="mock-section">
        <h2>Mock Bookings (BookingResponse)</h2>
        <div className="data-table">
          <table>
            <thead>
              <tr>
                <th>Tour ID</th>
                <th>Total Price</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody>
              {mockBookings.map((booking, idx) => (
                <tr key={idx}>
                  <td>{booking.tourId}</td>
                  <td>${booking.totalPrice}</td>
                  <td>{booking.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
