export type Municipality = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
};

export type City = {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
};

export type User = {
  id: number;
  email: string;
  username: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  userType: string;
  image: string;
  isDeleted: boolean;
  isSuspended: boolean;
  suspensionStartDate: string | null;
  suspensionEndDate: string | null;
};

export type ClientDetails = {
  id: number;
  user: User;
  username: string;
  phoneNumber: string;
  email: string;
  firstName: string;
  lastName: string;
  city: City;
  municipality: Municipality | null;
  latitude: number | null;
  longitude: number | null;
  createdAt: string;
};

export type CarBrand = {
  id: number;
  name: string;
  icon?: string;
};

export type CarModel = {
  id: number;
  name: string;
  brand: CarBrand;
};

export type CarDetails = {
  id: number;
  model: CarModel;
  year: number;
  currentMileage: number;
  lastOilChangeDate: string;
  batteryInstallationDate: string;
  estimatedAnnualMileage: string;
};

export type Career = {
  id: number;
  name: string;
  icon: string;
};

export type ProfessionalDetails = {
  id: number;
  user: User;
  companyName: string;
  phoneNumber: string;
  logo: string;
  career: Career;
};

export type SubService = {
  subservice: number;
  subserviceName: string;
  isAvailableAtHome: boolean;
};

export type ServiceDetails = {
  id: number;
  name: string;
  icon: string;
  isUrgent: boolean;
  subServices: SubService[];
};

export type ReportImage = {
  id: number;
  image: string;
};

export type ReportDetails = {
  id: number;
  description: string;
  voiceMessages: string[];
  images: ReportImage[];
};

export type Location = {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
};

export type ServiceRequestItem = {
  id: number;
  clientDetails: ClientDetails;
  carDetails: CarDetails | null;
  preferredDate: string;
  serviceMode: 'Sur place' | 'À domicile' | string;
  createdAt: string;
  requestType: string;
  reportDetails: ReportDetails;
  serviceDetails: ServiceDetails;
  serviceRequestCount: number;
  status: string;
  statusProfessional: string;
  location: Location;
  municipality: Municipality | null;
  latitude: number | null;
  longitude: number | null;
  professionalDetails: ProfessionalDetails | null;
};
