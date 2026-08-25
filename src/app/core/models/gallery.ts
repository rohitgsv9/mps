export interface Gallery {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  featured: boolean;
  uploadedDate: string;
}

export interface GalleryResponse {
  page: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  data: Gallery[];
}

export interface GalleryUploadResponse {
  message: string;
  data: Gallery;
}