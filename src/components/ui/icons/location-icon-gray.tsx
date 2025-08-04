// components/icons/LocationIcon.jsx

import React from 'react';
import Svg, { G, Path } from 'react-native-svg';

export default function LocationIcon({ size = 19, color = '#22262B', opacity = 0.5 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 19 19" fill="none">
      <G opacity={opacity}>
        <Path
          opacity="0.4"
          d="M15.965 6.8375C15.1775 3.3725 12.155 1.8125 9.50001 1.8125C9.50001 1.8125 9.50001 1.8125 9.49251 1.8125C6.84501 1.8125 3.81501 3.365 3.02751 6.83C2.15001 10.7 4.52001 13.9775 6.66501 16.04C7.46001 16.805 8.48001 17.1875 9.50001 17.1875C10.52 17.1875 11.54 16.805 12.3275 16.04C14.4725 13.9775 16.8425 10.7075 15.965 6.8375Z"
          fill={color}
        />
        <Path
          d="M9.50001 10.5951C10.8048 10.5951 11.8625 9.53739 11.8625 8.23262C11.8625 6.92785 10.8048 5.87012 9.50001 5.87012C8.19524 5.87012 7.13751 6.92785 7.13751 8.23262C7.13751 9.53739 8.19524 10.5951 9.50001 10.5951Z"
          fill={color}
        />
      </G>
    </Svg>
  );
}
