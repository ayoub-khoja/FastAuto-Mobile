import { client } from '../common';

interface FetchProfessionalsParams {
  career?: string | null;
  services?: string | null;
  professional_subservices?: string | null;
  city?: string | null;
  municipality?: string | null;
}

export const fetchProfessionals = async (
  params: FetchProfessionalsParams = {}
): Promise<
  {
    career: any;
    services: any[];
    city: string | null;
    municipality: string | null;
  }[]
> => {
  try {
    const url = '/api/users/professional/search/';
    // Envoi des params dans le corps POST
    const response = await client.post(url, {
      career: params.career ?? null,
      services: params.services ?? null,
      professional_subservices: params.professional_subservices ?? null,
      city: params.city ?? null,
      municipality: params.municipality ?? null,
    });
    const data = response.data;

    if (!data.success) {
      throw new Error('API returned unsuccessful response');
    }

    const results = data.results ?? [];

    return results.map((prof: any) => ({
      career: prof.career ?? null,
      services: (prof.services ?? []).map((service: any) => ({
        id: service.id,
        name: service.name,
        icon: service.icon,
        isUrgent: service.isUrgent,
        subServices: service.subServices ?? [],
      })),
      city: prof.companyAddress?.city ?? null,
      municipality: prof.municipality?.name ?? null,
    }));
  } catch (error: any) {
    console.error(
      '❌ Erreur lors du fetch des professionnels :',
      error?.message || error
    );
    return [];
  }
};
