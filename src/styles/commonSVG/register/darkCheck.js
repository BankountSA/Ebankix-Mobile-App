import React from 'react';
import Svg, { Path, Rect, Mask, G } from 'react-native-svg';

const DarkCheckIcon = () => (
  <Svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <Rect width="22" height="22" rx="6" fill="#444444" />
    <Mask id="mask0_339_3090" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="4" y="7" width="13" height="9">
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.754 7.30086C17.0857 7.63911 17.0808 8.18261 16.7431 8.51481L9.59717 15.5437L5.25641 11.274C4.91868 10.9418 4.91379 10.3983 5.24549 10.0601C5.57719 9.72184 6.11986 9.71695 6.45759 10.0491L9.59717 13.1373L15.5419 7.28993C15.8796 6.95773 16.4223 6.96262 16.754 7.30086Z"
        fill="white"
      />
    </Mask>
    <G mask="url(#mask0_339_3090)">
      <Rect x="5.00012" y="5" width="11.9997" height="11.9997" fill="white" />
    </G>
  </Svg>
);

export default DarkCheckIcon;
