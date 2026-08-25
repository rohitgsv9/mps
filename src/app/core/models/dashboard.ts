export interface DashboardSummary {
  totalBookings: number;
  pendingBookings: number;
  galleryImages: number;
  newEnquiries: number;
}

export interface BookingOverview {
  month: string;
  count: number;
}

export interface UpcomingEvent {
  id: number;
  eventName: string;
  eventDate: string;
  phoneNumber: string;
}

export interface RecentBooking {
  id: number;
  eventName: string;
  eventDate: string;
  albumImages: number;
  phoneNumber: string;
  status: string;
}

export interface DashboardResponse {
  summary: DashboardSummary;
  bookingOverview: BookingOverview[];
  upcomingEvents: UpcomingEvent[];
  recentBookings: RecentBooking[];
}