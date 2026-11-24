// Room model
// - Main model
export interface Room {
  id: number;
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

// RoomDTO model
// - Use for API responses
// - Data sent by the client to update a room
export interface RoomDTO {
  id: number;
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

// NewRoom model
// - Use for room creation
export interface NewRoom {
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}

// NewRoomDTO model
// - Data sent by the client to create a room
export interface NewRoomDTO {
  name: string;
  capacity: number;
  floor: number;
  equipment: string[];
}
