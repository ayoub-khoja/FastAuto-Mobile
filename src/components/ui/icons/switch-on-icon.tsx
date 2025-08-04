import React from 'react';
import Svg, { Rect, G, Defs, ClipPath } from 'react-native-svg';

export default function SwitchOnIcon(props: any) {
  return (
    <Svg width={27} height={16} viewBox="0 0 27 16" fill="none" {...props}>
      <Defs>
        <ClipPath id="clip0">
          <Rect width={27} height={16} fill="white" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0)">
        <Rect width={27} height={16} rx={8} fill="#FFCC00" />
        <Rect x={12.75} y={2} width={12} height={12} rx={6} fill="white" />
      </G>
    </Svg>
  );
}
