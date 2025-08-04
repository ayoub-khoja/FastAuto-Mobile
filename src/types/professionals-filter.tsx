export interface Professional_Filter {
  id: number;
  companyName: string;
  logo: string;
  latitude?: number; // latitude de l'entreprise
  longitude?: number; // longitude de l'entreprise
  user: {
    id: number;
    username: string;
    email: string;
    phoneNumber: string;
    firstName: string;
    lastName: string;
    image: string;
    userType: string;
    isDeleted: boolean;
    isSuspended: boolean;
    suspensionStartDate: string | null;
    suspensionEndDate: string | null;
  };
  career?: {
    name: string;
    id: number;
  };
  companyAddress?: {
    city: string;
    id: number;
    latitude?: number; // latitude de l'adresse de l'entreprise
    longitude?: number; // longitude de l'adresse de l'entreprise
  };
  Professional?: {
    id: string;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
    career: {
      name: string;
      icon: string;
    };
  };
}
