import React from 'react';
import Svg, { Rect, G, Defs, ClipPath } from 'react-native-svg';

export default function SwitchOffIcon(props: any) {
  return (
    <Svg width={30} height={18} viewBox="0 0 30 18" fill="none" {...props}>
      <Defs>
        <ClipPath id="clip0">
          <Rect width={29.7} height={18} fill="white" />
        </ClipPath>
      </Defs>
      <G clipPath="url(#clip0)">
        <Rect width={30} height={18} rx={9} fill="#0C1E5B" fillOpacity={0.15} />
        <Rect x={3} y={2} width={14} height={14} rx={7} fill="white" />
      </G>
    </Svg>
  );
}
