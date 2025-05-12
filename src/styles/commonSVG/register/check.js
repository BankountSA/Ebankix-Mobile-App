import React from 'react';
import Svg, { Path, Rect, Mask, G } from 'react-native-svg';

const CheckIcon = () => (
  <Svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <Rect width="22" height="22" rx="6" fill="#1D1D1D" />
    <Mask id="mask0_337_1690" maskUnits="userSpaceOnUse" x="4" y="7" width="13" height="9">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.754 7.30099C17.0857 7.63923 17.0808 8.18273 16.7431 8.51493L9.59717 15.5439L5.25641 11.2742C4.91868 10.9419 4.91379 10.3984 5.24549 10.0602C5.57719 9.72196 6.11986 9.71707 6.45759 10.0493L9.59717 13.1375L15.5419 7.29005C15.8796 6.95785 16.4223 6.96275 16.754 7.30099Z"
        fill="white"
      />
    </Mask>
    <G mask="url(#mask0_337_1690)">
      <Rect x="5.00012" y="5.00001" width="11.9997" height="11.9997" fill="white" />
    </G>
  </Svg>
);

export default CheckIcon;
