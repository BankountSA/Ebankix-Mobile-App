import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

const LightBackIcon = () => (
  <View
  style={{
      width: 32,
      height: 32,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 16, // Making the container circular to match the Rect inside the SVG
      shadowColor: '#000', // Shadow color
      shadowOffset: { width: 0, height: 4 }, // Shadow offset
      shadowOpacity: 0.1, // Shadow opacity
      shadowRadius: 6, // Shadow blur
      elevation: 5, // Android shadow
    }}
  >
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <Rect width="32" height="32" rx="16" fill="#F5F5F5" />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.8452 16L19.3333 21.4882C19.6588 21.8136 19.6588 22.3412 19.3333 22.6667V22.6667C19.0079 22.9921 18.4803 22.9921 18.1548 22.6667L11.4882 16L18.1548 9.33334C18.4803 9.0079 19.0079 9.0079 19.3333 9.33334V9.33334C19.6588 9.65877 19.6588 10.1864 19.3333 10.5118L13.8452 16Z"
        fill="#1D1D1D"
      />
    </Svg>
  </View>
);

export default LightBackIcon;
