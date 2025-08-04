import * as React from 'react';
import { SvgProps } from 'react-native-svg'; 
import Svg, { Path } from 'react-native-svg';

export const RightArrow = ({ color = '#000000', ...props }: SvgProps) => (
  <Svg width="8" height="16" viewBox="0 0 8 16" fill="none" {...props}>
    <Path
      d="M6.999 8.99983C6.999 9.78499 6.64306 10.5222 5.99517 11.0776L1.86488 14.8645C1.67691 15.0368 1.35997 15.0463 1.158 14.8843C0.957035 14.7231 0.946037 14.4514 1.135 14.2782L5.27729 10.481C6.21613 9.67442 6.20514 8.31496 5.28929 7.52808L1.136 3.72142C0.948036 3.54827 0.958035 3.27655 1.159 3.11541C1.36097 2.95426 1.67791 2.96283 1.86588 3.13512L6.00817 6.93235C6.64406 7.47751 7 8.21467 7 8.99983L6.999 8.99983Z"
      fill={color} // Set the fill to black
      stroke={color} // Set the stroke to black
      strokeWidth="0.4"
    />
  </Svg>
);
