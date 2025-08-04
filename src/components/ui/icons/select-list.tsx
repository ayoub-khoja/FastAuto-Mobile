import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

export const SelectIcon = ({ color = '#FFCC00', ...props }: SvgProps) => (
  <Svg width="14" height="8" viewBox="0 0 14 8" fill="none" {...props}>
    <Path
      d="M7.00017 6.999C6.21501 6.999 5.47785 6.64306 4.9224 5.99517L1.13546 1.86488C0.963166 1.67691 0.953737 1.35997 1.11574 1.158C1.27689 0.957035 1.54861 0.946037 1.72176 1.135L5.51899 5.2773C6.32558 6.21613 7.68504 6.20514 8.47192 5.28929L12.2786 1.136C12.4517 0.948036 12.7234 0.958035 12.8846 1.159C13.0457 1.36097 13.0372 1.67791 12.8649 1.86588L9.06765 6.00817C8.52249 6.64406 7.78533 7 7.00017 7V6.999Z"
      fill={color}
      stroke={color}
      strokeWidth="0.4"
    />
  </Svg>
);
