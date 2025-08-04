import React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

export const ProfilSettings = ({ color = '#F3F5F7', ...props }: SvgProps) => (
  <Svg width={21} height={20} viewBox="0 0 21 20" fill="none" {...props}>
    <Path
      d="M10.0199 10.0001C12.3211 10.0001 14.1866 8.1346 14.1866 5.83341C14.1866 3.53223 12.3211 1.66675 10.0199 1.66675C7.71875 1.66675 5.85327 3.53223 5.85327 5.83341C5.85327 8.1346 7.71875 10.0001 10.0199 10.0001Z"
      fill={color}
      fillOpacity={0.4}
    />
    <Path
      d="M10.0198 12.0833C5.84482 12.0833 2.44482 14.8833 2.44482 18.3333C2.44482 18.5666 2.62816 18.7499 2.86149 18.7499H17.1782C17.4115 18.7499 17.5948 18.5666 17.5948 18.3333C17.5948 14.8833 14.1948 12.0833 10.0198 12.0833Z"
      fill={color}
      fillOpacity={0.4}
    />
  </Svg>
);
