interface Address {
  id: number;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface Service {
  id: number;
  name: string;
  icon: string;
  isUrgent: boolean;
  subServices: Service[];
}

interface Career {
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
  image?: string;
  isDeleted: boolean;
  isSuspended: boolean;
  suspensionStartDate?: string | null;
  suspensionEndDate?: string | null;
  companyName?: string;
  companyPhoneNumber?: string;
  companyAddress?: Address;
  services?: Service[];
  bio?: string;
  presentationVideo?: string;
  logo?: string;
  statusAvailable: boolean;
  badge?: string;
  career?: Career;
  type: string;
  professionalSubscription?: string | null;
  isAvailableForNormalRequests: boolean;
  isAvailableForUrgentRequests: boolean;
  messengerUrl?: string;
  whatsappUrl?: string;
  createdAt: string;
  profileCompletion: number;
}
interface UpdateResponse {
  company_name?: string;
  whatsapp_url?: string;
  messenger_url?: string;
  career_name?: string; // Ajout du champ career_name
  career_icon?: string; // Ajout du champ career_icon
}