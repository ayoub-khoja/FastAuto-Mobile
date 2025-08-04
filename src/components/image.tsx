// utils/formatImage.ts

/**
 * Formate une URL d'image en ajoutant le BASE_URL si nécessaire
 * @param path - Le chemin relatif ou absolu de l'image
 * @returns Une URL complète utilisable dans <Image />
 */
export const formatImageUrl = (path: string | null | undefined): string => {
  if (!path || typeof path !== 'string') return ''; // ← sécurise plus
  if (path.startsWith('http')) return path;
  if (path.startsWith('https')) return path;

  return `https://fastauto.site${path}`;
};
