import { NewRoom, NewRoomDTO, Room, RoomDTO } from '../models/room.model';

export class RoomsMapper {
  // Maps a NewRoomDTO to a NewRoom model
  // - Removes the spaces around the name
  // - Copies the equipment array
  public static toNewRoom(dto: NewRoomDTO): NewRoom {
    return {
      name: dto.name.trim(),
      capacity: dto.capacity,
      floor: dto.floor,
      equipment: [...dto.equipment],
    };
  }

  // Maps a Room model to a RoomDTO model
  // - Copies the equipment array
  public static toRoomDTO(room: Room): RoomDTO {
    return {
      id: room.id,
      name: room.name,
      capacity: room.capacity,
      floor: room.floor,
      equipment: [...room.equipment],
    };
  }

  // Maps a RoomDTO model to a Room model
  // - Used for the update
  // - Removes the spaces around the name
  // - Copies the equipment array
  public static fromRoomDTO(dto: RoomDTO): Room {
    return {
      id: dto.id,
      name: dto.name.trim(),
      capacity: dto.capacity,
      floor: dto.floor,
      equipment: [...dto.equipment],
    };
  }
}
