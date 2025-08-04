import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

export const Card = ({ ...props }: SvgProps) => (
  <Svg width="19" height="19" viewBox="0 0 19 19" fill="none" {...props}>
    <Path
      d="M9.5 15.4375C12.7792 15.4375 15.4375 12.7792 15.4375 9.5C15.4375 6.22081 12.7792 3.5625 9.5 3.5625C6.22081 3.5625 3.5625 6.22081 3.5625 9.5C3.5625 12.7792 6.22081 15.4375 9.5 15.4375Z"
      stroke="#FFCC00"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9.5 11.875C10.8117 11.875 11.875 10.8117 11.875 9.5C11.875 8.18832 10.8117 7.125 9.5 7.125C8.18832 7.125 7.125 8.18832 7.125 9.5C7.125 10.8117 8.18832 11.875 9.5 11.875Z"
      stroke="#FFCC00"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9.5 3.16683V1.5835"
      stroke="#FFCC00"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M3.16683 9.5H1.5835"
      stroke="#FFCC00"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9.5 15.8335V17.4168"
      stroke="#FFCC00"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M15.8335 9.5H17.4168"
      stroke="#FFCC00"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
