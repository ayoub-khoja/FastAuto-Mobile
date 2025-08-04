import React from 'react';
import { View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';

export const Repport = ({ color = '#000', size = 24, ...props }) => (
  <View
    style={{
      backgroundColor: '#FACC15', // Jaune
      borderRadius: 9999, // Cercle
      padding: 8, // Ajuste l’espace autour de l’icône
      alignItems: 'center',
      justifyContent: 'center',
      width: size + 16,
      height: size + 16,
    }}
  >
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <Path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <Line x1="4" y1="22" x2="4" y2="15" />
    </Svg>
  </View>
);
