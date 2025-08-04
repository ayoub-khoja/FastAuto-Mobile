import React from 'react';
import Svg, { Path } from 'react-native-svg';

const BioIcon = ({ size = 16, color = '#FFCC00' }) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <Path
      d="M14.6667 6.66634V9.99967C14.6667 13.333 13.3333 14.6663 9.99999 14.6663H5.99999C2.66666 14.6663 1.33333 13.333 1.33333 9.99967V5.99967C1.33333 2.66634 2.66666 1.33301 5.99999 1.33301H9.33333"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M14.6667 6.66634H12C10 6.66634 9.33334 5.99967 9.33334 3.99967V1.33301L14.6667 6.66634Z"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M4.66667 8.66699H8.66667"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M4.66667 11.333H7.33334"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default BioIcon;
