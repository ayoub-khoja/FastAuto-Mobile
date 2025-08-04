// components/icons/CheckMarkIcon.tsx
import React from 'react';
import Svg, { Path, G, Defs, ClipPath, Rect } from 'react-native-svg';

const CheckMarkIcon = () => (
  <Svg width="13" height="10" viewBox="0 0 13 10" fill="none">
    <G clipPath="url(#clip0)">
      <Path
        d="M12.2117 1.18748C12.7751 1.7776 12.7674 2.72779 12.1962 3.30891L6.58829 9.01706C6.12168 9.49916 5.50503 9.74121 4.88741 9.74121C4.26979 9.74121 3.64636 9.49716 3.17298 9.00906L0.48565 6.31852C-0.0903447 5.7414 -0.104866 4.79221 0.453704 4.19709C1.01324 3.60197 1.93096 3.58796 2.50695 4.16408L4.8816 6.54256L10.1575 1.17247C10.7287 0.590356 11.6503 0.599357 12.2108 1.18848L12.2117 1.18748Z"
        fill="#FFCC00"
      />
    </G>
    <Defs>
      <ClipPath id="clip0">
        <Rect width="12.5855" height="9" fill="white" transform="translate(0.044 0.741)" />
      </ClipPath>
    </Defs>
  </Svg>
);

export default CheckMarkIcon;
