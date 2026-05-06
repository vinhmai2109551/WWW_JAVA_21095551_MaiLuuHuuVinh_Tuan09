// Define TypeScript interfaces for the user registration and login requests and responses
export interface UserRegistrationRequest {
  username: string;
  password: string;
}
// You can expand this with additional fields like email, fullName, etc. as needed.
export interface UserResponse {
  id: number;
  username: string;
}
// Define TypeScript interfaces for booking requests and responses
export interface BookingRequest {
    userId: number;
    totalPrice: number;
}
// You can expand this with additional fields like tourId, bookingDate, etc. as needed.
export interface BookingResponse {
    tourId: number;
    totalPrice: number;
    createdAt: string; 
}
// Tour creation request interface
export interface TourCreateRequest {
    name: string;
    price: number;
    description: string;
    availableSlots: number;
}

// Tour response interface
export interface TourResponse {
    tourId: number;
    tourName: string;
    price: number;
    status: string;
    availableSlots: number;
}

// Payment request and response interfaces
export interface PaymentRequest {
    userId: number;
    tourId: number;
    amount: number;
}

export interface PaymentResponse {
    transactionId: string;
    tourId: number;
    success: boolean;
    message: string;
}
