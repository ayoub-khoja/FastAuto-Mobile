import { client } from '../common';

export type ApiFormData = {
  lastName: string;
  firstName: string;
  phoneNumber: string;
  company: string;
  careerId: number;
  phone: string;
  address?: string;
  city?: number;
  municipality?: {
    name: any;
    latitude: number;
    longitude: number;
  } | null;
  latitude?: number;
  longitude?: number;
  notes?: { message: string }[];
};

export const sendStepOneData = async (data: ApiFormData) => {
  const API_URL = 'api/users/professional-request/create/';
  try {
    const response = await client.post(API_URL, data);
    return response.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
