import { useState } from 'react';

import { type LocationPayload } from '@/api/common/location';

export const useLocationState = () => {
  const [region, setRegion] = useState({
    latitude: 36.8065,
    longitude: 10.1815,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  });
  const [markerCoords, setMarkerCoords] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [address, setAddress] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [allLocations, setAllLocations] = useState<LocationPayload[]>([]);

  return {
    region,
    setRegion,
    markerCoords,
    setMarkerCoords,
    address,
    setAddress,
    searchResults,
    setSearchResults,
    showResults,
    setShowResults,
    allLocations,
    setAllLocations,
  };
};
