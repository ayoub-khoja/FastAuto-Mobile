import React from 'react';
import Svg, { Path } from 'react-native-svg';

const MessengerIcon = ({ size = 19, color = '#FFCC00' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2C6.48 2 2 6.011 2 10.889c0 2.711 1.493 5.11 3.801 6.675v3.127c0 .352.414.539.685.317l2.735-2.262a11.72 11.72 0 0 0 2.779.324c5.52 0 10-4.01 10-8.889S17.52 2 12 2Z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M7.846 11.507 10.82 9.173a1 1 0 0 1 1.273.019l1.795 1.537a1 1 0 0 0 1.236.04l1.973-1.436"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export default MessengerIcon;
