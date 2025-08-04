import React from 'react';
import Svg, { Rect, Defs, Pattern, Use, Image } from 'react-native-svg';
import { SvgProps } from 'react-native-svg';

export const Voice = (props: SvgProps) => (
  <Svg width="131" height="131" viewBox="0 0 131 131" fill="none" {...props}>
    <Rect width="131" height="131" fill="url(#pattern0)" />
    <Defs>
      <Pattern
        id="pattern0"
        patternContentUnits="objectBoundingBox"
        width={1}
        height={1}
      >
        <Use href="#image0" transform="scale(0.00666667)" />
      </Pattern>
      <Image
        id="image0"
        width={150}
        height={150}
        href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJYAAACWCAYAAAA8AXHiAAAAAXNSR0IArs4c6QAAB31JREFUeF7..."
        preserveAspectRatio="none"
      />
    </Defs>
  </Svg>
);
