export type City = {
  id: number;
  city: string;
  country: string;
};

export type Location = {
  id: number;
  companyPhoneNumber?: string;
  isPrimary?: boolean;
  companyAddress: City;
};
