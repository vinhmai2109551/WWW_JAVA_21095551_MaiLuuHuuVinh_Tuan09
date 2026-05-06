import type { TourResponse, UserResponse, BookingResponse, PaymentResponse } from './type';

/**
 * Mock tours matching TourResponse interface
 */
export const mockTours: TourResponse[] = [
  {
    tourId: 1,
    tourName: 'Bali Paradise Escape',
    price: 1200,
    status: 'available',
    availableSlots: 10,
  },
  {
    tourId: 2,
    tourName: 'Swiss Alps Adventure',
    price: 1500,
    status: 'available',
    availableSlots: 8,
  },
  {
    tourId: 3,
    tourName: 'Santorini Dreams',
    price: 1350,
    status: 'available',
    availableSlots: 12,
  },
  {
    tourId: 4,
    tourName: 'Tokyo Neon Lights',
    price: 1800,
    status: 'available',
    availableSlots: 6,
  },
  {
    tourId: 5,
    tourName: 'Paris Romance City',
    price: 1600,
    status: 'available',
    availableSlots: 9,
  },
  {
    tourId: 6,
    tourName: 'New York City Rush',
    price: 1400,
    status: 'available',
    availableSlots: 15,
  },
  {
    tourId: 7,
    tourName: 'Maldives Paradise',
    price: 2000,
    status: 'available',
    availableSlots: 5,
  },
  {
    tourId: 8,
    tourName: 'Sydney Beach Life',
    price: 1300,
    status: 'available',
    availableSlots: 11,
  },
];

/**
 * Mock users matching UserResponse interface
 */
export const mockUsers: UserResponse[] = [
  {
    id: 1,
    username: 'john_doe',
  },
  {
    id: 2,
    username: 'jane_smith',
  },
  {
    id: 3,
    username: 'traveler_mike',
  },
];

/**
 * Mock bookings matching BookingResponse interface
 */
export const mockBookings: BookingResponse[] = [
  {
    tourId: 1,
    totalPrice: 2400,
    createdAt: '2024-05-01T10:30:00',
  },
  {
    tourId: 3,
    totalPrice: 2700,
    createdAt: '2024-05-02T14:15:00',
  },
  {
    tourId: 5,
    totalPrice: 3200,
    createdAt: '2024-05-03T09:45:00',
  },
];

/**
 * Mock payments matching PaymentResponse interface
 */
export const mockPayments: PaymentResponse[] = [
  {
    transactionId: 'TXN-001-2024',
    tourId: 1,
    success: true,
    message: 'Payment processed successfully',
  },
  {
    transactionId: 'TXN-002-2024',
    tourId: 3,
    success: true,
    message: 'Payment processed successfully',
  },
  {
    transactionId: 'TXN-003-2024',
    tourId: 5,
    success: true,
    message: 'Payment processed successfully',
  },
];

/**
 * Mock tours for TourPage component
 */
export const mockToursForComponent = [
  {
    tourId: 1,
    tourName: 'Bali Paradise Escape',
    price: 1200,
    status: 'available',
    availableSlots: 10,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Bali, Indonesia',
    duration: '7 Days',
    rating: 4.9,
    description: 'Experience the magic of Bali with our guided tour. Explore ancient temples, lush rice terraces, and pristine beaches. Includes luxury accommodation and daily breakfast.',
  },
  {
    tourId: 2,
    tourName: 'Swiss Alps Adventure',
    price: 1500,
    status: 'available',
    availableSlots: 8,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Zermatt, Switzerland',
    duration: '5 Days',
    rating: 4.8,
    description: 'Ski, hike, and explore the breathtaking Swiss Alps. A perfect getaway for nature lovers and thrill-seekers.',
  },
  {
    tourId: 3,
    tourName: 'Santorini Dreams',
    price: 1350,
    status: 'available',
    availableSlots: 12,
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Santorini, Greece',
    duration: '6 Days',
    rating: 4.9,
    description: 'Discover the iconic blue and white architecture of Santorini. Watch world-famous sunsets and enjoy Mediterranean cuisine.',
  },
  {
    tourId: 4,
    tourName: 'Tokyo Neon Lights',
    price: 1800,
    status: 'available',
    availableSlots: 6,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Tokyo, Japan',
    duration: '8 Days',
    rating: 4.7,
    description: 'Immerse yourself in the bustling streets of Tokyo. From historic shrines to high-tech districts, experience the best of Japan.',
  },
  {
    tourId: 5,
    tourName: 'Paris Romance City',
    price: 1600,
    status: 'available',
    availableSlots: 9,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Paris, France',
    duration: '6 Days',
    rating: 4.9,
    description: 'Walk along the Seine, visit the Eiffel Tower, and experience world-class museums. A romantic getaway in the City of Light.',
  },
  {
    tourId: 6,
    tourName: 'New York City Rush',
    price: 1400,
    status: 'available',
    availableSlots: 15,
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'New York, USA',
    duration: '5 Days',
    rating: 4.6,
    description: 'Explore Times Square, Broadway, Central Park, and iconic skyscrapers. Experience the city that never sleeps.',
  },
  {
    tourId: 7,
    tourName: 'Maldives Paradise',
    price: 2000,
    status: 'available',
    availableSlots: 5,
    image: 'https://images.unsplash.com/photo-1537959787621-b0c2203e3bb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Maldives',
    duration: '7 Days',
    rating: 4.95,
    description: 'Crystal clear waters, overwater bungalows, and world-class diving. The ultimate tropical paradise.',
  },
  {
    tourId: 8,
    tourName: 'Sydney Beach Life',
    price: 1300,
    status: 'available',
    availableSlots: 11,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    location: 'Sydney, Australia',
    duration: '6 Days',
    rating: 4.7,
    description: 'Bondi Beach, Opera House, and stunning coastal views. Perfect for beach lovers and adventure seekers.',
  },
];
