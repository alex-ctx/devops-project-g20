import { Booking } from './booking.model';
import { Room } from './room.model';
import { User } from './user.model';

export const rooms: Room[] = [];
export const users: User[] = [];
export const bookings: Booking[] = [];

export function resetData(): void {
  rooms.length = 0;
  users.length = 0;
  bookings.length = 0;
}
