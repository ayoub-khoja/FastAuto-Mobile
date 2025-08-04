// components/ui/icons/presentation-video-icon.tsx

import React from 'react';
import Svg, { Path } from 'react-native-svg';

const PresentationVideoIcon = ({ size = 16, color = '#FFCC00' }) => (
  <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <Path
      d="M14.6667 9.99967V5.99967C14.6667 2.66634 13.3333 1.33301 9.99999 1.33301H5.99999C2.66666 1.33301 1.33333 2.66634 1.33333 5.99967V9.99967C1.33333 13.333 2.66666 14.6663 5.99999 14.6663H9.99999C13.3333 14.6663 14.6667 13.333 14.6667 9.99967Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M1.67999 4.74023H14.32"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M5.67999 1.40723V4.64723"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10.32 1.40723V4.34723"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.5 9.63308V8.83308C6.5 7.80642 7.22667 7.38642 8.11333 7.89975L8.80667 8.29975L9.5 8.69975C10.3867 9.21308 10.3867 10.0531 9.5 10.5664L8.80667 10.9664L8.11333 11.3664C7.22667 11.8798 6.5 11.4598 6.5 10.4331V9.63308V9.63308Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default PresentationVideoIcon;
