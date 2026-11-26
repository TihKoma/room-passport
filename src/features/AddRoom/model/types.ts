export enum BookingType {
  PRIVATE = '0',
  OPEN = '1',
  OFF = '2',
}

export type TAddRoomFormData = {
  nameRu: string;
  nameEn: string;
  booking: BookingType[];
  type: string[];
  office: string[];
  floor: string[];
  roomNumber: number;
};
