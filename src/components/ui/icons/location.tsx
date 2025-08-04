import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

import colors from '../colors';

export const Location = ({
  color = colors.neutral[500],
  ...props
}: SvgProps) => (
  <Svg width={18} height={18} viewBox="0 0 18 18" fill="none" {...props}>
    <Path
      d="M1.71729 5.83547V13.133C1.71729 14.558 2.72979 15.143 3.95979 14.438L5.72229 13.433C6.10479 13.2155 6.74229 13.193 7.13979 13.3955L11.0773 15.368C11.4748 15.563 12.1123 15.548 12.4948 15.3305L15.7423 13.4705C16.1548 13.2305 16.4998 12.6455 16.4998 12.1655V4.86797C16.4998 3.44297 15.4873 2.85797 14.2573 3.56297L12.4948 4.56797C12.1123 4.78547 11.4748 4.80797 11.0773 4.60547L7.13979 2.64047C6.74229 2.44547 6.10479 2.46047 5.72229 2.67797L2.47479 4.53797C2.05479 4.77797 1.71729 5.36297 1.71729 5.83547Z"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.41992 3V12.75"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M11.7974 4.96484V14.9998"
      stroke={color}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
