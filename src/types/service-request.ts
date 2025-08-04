export interface City {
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
  city: City;
  createdAt: string;
}

export interface Service {
  id: number;
  name: string;
  icon: string;
  isUrgent: boolean;
  subServices: Array<{
    id: number;
    name: string;
  }>;
}

export interface ReportDetails {
  id: number;
  description: string;
  voiceMessages: Array<{
    id: number;
    voiceMessage: string;
  }>;
  images: Array<{
    id: number;
    image: string;
  }>;
}

export interface ProfessionalDetails {
  id: number;
  username: string;
  companyName: string;
  services: Service[];
  bio: string;
  statusAvailable: boolean;
  logo: string;
  career: {
    id: number;
    name: string;
    icon: string;
  };
}

export interface ServiceRequest {
  id: number;
  clientDetails: User;
  professionalDetails: ProfessionalDetails;
  serviceDetails: Service;
  preferredDate: string;
  status: string;
  statusProfessional: string;
  location: number;
  serviceMode: string;
  createdAt: string;
  requestType: string;
  reportDetails: ReportDetails;
}