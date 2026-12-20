export type ServiceCategory =
  | 'all'
  | 'haircuts'
  | 'beard'
  | 'face'
  | 'style_color';

export interface ServiceItem {
  id: string;
  index: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  durationMin: number;
  priceMin: number;
  priceMax: number;
  popular?: boolean;
  featuredImage?: string;
}

export interface BarberProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  description: string;
  avatar?: string;
  rating?: number;
  reviewsCount?: number;
  nextDayLabel: string;
  nextSlots: string[];
  experienceTag: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
  aspectClass: string;
}

export interface GuestImpression {
  id: string;
  source: string;
  rating: string;
  text: string;
  focus: string;
}

export interface BookingRecord {
  id: string;
  createdAt: string;
  serviceIds: string[];
  serviceTitles: string[];
  totalPriceMin: number;
  totalPriceMax: number;
  totalDurationMin: number;
  barberId: string;
  barberName: string;
  dateISO: string;
  dateLabel: string;
  time: string;
  clientName: string;
  clientPhone: string;
  comment: string;
  status: 'confirmed' | 'cancelled';
}
