export interface Screening {
  id: string;
  match: string;
  opponent?: string;
  opponentLogo?: string;
  competition: string;
  date: string;
  time: string;
  venue: string;
  venueAddress?: string;
  poster?: string;
  description: string;
  isUpcoming: boolean;
  entryFee?: string;
  rsvpCount: number;
  capacity?: number;
  phase?: string;
  memberDiscount?: string;
  ticketUrl?: string; // External Ticket Purchase URL (BookMyShow, Paytm Insider, etc.)
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'Match' | 'Community' | 'Turf' | 'Merch' | 'General';
  image?: string;
  ctaText?: string;
  ctaLink?: string;
  isUrgent?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Screenings' | 'Members' | 'Team Members' | 'Football Team' | 'Matchdays' | 'Turf Games' | 'Fans' | 'Events';
  imageUrl: string;
  caption: string;
  date: string;
}

export interface CoreMember {
  id: string;
  name: string;
  role: string;
  department?: 'Core Team' | 'Working Committee' | 'Football & Operations';
  bio: string;
  imageUrl: string;
  favoritePlayer: string;
  socials: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
    whatsapp?: string;
  };
}

export interface Chant {
  id: string;
  title: string;
  catalanLyrics: string[];
  englishTranslation: string[];
  context: string;
  audioPlaceholderUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  year?: string;
  category: 'European' | 'Domestic' | 'Legend' | 'La Masia' | 'Global';
  description: string;
  trophiesCount?: number;
  imageUrl?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  imageUrl: string;
  images?: string[]; // Multiple photos for gallery carousel
  category: 'Apparel' | 'Accessories' | 'Collectibles';
  sizes: string[];
  inStock: boolean;
  badge?: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export interface MembershipConfig {
  culerPrice: number;
  sociPrice: number;
  taxRatePercent: number;
  platformFee: number;
  availableKitSizes: string[];
  sizePriceSlabs: Record<string, number>;
  razorpayKeyId?: string;
}

export interface ScreeningMediaConfig {
  driveFolderUrl: string;
  scrollerImages: string[];
}

export interface TurfEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  slotsTotal: number;
  slotsTaken: number;
  format: string; // e.g. 7v7, 5v5
  description: string;
}
