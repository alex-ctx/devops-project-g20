import { describe, expect, it } from '@jest/globals';
import { RoomsMapper } from '../src/mappers/rooms.mapper';
import { Room, RoomDTO } from '../src/models/room.model';

describe('RoomsMapper', () => {
  it('should map a NewRoomDTO to a NewRoom', () => {
    const newRoom = RoomsMapper.toNewRoom({
      name: '  Room A  ',
      capacity: 12,
      floor: 2,
      equipment: ['projector'],
    });
    expect(newRoom).toEqual({
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector'],
    });
  });

  it('should map a Room to a RoomDTO', () => {
    const room: Room = {
      id: 1,
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector', 'whiteboard'],
    };
    const dto = RoomsMapper.toRoomDTO(room);
    expect(dto).toEqual(room);
    // The DTO gets a copy of the equipment, not the internal array
    expect(dto.equipment).not.toBe(room.equipment);
  });

  it('should map a RoomDTO to a Room', () => {
    const dto: RoomDTO = {
      id: 1,
      name: '  Room A  ',
      capacity: 12,
      floor: 2,
      equipment: ['projector'],
    };
    const room = RoomsMapper.fromRoomDTO(dto);
    expect(room).toEqual({
      id: 1,
      name: 'Room A',
      capacity: 12,
      floor: 2,
      equipment: ['projector'],
    });
    expect(room.equipment).not.toBe(dto.equipment);
  });
});
