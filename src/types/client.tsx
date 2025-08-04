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
  phone_number: string;
  first_name: string;
  last_name: string;
  userType: string;
  image: string | null;
  isDeleted: boolean;
  isSuspended: boolean;
  suspensionStartDate: string | null;
  suspensionEndDate: string | null;
  city?: City; // Ville associée à l'utilisateur
}

export interface Client extends Omit<User, 'city'> {
  companyName?: string;
  address?: string;
  additionalInfo?: string;
  city?: Partial<City>; // Accepte un objet partiel de type City
}