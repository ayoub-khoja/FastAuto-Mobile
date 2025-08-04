import { client } from '../common';
export interface AcceptSelectionResponse {
  success: boolean;
  message: string;
  data: object;
}
export const acceptSelection = async (
  selectionId: number
): Promise<AcceptSelectionResponse> => {
  const API_URL = `/api/service_request/professional-selections/${selectionId}/accept_selection/`;

  try {
    const response = await client.post(API_URL);

    return {
      success: response.data.success,
      message: response.data.message,
      data: response.data.data,
    };
  } catch (error: any) {
    throw error?.response?.data || error;
  }
};
