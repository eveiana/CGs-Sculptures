export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'collector' | 'artist' | 'curator';
  organization?: string;
  walletBalance: number;
}

export interface Bid {
  id: string;
  sculptureId: string;
  bidderId: string;
  bidderName: string;
  bidderEmail: string;
  bidderAvatar?: string;
  amount: number;
  timestamp: string;
  isAutoBid?: boolean;
}

export interface Sculpture {
  id: string;
  title: string;
  artist: string;
  artistBio?: string;
  year: number;
  medium: string;
  category: 'Terracotta & Clay' | 'Bronze' | 'Wood' | 'Glass' | 'Marble & Stone' | 'Metal' | 'Kinetic' | 'Ceramic & Mixed';
  dimensions: string;
  weight: string;
  startingBid: number;
  currentBid: number;
  reservePrice: number;
  reserveMet: boolean;
  bidCount: number;
  imageUrl: string;
  galleryImages: string[];
  endTime: string; // ISO string
  status: 'live' | 'ending_soon' | 'sold' | 'upcoming';
  description: string;
  provenance: string;
  authenticityCertificate: string;
  estimatedValue: string;
  featured?: boolean;
  sellerId: string;
  sellerName: string;
  sellerOrg?: string;
  bids: Bid[];
}

export type FilterCategory = 'All' | 'Terracotta & Clay' | 'Bronze' | 'Wood' | 'Glass' | 'Marble & Stone' | 'Metal' | 'Kinetic' | 'Ceramic & Mixed';
export type SortOption = 'ending-soon' | 'bid-high' | 'bid-low' | 'most-active' | 'newest';
