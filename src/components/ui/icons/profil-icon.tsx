import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';
import colors from '../colors'; // Ensure colors is properly defined in your project

// Profil component that takes a dynamic color prop and other SVG props
export const Profil = ({ color = colors.neutral[500], ...props }: SvgProps) => (
  <Svg
    width={22}
    height={22}
    viewBox="0 0 22 22"
    fill="none"
    {...props} // Spread any other props you want to pass to the Svg component
  >
    {/* First Path - Profile Circle */}
    <Path
      d="M11.1468 9.96384C11.0552 9.95467 10.9452 9.95467 10.8443 9.96384C8.66268 9.89051 6.93018 8.10301 6.93018 5.90301C6.93018 3.65717 8.74518 1.83301 11.0002 1.83301C13.246 1.83301 15.0702 3.65717 15.0702 5.90301C15.061 8.10301 13.3285 9.89051 11.1468 9.96384Z"
      stroke={color}  // Stroke color based on prop
      strokeWidth={1.375}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Second Path - Profile Outline */}
    <Path
      d="M6.56365 13.347C4.34532 14.832 4.34532 17.252 6.56365 18.7278C9.08449 20.4145 13.2187 20.4145 15.7395 18.7278C17.9578 17.2428 17.9578 14.8228 15.7395 13.347C13.2278 11.6695 9.09365 11.6695 6.56365 13.347Z"
      stroke={color}  // Stroke color based on prop
      strokeWidth={1.375}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
