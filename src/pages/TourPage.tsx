import { useEffect, useState, useRef, type FormEvent, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Calendar,
  Clock3,
  Edit2,
  Info,
  LogOut,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Ticket,
  Trash2,
  User,
} from 'lucide-react';
import './TourPage.css';
import TravelLogo from '../components/TravelLogo';
import { mockToursForComponent } from '../mockData';
import { getTours } from '../services/tourService';
import type { TourResponse } from '../type';

type Tour = {
  tourId: number;
  tourName: string;
  location: string;
  duration: string;
  price: number;
  rating: number;
  image: string;
  description: string;
};

type Booking = {
  id: number;
  tour: Tour;
  guests: string;
  startDate: string;
};

const tourFallbacks = new Map(mockToursForComponent.map((tour) => [tour.tourId, tour]));

const mapApiTourToUiTour = (tour: TourResponse): Tour => {
  const fallback = tourFallbacks.get(tour.tourId) ?? mockToursForComponent[0];

  return {
    ...fallback,
    ...tour,
  };
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);

export default function TourPage() {
  const [tours, setTours] = useState<Tour[]>(mockToursForComponent);
  const [activeTab, setActiveTab] = useState<'home' | 'bookings'>('home');
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [bookingTour, setBookingTour] = useState<Tour | null>(null);
  const [userName] = useState(() => localStorage.getItem('dora_user') || 'Guest User');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const [dropdownStyle, setDropdownStyle] = useState<CSSProperties | null>(null);
  // const [isLoadingTours, setIsLoadingTours] = useState(true);
  // const [tourError, setTourError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    const loadTours = async () => {
      setIsLoadingTours(true);
      // setTourError(null);

      try {
        const apiTours = await getTours();
        if (!isActive) {
          return;
        }

        const mappedTours = apiTours.map(mapApiTourToUiTour);
        setTours(mappedTours.length > 0 ? mappedTours : mockToursForComponent);
      } catch (error) {
        if (!isActive) {
          return;
        }
        // backend error suppressed for FE testing; using mock data silently
        setTours(mockToursForComponent);
        console.error('Failed to load tours from backend:', error);
      } finally {
        if (isActive) {
          setIsLoadingTours(false);
        }
      }
    };

    void loadTours();

    return () => {
      isActive = false;
    };
  }, []);

  // compute dropdown position when menu opens or window resizes/scrolls
  useEffect(() => {
    function updatePos() {
      if (!profileRef.current) return setDropdownStyle(null);
      const rect = profileRef.current.getBoundingClientRect();
      const width = 220; // match CSS width
      const left = Math.max(8, rect.left + rect.width / 2 - width / 2);
      const top = rect.bottom + 12;
      setDropdownStyle({ position: 'fixed', left: `${left}px`, top: `${top}px`, width: `${width}px`, zIndex: 9999 });
    }

    if (showProfileMenu) {
      updatePos();
      window.addEventListener('resize', updatePos);
      window.addEventListener('scroll', updatePos, true);
    }

    return () => {
      window.removeEventListener('resize', updatePos);
      window.removeEventListener('scroll', updatePos, true);
    };
  }, [showProfileMenu]);

  const handleBook = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!bookingTour) {
      return;
    }

    const formData = new FormData(e.currentTarget);
    const newBooking: Booking = {
      id: Date.now(),
      tour: bookingTour,
      guests: String(formData.get('guests') ?? '1'),
      startDate: String(formData.get('startDate') ?? ''),
    };

    setMyBookings((current) => [...current, newBooking]);
    alert(`Successfully requested booking for ${bookingTour.tourName}.`);
    setBookingTour(null);
    setActiveTab('bookings');
  };

  const handleRemoveBooking = (id: number) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      setMyBookings((current) => current.filter((booking) => booking.id !== id));
    }
  };

  return (
    <div className="tour-page">
      <div className="page-orb page-orb-left" />
      <div className="page-orb page-orb-right" />

      <nav className="navbar glass-nav">
        <div className="logo">
          <TravelLogo size="md" />
        </div>

        <div className="nav-links">
          <a
            href="#"
            className={activeTab === 'home' ? 'active' : ''}
            onClick={(event) => {
              event.preventDefault();
              setActiveTab('home');
            }}
          >
            Explore
          </a>
          <a
            href="#"
            className={activeTab === 'bookings' ? 'active' : ''}
            onClick={(event) => {
              event.preventDefault();
              setActiveTab('bookings');
            }}
          >
            My Bookings
          </a>

          <div className="user-profile-container" ref={profileRef} onClick={() => setShowProfileMenu(!showProfileMenu)}>
            <div className="user-profile">
              <User size={20} />
            </div>
            <span className="user-name-display">{userName}</span>
          </div>

          {createPortal(
            showProfileMenu ? (
              <AnimatePresence>
                <motion.div
                  className="profile-dropdown"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  style={dropdownStyle || undefined}
                >
                  <div className="dropdown-item">
                    <User size={16} /> Profile
                  </div>
                  <div className="dropdown-divider" />
                  <div
                    className="dropdown-item text-danger"
                    onClick={() => {
                      localStorage.removeItem('dora_user');
                      window.location.href = '/auth';
                    }}
                  >
                    <LogOut size={16} /> Logout
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : null,
            document.body,
          )}
        </div>
      </nav>

      <main className="tour-content">
        {activeTab === 'home' ? (
          <>
            <div className="search-section">
              <div className="search-kicker">
                <Sparkles size={16} /> Curated travel experiences
              </div>
              <h2>Find your next blue-water escape</h2>
              <p>Elegant tours, richer details, and a smoother booking flow designed for a more premium feel.</p>
              {/* {isLoadingTours && <p className="tour-api-status">Loading tours from backend...</p>} */}

              <div className="search-bar">
                <div className="search-input">
                  <Search className="icon" size={20} />
                  <input type="text" placeholder="Where do you want to go?" />
                </div>
                <button className="search-btn">Explore</button>
              </div>
            </div>

            <div className="tours-grid">
              {tours.map((tour, index) => (
                <motion.div
                  key={tour.tourId}
                  className="tour-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedTour(tour)}
                >
                  <div className="tour-image">
                    <img src={tour.image} alt={tour.tourName} />
                    <div className="tour-price">
                      {formatPrice(tour.price)} <span>/ person</span>
                    </div>
                  </div>

                  <div className="tour-details">
                    <div className="tour-header">
                      <h3>{tour.tourName}</h3>
                      <div className="tour-rating">
                        <Star size={16} className="star-icon" />
                        <span>{tour.rating}</span>
                      </div>
                    </div>

                    <div className="tour-meta">
                      <span className="meta-item">
                        <MapPin size={16} /> {tour.location}
                      </span>
                      <span className="meta-item">
                        <Calendar size={16} /> {tour.duration}
                      </span>
                    </div>

                    <p className="tour-summary">{tour.description}</p>

                      <div className="tour-actions-row">
                      <button
                        className="detail-btn"
                        onClick={(event) => {
                          event.stopPropagation();
                          setSelectedTour(tour);
                        }}
                      >
                        Xem chi tiết
                      </button>
                      <button
                        className="book-btn"
                        onClick={(event) => {
                          event.stopPropagation();
                          setBookingTour(tour);
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <div className="bookings-section">
            <div className="bookings-hero">
              <div>
                <div className="search-kicker bookings-kicker">
                  <Sparkles size={16} /> Your travel dashboard
                </div>
                <h2>My Bookings</h2>
                <p>Keep track of your confirmed trips, start dates, and booking status in one place.</p>
              </div>
              <div className="bookings-summary-card">
                <span className="summary-label">Total bookings</span>
                <strong>{myBookings.length}</strong>
                <span className="summary-hint">Trips saved in your itinerary</span>
              </div>
            </div>

            {myBookings.length === 0 ? (
              <div className="empty-bookings">
                <div className="empty-bookings-icon">
                  <Info size={30} />
                </div>
                <h3>No bookings yet</h3>
                <p>Explore the tour collection and book a trip to see it appear here.</p>
                <button className="search-btn" onClick={() => setActiveTab('home')}>
                  Explore Tours
                </button>
              </div>
            ) : (
              <div className="booking-list">
                {myBookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    className="booking-item"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="booking-image-wrap">
                      <img src={booking.tour.image} alt="tour" className="booking-img" />
                      <div className="booking-price-chip">{formatPrice(booking.tour.price)}</div>
                    </div>

                    <div className="booking-info">
                      <div className="booking-topline">
                        <span className="booking-route">Booked trip</span>
                        <span className="booking-status">Pending confirmation</span>
                      </div>
                      <h3>{booking.tour.tourName}</h3>
                      <p>
                        <MapPin size={14} /> {booking.tour.location}
                      </p>
                      <div className="booking-meta booking-meta-grid">
                        <div>
                          <span className="meta-label">Start date</span>
                          <strong>{booking.startDate}</strong>
                        </div>
                        <div>
                          <span className="meta-label">Guests</span>
                          <strong>{booking.guests}</strong>
                        </div>
                        <div>
                          <span className="meta-label">Duration</span>
                          <strong>{booking.tour.duration}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="booking-actions">
                      <button className="edit-btn booking-action-btn">
                        <Edit2 size={16} /> Edit
                      </button>
                      <button className="delete-btn booking-action-btn" onClick={() => handleRemoveBooking(booking.id)}>
                        <Trash2 size={16} /> Cancel
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <AnimatePresence>
        {selectedTour && !bookingTour && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTour(null)}
          >
            <motion.div
              className="modal-content tour-detail-modal"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="detail-hero">
                <img src={selectedTour.image} alt="tour" />
                <div className="detail-hero-overlay">
                  <span className="detail-kicker">
                    <Sparkles size={14} /> Premium tour
                  </span>
                  <h2>{selectedTour.tourName}</h2>
                  <p>{selectedTour.description}</p>
                  <div className="detail-hero-stats">
                    <span>
                      <MapPin size={14} /> {selectedTour.location}
                    </span>
                    <span>
                      <Clock3 size={14} /> {selectedTour.duration}
                    </span>
                    <span>
                      <Star size={14} /> {selectedTour.rating} rating
                    </span>
                  </div>
                </div>
              </div>

              <div className="detail-body">
                <div className="detail-main">
                  <div className="detail-tags">
                    <span className="tag">
                      <MapPin size={16} /> {selectedTour.location}
                    </span>
                    <span className="tag">
                      <Calendar size={16} /> {selectedTour.duration}
                    </span>
                    <span className="tag">
                      <Star size={16} /> {selectedTour.rating} Rating
                    </span>
                  </div>

                  <div className="detail-desc">
                    <h3>About this tour</h3>
                    <p>{selectedTour.description}</p>
                  </div>

                  <div className="detail-grid">
                    <section className="detail-panel">
                      <h4>Trip highlights</h4>
                      <ul>
                        <li>
                          <ShieldCheck size={16} /> Premium handpicked stays
                        </li>
                        <li>
                          <ShieldCheck size={16} /> Curated sightseeing plan
                        </li>
                        <li>
                          <ShieldCheck size={16} /> Flexible support throughout the trip
                        </li>
                      </ul>
                    </section>

                    <section className="detail-panel">
                      <h4>Included</h4>
                      <ul>
                        <li>
                          <Ticket size={16} /> Airport or station transfer
                        </li>
                        <li>
                          <Ticket size={16} /> Daily breakfast
                        </li>
                        <li>
                          <Ticket size={16} /> Local guide and booking support
                        </li>
                      </ul>
                    </section>
                  </div>
                </div>

                <aside className="detail-aside">
                  <div className="price-card">
                    <span className="price-label">Starting from</span>
                    <span className="price-value">{formatPrice(selectedTour.price)}</span>
                    <p>per traveler, based on double occupancy</p>
                    <div className="price-note">
                      <ShieldCheck size={14} /> Free cancellation up to 24 hours
                    </div>
                  </div>
                </aside>
              </div>

              <div className="detail-footer">
                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => setSelectedTour(null)}>
                    Close
                  </button>
                  <button
                    type="button"
                    className="confirm-btn"
                    onClick={() => {
                      setBookingTour(selectedTour);
                      setSelectedTour(null);
                    }}
                  >
                    Book This Tour <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {bookingTour && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBookingTour(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="booking-modal-header">
                <span className="detail-kicker">
                  <Sparkles size={14} /> Final step
                </span>
                <h2>Confirm Booking</h2>
                <p>Review the selected tour and submit the booking request.</p>
              </div>

              <div className="booking-tour-info">
                <img src={bookingTour.image} alt="" />
                <div>
                  <h3>{bookingTour.tourName}</h3>
                  <p>
                    {bookingTour.location} · {bookingTour.duration}
                  </p>
                </div>
              </div>

              <form onSubmit={handleBook} className="booking-form">
                <div className="input-group">
                  <label>Guests</label>
                  <input type="number" name="guests" min="1" max="10" defaultValue="1" required />
                </div>
                <div className="input-group">
                  <label>Start Date</label>
                  <input type="date" name="startDate" required />
                </div>
                <div className="modal-actions">
                  <button type="button" className="cancel-btn" onClick={() => setBookingTour(null)}>
                    Cancel
                  </button>
                  <button type="submit" className="confirm-btn">
                    Confirm booking <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

