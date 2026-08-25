export interface Booking {

  id?: number;

  eventName: string;

  eventDate: string;

  albumImages: number;

  phoneNumber: string;

  createdAt?: string;

  status?: string;

}


export interface BookingResponse {

  page: number;

  pageSize: number;

  totalRecords: number;

  totalPages: number;

  hasPreviousPage: boolean;

  hasNextPage: boolean;

  data: Booking[];

}