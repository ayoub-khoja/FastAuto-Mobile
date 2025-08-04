import React from 'react';
import { SvgUri } from 'react-native-svg';

const BASE_URL = 'https://fastauto.site';

const formatImageUrl = (path?: string | null): string => {
  if (!path) return '';
  return path.startsWith('http') ? path : `${BASE_URL}${path}`;
};

// Simple Tailwind-to-pixel converter (you can expand it)
const sizeMap: Record<string, number> = {
  'w-4': 16,
  'w-5': 20,
  'w-6': 24,
  'w-8': 32,
  'w-10': 40,
  'w-12': 48,
  'w-16': 64,
  'w-20': 80,
  'h-4': 16,
  'h-5': 20,
  'h-6': 24,
  'h-8': 32,
  'h-10': 40,
  'h-12': 48,
  'h-16': 64,
  'h-20': 80,
};

interface SvgIconProps {
  uri?: string | null;
  className?: string; // Accept Tailwind-style string
  fill?: string;
}

const SvgIcon: React.FC<SvgIconProps> = ({ uri, className = '', fill = '#000' }) => {
  const imageUrl = formatImageUrl(uri);

  // Extract class-based sizes
  const widthClass = className.split(' ').find((c) => c.startsWith('w-'));
  const heightClass = className.split(' ').find((c) => c.startsWith('h-'));

  const width = sizeMap[widthClass || 'w-10'] || 40;
  const height = sizeMap[heightClass || 'h-10'] || 40;

  if (!imageUrl) return null;

  return <SvgUri uri={imageUrl} width={width} height={height} fill={fill} />;
};

export default SvgIcon;
