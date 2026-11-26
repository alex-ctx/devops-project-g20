import {
  Booking,
  BookingDTO,
  NewBooking,
  NewBookingDTO,
} from '../models/booking.model';

export class BookingsMapper {
  // Maps a NewBookingDTO to a NewBooking model
  public static toNewBooking(dto: NewBookingDTO): NewBooking {
    return {
      roomId: dto.roomId,
      userId: dto.userId,
      date: dto.date,
      startTime: dto.startTime,
      endTime: dto.endTime,
    };
  }

  // Maps a Booking model to a BookingDTO model
  public static toBookingDTO(booking: Booking): BookingDTO {
    return {
      id: booking.id,
      roomId: booking.roomId,
      userId: booking.userId,
      date: booking.date,
      startTime: booking.startTime,
      endTime: booking.endTime,
    };
  }

  // Maps a BookingDTO model to a Booking model
  // - Used for the update
  public static fromBookingDTO(dto: BookingDTO): Booking {
    return {
      id: dto.id,
      roomId: dto.roomId,
      userId: dto.userId,
      date: dto.date,
      startTime: dto.startTime,
      endTime: dto.endTime,
    };
  }
}
