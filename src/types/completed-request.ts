export interface City {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface User {
  id: number;
  email: string;
  username: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  userType: string;
  image: string | null;
  isDeleted: boolean;
  isSuspended: boolean;
  suspensionStartDate: string | null;
  suspensionEndDate: string | null;
}

export interface SubService {
  id: number;
  name: string;
}

export interface Service {
  id: number;
  name: string;
  icon: string;
  isUrgent: boolean;
  subServices: SubService[];
}

export interface Report {
  id: number;
  description: string;
  voiceMessages: { id: number; voiceMessage: string }[];
  images: { id: number; image: string }[];
}

export interface CarDetails {
  id: number;
  model: {
    id: number;
    name: string;
    brand: {
      id: number;
      name: string;
      icon: string;
    };
  };
  year: number;
  currentMileage: number;
  lastOilChangeDate: string;
  batteryInstallationDate: string;
  estimatedAnnualMileage: string;
}

export interface ClientDetails {
  id: number;
  username: string;
  phoneNumber: string;
  email: string;
  firstName: string;
  lastName: string;
  city: City;
  createdAt: string;
  user: User;
}

export interface ProfessionalDetails {
  id: number;
  username: string;
  phoneNumber: string;
  companyName: string;
  logo: string;
  carreer: string;
  statusAvailable: boolean;
  badge: string;
  presentationVideo?: string;
  bio: string;
  messengerUrl?: string;
  whatsappUrl?: string;
  profileCompletion?: number;
  createdAt: string;
  type: string;
  services: Service[];
  companyAddress: City;
  user: User;
  career?: {
    id: number;
    name: string;
    icon: string;
  };
}

export interface CompletedRequest {
  id: number;
  status: string;
  statusProfessional: string;
  preferredDate: string;
  serviceMode: string;
  requestType: string;
  createdAt: string;
  serviceDetails: Service;
  professionalDetails: ProfessionalDetails;
  clientDetails: ClientDetails;
  reportDetails?: Report;
  carDetails?: CarDetails;
  location: City;
  serviceRequestCount: number;
}