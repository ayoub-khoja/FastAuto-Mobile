// service-request-api.interface.ts

export interface SubService {
  id: number;
  name: string;
  mainServiceName: string;
  subServiceNames: string;
}

export interface ServiceRequestPayloadRequest {
  client: number;
  service: number;
  subservices: number[];
  serviceName?: string;

  preferredDate: string;
  status?: 'En cours' | 'Terminée' | 'Annulée';
  statusProfessional: 'Accepté' | 'En cours' | 'Refusé';
  location: number;
  municipality: number;
  serviceDetails: {
    name: string;
    isUrgent: boolean;
  };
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
  reportDetails: {
    description: string;
    voiceMessages: any[];
    images: any[];
  };
  serviceMode: 'À domicile' | 'Sur place';
  createdAt: string;
  requestType: 'Urgent' | 'Normale';
  car?: number;
}
