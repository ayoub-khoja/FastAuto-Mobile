import { client } from '../common';
export const getCarModelsForBrand = async (brandId: number) => {
  const API_URL = `/api/car/car/brands-with-models/`;
  try {
    const response = await client.get(API_URL);

    if (response.data && response.data.data) {
      const brand = response.data.data.find(
        (brand: any) => brand.id === brandId
      );

      if (brand && Array.isArray(brand.models)) {
        return brand.models.map((model: any) => ({
          id: model.id,
          name: model.name,
        }));
      }
    }
    return [];
  } catch (error: any) {
    console.error('Erreur API:', error);
    throw error;
  }
};
