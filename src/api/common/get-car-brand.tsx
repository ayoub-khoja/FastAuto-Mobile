import { client } from '../common';
export const getCarBrands = async () => {
  try {
    const response = await client.get('/api/car/car/brands-with-models/');
    if (response.data && response.data.data) {
      const brands = response.data.data;
      return brands.map((brand: any) => ({
        id: brand.id ?? 0,
        name: brand.name ?? '',
        icon: brand.icon ?? '',
      }));
    }
    return [];
  } catch (error) {
    console.error('❌ Erreur dans getCarBrands:', error);
    return [];
  }
};
