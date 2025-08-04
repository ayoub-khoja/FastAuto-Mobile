// useCarBrandLoader.ts
import { useEffect, useState } from 'react';

import { getCarBrands } from '@/api/common/get-car-brand';

type Props = {
  setSelectedBrandId: (id: number) => void;
  setTempBrandName: (name: string) => void;
  setTempBrandId: (id: number) => void;
  setSelectedModelId: (id: number) => void;
  setTempModelName: (name: string) => void;
};

export const useCarBrandLoader = ({
  setSelectedBrandId,
  setTempBrandName,
  setTempBrandId,
  setSelectedModelId,
  setTempModelName,
}: Props) => {
  const [carBrands, setCarBrands] = useState<any[]>([]);
  const [loadingBrands, setLoadingBrands] = useState(true);
  const [errorBrands, setErrorBrands] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoadingBrands(true);

    getCarBrands()
      .then((data) => {
        if (isMounted) setCarBrands(data || []);
      })
      .catch((err) => {
        if (isMounted) {
          console.error('Erreur récupération marques :', err);
          setCarBrands([]);
          setErrorBrands('Erreur de chargement des marques.');
        }
      })
      .finally(() => {
        if (isMounted) setLoadingBrands(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSetSelectedBrand = (name: string, id: number) => {
    setSelectedBrandId(id);
    setTempBrandName(name);
    setTempBrandId(id);
    setSelectedModelId(0);
    setTempModelName('');
  };

  return {
    carBrands,
    loadingBrands,
    errorBrands,
    handleSetSelectedBrand,
  };
};
