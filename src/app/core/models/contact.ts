export interface Contact {
  id?: number;
  fullname: string;
  email: string;
  subject: string;
  message: string;
  isSubscribed: boolean;
  createdAt?: string;
}

export interface ContactResponse {
  page: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  data: Contact[];
}