import type { Component } from "./component.interface";

export interface ApiResponse<T> {
  message: string;
  body: T;
  status: number;
  token?: string;
  errors?: string[];
}
export interface AuthResponse {
  _id: string;
  username: string;
  password: string;
  role: string;
  userId: number;
  fullName: string;
  __v: number;
  token: string;
}

export interface CategoryResponse {
  _id: string;
  name: string;
  description: string;
  slug: string;
  status: boolean;
  color: string;
  categoryId: number;
  __v: number;
}

export interface CategoryResponseProyect {
  _id: string;
  name: string;
  description: string;
  slug: string;
  status: boolean;
  color: string;
  category_proyectId: number;
  __v: number;
}

export interface ImageResponse {
  _id: string;
  url: string;
  imageId: number;
  __v: number;
}

export type ColorType = "red" | "blue" | "green" | "yellow" | "purple";
export type ImageType = "ROUNDED" | "CIRCLE" | "SQUARE";

export interface ResponseBlog {
  _id: string;
  blogName: string;
  blogSlug: string;
  blogKey: string;
  description: string;
  user: {
    name: string;
  };
  image: ImageResponse;
  category: CategoryResponse;
  timeline: string;
  createdAt: string;
  blogId: number;
  __v: number;
  status: boolean;
  components: Component[];
}

export interface ResponseUser {
  isActive: boolean;
  _id: string;
  username: string;
  password: string;
  role: string;
  userId: number;
  fullName: string;
  __v: number;
  createdAt: string;
}
export interface ResponseProject {
  _id: string;
  projectName: string;
  projectSlug: string;
  description: string;
  user: {
    name: string;
  };
  image: ImageResponse;
  category: CategoryResponseProyect;
  createdAt: string;
  projectId: number;
  __v: number;
  status: boolean;
  feature: boolean;
  components: Component[];
  technologies: string[];
}

export interface ClientResponse {
  _id: string;
  name: string;
  url: string;
  clientId: number;
  isActive: boolean;
  feature: boolean;
  __v?: number;
}

export interface ContactResponse {
  _id: string;
  fullName: string;
  email: string;
  assunto: string;
  phone: string;
  message: string;
  status: boolean;
  contactStatus: string;
  createdAt: string;
  contactId: number;
  __v: number;
}

export interface SpeachItem {
  speachId?: number;
  name: string;
  speach: string;
}

export interface ExcludeUrlItem {
  excludeUrlId?: number;
  url: string;
}

export interface CrmCategoryResponse {
  categoryEnterpriseId: number;
  name: string;
  status: boolean;
  icon: string;
  speaches: SpeachItem[];
  excludes?: ExcludeUrlItem[];
  createdAt: string;
}

export interface EnterpriseSchedule {
  day: string;
  hours: string;
}

export interface EnterpriseTracking {
  trackingId: number;
  answered: boolean;
  date: string;
  channel: string;
  status: string;
  notes: string;
}

export interface EnterpriseSnapshot {
  enterpriseId: number;
  name?: string;
  address?: string;
  phone?: string;
}

export interface ProformaItem {
  proformaItemId?: number;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface ProformaResponse {
  _id?: string;
  proformaId?: number;
  code: string;
  status?: string;
  enterprise: EnterpriseSnapshot;
  items?: ProformaItem[];
  subtotal?: number;
  igv?: number;
  total?: number;
  issueDate?: string;
  expirationDate?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

export interface EnterpriseResponse {
  enterpriseId: number;
  name: string;
  address: string;
  street: string;
  phone: string;
  reviewCount: number;
  stars: string;
  urlGoogleMaps: string;
  lat: string;
  lng: string;
  website: string;
  schedules: EnterpriseSchedule[];
  category: CrmCategoryResponse;
  trackings: EnterpriseTracking[];
  proformas?: ProformaResponse[];
}

export interface PaginationMetadata {
  totalItems: number;
  itemCount: number;
  totalPages: number;
  currentPage: number | string;
}

export interface PaginatedApiResponse<T> {
  body: T;
  message: string;
  status: number;
  metadata: PaginationMetadata;
}
