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

  nextRoomId = 1;
  nextUserId = 1;
  nextBookingId = 1;
}

let nextRoomId = 1;
let nextUserId = 1;
let nextBookingId = 1;

export function getNextRoomId(): number {
  return nextRoomId++;
}

export function getNextUserId(): number {
  return nextUserId++;
}

export function getNextBookingId(): number {
  return nextBookingId++;
}
