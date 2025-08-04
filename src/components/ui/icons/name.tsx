import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';
import colors from '../colors'; 

export const Name = ({ color = colors.neutral[500], ...props }: SvgProps) => (
  <Svg
    width={22}
    height={22}
    viewBox="0 0 22 22"
    fill="none"
    {...props}
  >
    <Path
      d="M11.1468 9.96421C11.0552 9.95504 10.9452 9.95504 10.8443 9.96421C8.66268 9.89087 6.93018 8.10337 6.93018 5.90337C6.93018 3.65754 8.74518 1.83337 11.0002 1.83337C13.246 1.83337 15.0702 3.65754 15.0702 5.90337C15.061 8.10337 13.3285 9.89087 11.1468 9.96421Z"
      stroke={color}
      strokeWidth={1.375}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.56365 13.3466C4.34532 14.8316 4.34532 17.2516 6.56365 18.7275C9.08449 20.4141 13.2187 20.4141 15.7395 18.7275C17.9578 17.2425 17.9578 14.8225 15.7395 13.3466C13.2278 11.6691 9.09365 11.6691 6.56365 13.3466Z"
      stroke={color}
      strokeWidth={1.375}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
