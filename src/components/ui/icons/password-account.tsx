import * as React from 'react';
import Svg, { Path, SvgProps } from 'react-native-svg';  // Import necessary elements from react-native-svg
import colors from '../colors';

interface PasswordAccountProps extends SvgProps {
  color?: string;  // Optional color prop
}

export const PasswordAccount = ({ color = colors.neutral[500], ...props }: PasswordAccountProps) => (
  <Svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
    <Path
      d="M7.86737 1.67242L4.12487 3.08242C3.26237 3.40492 2.55737 4.42492 2.55737 5.33992V10.9124C2.55737 11.7974 3.14237 12.9599 3.85487 13.4924L7.07987 15.8999C8.13737 16.6949 9.87737 16.6949 10.9349 15.8999L14.1599 13.4924C14.8724 12.9599 15.4574 11.7974 15.4574 10.9124V5.33992C15.4574 4.41742 14.7524 3.39742 13.8899 3.07492L10.1474 1.67242C9.50987 1.43992 8.48987 1.43992 7.86737 1.67242Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 9.375C9.82843 9.375 10.5 8.70343 10.5 7.875C10.5 7.04657 9.82843 6.375 9 6.375C8.17157 6.375 7.5 7.04657 7.5 7.875C7.5 8.70343 8.17157 9.375 9 9.375Z"
      stroke={color}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 9.375V11.625"
      stroke={color}
      strokeWidth="1.5"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
