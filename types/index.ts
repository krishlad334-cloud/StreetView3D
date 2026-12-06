export type PortfolioCategory =
  | "Luxury Apartments"
  | "Modern Villas"
  | "Residential"
  | "Commercial"
  | "Office"
  | "Kitchen"
  | "Bedroom";

export interface PortfolioProject {
  _id?: string;
  title: string;
  slug: string;
  category: PortfolioCategory;
  location: string;
  area: string;
  year: string;
  client: string;
  shortDescription: string;
  description: string;
  materials: string[];
  featuredImage: string;
  images: string[];
  featured: boolean;
  order: number;
  createdAt?: string;
}

export interface ServiceItem {
  _id?: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  image: string;
  features: string[];
  order: number;
  active: boolean;
}

export type InquiryStatus = "new" | "reviewed" | "contacted" | "archived";

export interface ContactInquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budget: string;
  message: string;
  status: InquiryStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor";
}

export interface DroneStageMeta {
  id: string;
  index: string;
  label: string;
  category: string;
  headline: string;
  description: string;
  highlights: string[];
  materials: string[];
  scrollStart: number;
  scrollEnd: number;
  align: "left" | "right" | "center";
}
