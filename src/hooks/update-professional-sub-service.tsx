import AsyncStorage from '@react-native-async-storage/async-storage';

import { client } from '@/api';

export const updateProfessionalData = async (updates: any) => {
  const token = await AsyncStorage.getItem('accessToken');
  if (!token) throw new Error('Token manquant');

  const res = await client.put('/api/users/professional/update/', updates);

  return res.data.data;
};
