export interface User {
  id: number; // Identifiant unique de l'utilisateur
  name: string; // Nom de l'utilisateur
  email: string; // Adresse e-mail de l'utilisateur
  phone?: string; // Numéro de téléphone (facultatif)
  role: 'professional' | 'admin' | 'client'; // Rôle de l'utilisateur
  isActive: boolean; // Statut actif/inactif
  createdAt: string; // Date de création
  updatedAt: string; // Date de mise à jour
}