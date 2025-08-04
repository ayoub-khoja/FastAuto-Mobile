import { Env } from '@env';

import type { LocationPayload } from '@/api/common/location';

function getName(name: any): string {
  if (typeof name === 'string') return name;
  if (typeof name === 'object' && name !== null) {
    return name.fr || name.en || name.ar || Object.values(name)[0] || '';
  }
  return '';
}

const _GOOGLE_MAPS_API_KEY = Env.GOOGLE_API_KEY;

const searchExistingLocations = (
  locations: LocationPayload[],
  searchTerm: string
) => {
  const results: any[] = [];

  locations.forEach((location) => {
    const cityName = getName(location.city);
    if (cityName.toLowerCase().includes(searchTerm)) {
      results.push({
        type: 'city',
        id: location.id,
        name: cityName,
        fullName: `${cityName}, ${location.country}`,
        latitude: 36.8065,
        longitude: 10.1815,
      });
    }

    location.municipalities?.forEach((municipality) => {
      const municipalityName = getName(municipality.name);
      if (municipalityName.toLowerCase().includes(searchTerm)) {
        results.push({
          type: 'municipality',
          id: municipality.id,
          name: municipalityName,
          fullName: `${municipalityName}, ${cityName}, ${location.country}`,
          latitude: municipality.latitude,
          longitude: municipality.longitude,
        });
      }
    });
  });

  return results;
};

const searchDetailedAddresses = async (searchTerm: string) => {
  const results: any[] = [];

  try {
    const encodedQuery = encodeURIComponent(searchTerm);
    const apiKey = _GOOGLE_MAPS_API_KEY;
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodedQuery}&key=${apiKey}&language=fr&bounds=34.0,-11.0,37.0,12.0&components=country:tn|country:fr|country:us|country:gb|country:de|country:it|country:es`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.status === 'OK' && data.results && data.results.length > 0) {
      const limitedResults = data.results.slice(0, 5);

      limitedResults.forEach((result: any) => {
        const addressComponents = result.address_components || [];
        const streetNumber =
          addressComponents.find((comp: any) =>
            comp.types.includes('street_number')
          )?.long_name || '';
        const route =
          addressComponents.find((comp: any) => comp.types.includes('route'))
            ?.long_name || '';
        const _locality =
          addressComponents.find((comp: any) => comp.types.includes('locality'))
            ?.long_name || '';
        const _country =
          addressComponents.find((comp: any) => comp.types.includes('country'))
            ?.long_name || '';

        const streetName =
          streetNumber && route
            ? `${streetNumber} ${route}`
            : route || searchTerm;
        const fullAddress = result.formatted_address;

        results.push({
          type: 'address',
          id: `google-${result.place_id}`,
          name: streetName,
          fullName: fullAddress,
          latitude: result.geometry.location.lat,
          longitude: result.geometry.location.lng,
        });
      });
    } else {
    }
  } catch (error) {}

  return results;
};

export const searchLocations = async (
  locations: LocationPayload[],
  query: string
) => {
  const searchTerm = query.toLowerCase().trim();
  const results: any[] = [];

  const searchPromises = [];

  const existingResults = searchExistingLocations(locations, searchTerm);
  results.push(...existingResults);

  if (searchTerm.length >= 2) {
    searchPromises.push(searchDetailedAddresses(searchTerm));
  }

  if (searchPromises.length > 0) {
    try {
      const addressResults = await Promise.all(searchPromises);
      addressResults.forEach((result) => results.push(...result));
    } catch (error) {}
  }

  return results.slice(0, 8);
};
