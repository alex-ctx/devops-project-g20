import { Request, Response, Router } from 'express';
import { bookings, getNextRoomId, rooms } from '../models/data';
import { Room } from '../models/room.model';
import {
  filterRooms,
  isValidRoom,
  isValidRoomDTO,
  parseRoomFilters,
} from '../utils/rooms.utils';
import { RoomsMapper } from '../mappers/rooms.mapper';

export const roomsController = Router();

/**
 * Returns the room with the given id, or undefined if it does not exist
 */
function findRoom(id: string): Room | undefined {
  return rooms.find((room) => room.id === Number(id));
}

// GET /rooms: list of the rooms, with optional filters
roomsController.get('/', (req: Request, res: Response) => {
  const filters = parseRoomFilters(req.query);
  if (!filters) {
    res.status(400).json({ error: 'Invalid filters' });
    return;
  }
  const result = filterRooms(rooms, filters);
  res.status(200).json(result.map((room) => RoomsMapper.toRoomDTO(room)));
});

// GET /rooms/:id: details of one room
roomsController.get('/:id', (req: Request, res: Response) => {
  const room = findRoom(req.params.id);
  if (!room) {
    res.status(404).json({ error: 'Room not found' });
    return;
  }
  res.status(200).json(RoomsMapper.toRoomDTO(room));
});

// POST /rooms: creation of a room
roomsController.post('/', (req: Request, res: Response) => {
  const data: unknown = req.body;
  if (!isValidRoom(data)) {
    res.status(400).json({ error: 'Invalid room data' });
    return;
  }
  const room: Room = {
    id: getNextRoomId(),
    ...RoomsMapper.toNewRoom(data),
  };
  rooms.push(room);
  res.status(201).json(RoomsMapper.toRoomDTO(room));
});

// PUT /rooms/:id: update of a room
// - The body is a full RoomDTO and its id must match the URL
roomsController.put('/:id', (req: Request, res: Response) => {
  const data: unknown = req.body;
  if (!isValidRoomDTO(data)) {
    res.status(400).json({ error: 'Invalid room data' });
    return;
  }
  if (data.id !== Number(req.params.id)) {
    res.status(400).json({ error: 'Room id does not match the URL' });
    return;
  }
  const room = findRoom(req.params.id);
  if (!room) {
    res.status(404).json({ error: 'Room not found' });
    return;
  }
  const updatedRoom = RoomsMapper.fromRoomDTO(data);
  rooms[rooms.indexOf(room)] = updatedRoom;
  res.status(200).json(RoomsMapper.toRoomDTO(updatedRoom));
});

// DELETE /rooms/:id: deletion of a room without bookings
roomsController.delete('/:id', (req: Request, res: Response) => {
  const room = findRoom(req.params.id);
  if (!room) {
    res.status(404).json({ error: 'Room not found' });
    return;
  }
  if (bookings.some((booking) => booking.roomId === room.id)) {
    res.status(409).json({ error: 'Room has bookings' });
    return;
  }
  rooms.splice(rooms.indexOf(room), 1);
  res.status(204).send();
});
