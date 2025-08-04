// src/types/shared.ts

export interface SubserviceSelection {
  service_id: number; // Identifiant du service
  sub_service: number; // Identifiant du sous-service
  atelier: boolean; // If selected for "atelier"
  domicile: boolean; // If selected for "domicile"
}
