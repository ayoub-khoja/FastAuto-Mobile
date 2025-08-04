import { client } from '../common';

export type CreatePasswordData = {
  phoneNumber: string;
  password: string;
  confirmPassword: string;
};

export const createPasswordByPhone = async (data: CreatePasswordData) => {
  const API_URL = 'api/users/user/create-password-by-phone/';

  try {
    const response = await client.post(API_URL, {
      phone_number: data.phoneNumber,
      password: data.password,
      confirm_password: data.confirmPassword,
    });

    return response.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
