export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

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

export interface City {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface Career {
  id: number;
  name: string;
  icon: string;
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

export interface Professional {
  id: number;
  user: User;
  username: string;
  phoneNumber: string;
  companyName: string;
  companyAddress: City;
  services: Service[];
  bio: string;
  presentationVideo: string | null;
  logo: string | null;
  statusAvailable: boolean;
  badge: string;
  career: Career;
  type: string;
  professionalSubscription: any; // ou null ou un autre type si besoin
  isAvailableForNormalRequests: boolean;
  isAvailableForUrgentRequests: boolean;
  messengerUrl: string;
  whatsappUrl: string;
  createdAt: string;
  profileCompletion: number;
}
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export type ProfessionalResponse = ApiResponse<Professional>;
