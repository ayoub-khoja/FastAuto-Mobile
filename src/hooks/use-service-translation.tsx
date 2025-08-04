import { NORMAL_SERVICES, URGENT_SERVICES } from '@/constante/service-data';
import { translate, type TxKeyPath } from '@/lib';
import type { ServiceType } from '@/types/service';

export function useServiceTranslation() {
  const translateServiceName = (
    serviceName: string,
    type: ServiceType
  ): string => {
    if (!serviceName || typeof serviceName !== 'string') {
      return 'Service';
    }

    try {
      const servicesList =
        type === 'urgent' ? URGENT_SERVICES : NORMAL_SERVICES;
      const found = servicesList.find((item) => item.value === serviceName);

      if (found) {
        const translated = translate(found.key as TxKeyPath);

        if (typeof translated === 'string' && translated.trim() !== '') {
          return translated;
        }
      }

      return serviceName;
    } catch (error) {
      console.warn('Error in translateServiceName:', error);
      return serviceName;
    }
  };

  return { translateServiceName };
}
