import { create } from 'zustand';

import { createSelectors } from '../utils';
import type { TokenType } from './utils';
import { getToken, removeToken, setToken } from './utils';

// Définition de l'état de l'authentification
interface AuthState {
  token: TokenType | null;
  status: 'idle' | 'signOut' | 'signIn';
  signIn: (data: TokenType) => void;
  signOut: () => void;
  hydrate: () => void;
  user: any | null; // Ajouté pour exposer l'utilisateur (et son rôle)
}

// Créer le store Zustand pour gérer l'état global de l'authentification
const _useAuth = create<AuthState>((set, get) => ({
  status: 'idle',
  token: null,
  signIn: (token) => {
    setToken(token);
    set({ status: 'signIn', token });
    // Met à jour user à partir du token
    set({ user: extractUser(token) });
  },
  signOut: () => {
    removeToken();
    set({ status: 'signOut', token: null, user: null });
  },
  hydrate: () => {
    try {
      const userToken = getToken();
      if (userToken !== null) {
        get().signIn(userToken);
      } else {
        get().signOut();
      }
    } catch (e) {
      console.error(
        "Erreur lors de l'hydratation de l'état de l'authentification",
        e
      );
      get().signOut();
    }
  },
  user: null, // Initialisé à null
}));

// Fonction utilitaire pour extraire l'utilisateur du token
function extractUser(token: TokenType | null) {
  // Adapte cette fonction selon la structure réelle de ton token
  // Par exemple, si token = { user: { ... }, ... }
  if (token && typeof token === 'object' && 'user' in token) {
    return (token as any).user;
  }
  // Si le token contient directement le rôle
  if (token && typeof token === 'object' && 'role' in token) {
    return token;
  }
  return null;
}

// Exportation de hooks et fonctions pour accéder à l'état d'authentification
export const useAuth = createSelectors(_useAuth);

export const signOut = () => _useAuth.getState().signOut();
export const signIn = (token: TokenType) => _useAuth.getState().signIn(token);
export const hydrateAuth = () => _useAuth.getState().hydrate();
