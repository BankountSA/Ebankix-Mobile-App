import React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';

const DarkCloseIcon = () => (
  <Svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <Rect width="32" height="32" rx="16" fill="#141414" />
    <Path d="M10 10L22 22L10 10ZM10 22L22 10L10 22Z" fill="white" />
    <Path 
      d="M10 10L22 22M10 22L22 10" 
      stroke="white" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
  </Svg>
);

export default DarkCloseIcon;
