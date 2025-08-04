
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';
import colors from '../colors'; // adapte le chemin si besoin

export const CompanyName = ({ color = colors.neutral[500], ...props }: SvgProps) => (
  <Svg
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <Path
      d="M8.3335 17.9171V12.7158"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10 9.20801H10.0083"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10 6.04199H10.0083"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M11.6665 12.7158V17.9171"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M12.5 13.1667C11.7788 12.6528 10.9015 12.375 10 12.375C9.09846 12.375 8.22123 12.6528 7.5 13.1667"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M13.3335 9.20801H13.3418"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M13.3335 6.04199H13.3418"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.6665 9.20801H6.67484"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.6665 6.04199H6.67484"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M15.0002 2.08301H5.00016C4.07969 2.08301 3.3335 2.79189 3.3335 3.66634V16.333C3.3335 17.2075 4.07969 17.9163 5.00016 17.9163H15.0002C15.9206 17.9163 16.6668 17.2075 16.6668 16.333V3.66634C16.6668 2.79189 15.9206 2.08301 15.0002 2.08301Z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

