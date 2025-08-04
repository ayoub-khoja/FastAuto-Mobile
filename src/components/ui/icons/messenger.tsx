import React from 'react';
import Svg, {
  Circle,
  Defs,
  Path,
  RadialGradient,
  Stop,
} from 'react-native-svg';

const Messenger = ({ size = 40 }) => (
  <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <Defs>
      <RadialGradient id="grad" cx="50%" cy="50%" r="50%">
        <Stop offset="0%" stopColor="#FF5C87" />
        <Stop offset="50%" stopColor="#9C27B0" />
        <Stop offset="100%" stopColor="#007AFF" />
      </RadialGradient>
    </Defs>

    {/* Background bubble */}
    <Circle cx="32" cy="32" r="30" fill="url(#grad)" />

    {/* Messenger bolt symbol */}
    <Path
      d="M20.8 33.6l10-7.2a2 2 0 012.4.1l5 4.3a2 2 0 002.6.1l7.6-5.5a1 1 0 011.6.9v.1c0 8.4-7.4 15.2-16.4 15.2a18 18 0 01-4.1-.5l-7.6 5.7c-.4.3-.9 0-.9-.4v-5.2c-5.1-2.3-8.6-7-8.6-12.3 0-7.5 6.9-13.7 15.4-13.7 8.8 0 16 6.5 16 14.5 0 1.1-.1 2.1-.4 3.1"
      fill="#fff"
    />
  </Svg>
);

export default Messenger;
