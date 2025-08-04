import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { View } from 'react-native';

const DropdownIcon = ({ color = '#22262B', size = 14, direction = 'down' }) => {
  const rotation = direction === 'up' ? '180deg' : '0deg';

  return (
    <View style={{ transform: [{ rotate: rotation }] }}>
      <Svg width={size} height={size + 1} viewBox="0 0 14 15" fill="none">
        <Path
          d="M11.6199 5.7207L7.81655 9.52404C7.36738 9.9732 6.63238 9.9732 6.18322 9.52404L2.37988 5.7207"
          stroke={color}
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
};

export default DropdownIcon;
