import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

const DarkBackIcon = () => (
  <View
    style={{
      width: 32,
      height: 32,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 16, // Making the container circular to match the Rect inside the SVG
      shadowColor: '#FFDD55', // Shadow color
      shadowOffset: { width: 0, height: 4 }, // Shadow offset
      shadowOpacity: 0.1, // Shadow opacity
      shadowRadius: 6, // Shadow blur
      elevation: 5, // Android shadow
    }}
  >
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <Rect width="32" height="32" rx="16" fill="#1D1D1D" />
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.8452 16.0001L19.3333 21.4882C19.6588 21.8137 19.6588 22.3413 19.3333 22.6667V22.6667C19.0079 22.9922 18.4803 22.9922 18.1548 22.6667L11.4882 16.0001L18.1548 9.3334C18.4803 9.00796 19.0079 9.00796 19.3333 9.3334V9.3334C19.6588 9.65883 19.6588 10.1865 19.3333 10.5119L13.8452 16.0001Z"
        fill="white"
      />
    </Svg>
  </View>
);

export default DarkBackIcon;
