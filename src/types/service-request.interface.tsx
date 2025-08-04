import { type Municipality } from '@/api/common/location';

import { type CarBrand } from './services-request-professionals-wait';

export interface ServiceRequestPayload {
  client: string;
  service: number;
  subservices?: number[];
  preferredDate: string;
  carBrand?: CarBrand;
  status?: 'En cours' | 'Terminée' | 'Annulée';
  statusProfessional: 'Accepté' | 'En cours' | 'Refusé';
  location: {
    city: string;
    id: number;
    country: string;
    municipalities: Municipality[]; // ✅ Ajout ici
  };
  municipality: Municipality; // ✅ Requis par l’API

  serviceDetails: {
    name: string;
    isUrgent: boolean;
  };
  serviceName?: string;

  clientDetails: {
    user: {
      email: string;
      username: string;
      phoneNumber: string;
      firstName: string;
      lastName: string;
      userType: string;
      isDeleted: boolean;
      isSuspended: boolean;
      suspensionStartDate: string;
      suspensionEndDate: string;
    };
    username: string;
    city: {
      city: string;
      country: string;
      latitude: number;
      longitude: number;
    };
  };

  professionalDetails: {
    user: {
      email: string;
      username: string;
      phoneNumber: string;
      firstName: string;
      lastName: string;
      userType: string;
      isDeleted: boolean;
      isSuspended: boolean;
      suspensionStartDate: string;
      suspensionEndDate: string;
    };
    companyName: string;
    companyAddress: {
      city: string;
      country: string;
      latitude: number;
      longitude: number;
    };
    subservice: {
      service: number;
      name: string;
    };
    bio: string;
    statusAvailable: boolean;
    career: string;
    type: string;
    professionalSubscription: {
      subscription: {
        name: string;
        status: string;
        monthlyPrice: string;
        mostPopular: boolean;
        freePlan: boolean;
        discount: boolean;
        discountPercentage: string;
        startDate: string;
        endDate: string;
        discountMessage: string;
        eventDiscount: number;
      };
      monthlyTokens: number;
      bonusTokens: number;
      services: number[];
    };
    isAvailableForNormalRequests: boolean;
    isAvailableForUrgentRequests: boolean;
    messengerUrl: string;
    whatsappUrl: string;
  };

  report: {
    description?: string;
    voiceMessages: any[];
    images: any[];
  };

  serviceMode: 'À domicile' | 'Sur place';
  createdAt: string;
  requestType: 'Urgent' | 'Normale';
  car?: number;
}
