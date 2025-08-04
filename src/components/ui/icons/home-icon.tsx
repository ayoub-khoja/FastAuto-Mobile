import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Path } from 'react-native-svg';

import colors from '../colors';

export const HomeIcon = ({
  color = colors.neutral[500],
  ...props
}: SvgProps) => (
  <Svg width={21} height={20} viewBox="0 0 21 20" fill="none" {...props}>
    <Path
      d="M18.05 4.81994L12.29 0.789938C10.72 -0.310062 8.31 -0.250062 6.8 0.919938L1.79 4.82994C0.79 5.60994 0 7.20994 0 8.46994V15.3699C0 17.9199 2.07 19.9999 4.62 19.9999H15.4C17.95 19.9999 20.02 17.9299 20.02 15.3799V8.59994C20.02 7.24994 19.15 5.58994 18.05 4.81994ZM10.76 15.9999C10.76 16.4099 10.42 16.7499 10.01 16.7499C9.6 16.7499 9.26 16.4099 9.26 15.9999V12.9999C9.26 12.5899 9.6 12.2499 10.01 12.2499C10.42 12.2499 10.76 12.5899 10.76 12.9999V15.9999Z"
      fill={color}
      fillOpacity={0.4}
    />
  </Svg>
);
