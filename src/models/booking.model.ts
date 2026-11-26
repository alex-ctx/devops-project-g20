// Booking model
// - Main model
export interface Booking {
  id: number;
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

// BookingDTO model
// - Use for API responses
// - Data sent by the client to update a booking
export interface BookingDTO {
  id: number;
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

// NewBooking model
// - Use for booking creation
export interface NewBooking {
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}

// NewBookingDTO model
// - Data sent by the client to create a booking
export interface NewBookingDTO {
  roomId: number;
  userId: number;
  date: string;
  startTime: string;
  endTime: string;
}
