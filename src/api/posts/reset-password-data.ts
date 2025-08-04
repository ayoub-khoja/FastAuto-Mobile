import { client } from '../common';
export type ResetPasswordData = {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};
export const resetPassword = async (data: ResetPasswordData) => {
  const API_URL = '/api/users/user/reset-password/';

  try {
    const response = await client.post(API_URL, {
      ...data,
    });
    return response.data;
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
