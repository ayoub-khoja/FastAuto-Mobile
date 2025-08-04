// utils/formatVideo.ts

const BASE_URL = 'https://fastauto.site';

/**
 * Formate une URL de vidéo en ajoutant le BASE_URL si nécessaire
 * @param path - Le chemin relatif ou absolu de la vidéo
 * @returns Une URL complète utilisable pour <Video />
 */
export const formatVideoUrl = (path: string | null | undefined): string => {
  if (!path || typeof path !== 'string') return ''; // Sécurisation des entrées
  if (path.startsWith('http')) return path; // Si l'URL est déjà complète, retourne la telle quelle
  return `${BASE_URL}${path}`; // Sinon, préfixe avec le BASE_URL
};
