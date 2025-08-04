// types/form-data.ts ou similaire

import type { City, Municipality } from './location';

export type FormData = {
  lastName: string;
  firstName: string;
  phoneNumber: string;
  company: string;
  // Nouveaux champs pour la localisation
  selectedCity?: City | null;
  selectedMunicipality?: Municipality | null;
  // career est géré dans ProfessionalAccount, pas dans FormData
};
