import { client } from '@/api/common';

export const fetchReportReasons = async () => {
  try {
    const response = await client.get('/api/users/client-report/reasons');
    return Array.isArray(response.data?.data) ? response.data.data : [];
  } catch (error) {
    return [];
  }
};
