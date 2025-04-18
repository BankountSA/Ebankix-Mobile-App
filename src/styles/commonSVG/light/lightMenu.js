import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

const LightMenuIcon = () => (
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
        d="M21.75 20.5C21.9412 20.5002 22.125 20.5734 22.264 20.7046C22.403 20.8359 22.4867 21.0152 22.4979 21.206C22.5091 21.3969 22.447 21.5848 22.3243 21.7314C22.2016 21.878 22.0276 21.9722 21.8378 21.9948L21.75 22H9.75C9.55884 21.9998 9.37498 21.9266 9.23597 21.7954C9.09697 21.6641 9.01332 21.4848 9.00212 21.294C8.99092 21.1031 9.05301 20.9152 9.1757 20.7686C9.29839 20.622 9.47243 20.5278 9.66225 20.5052L9.75 20.5H21.75ZM21.75 15.25C21.9489 15.25 22.1397 15.329 22.2803 15.4697C22.421 15.6103 22.5 15.8011 22.5 16C22.5 16.1989 22.421 16.3897 22.2803 16.5303C22.1397 16.671 21.9489 16.75 21.75 16.75H9.75C9.55109 16.75 9.36032 16.671 9.21967 16.5303C9.07902 16.3897 9 16.1989 9 16C9 15.8011 9.07902 15.6103 9.21967 15.4697C9.36032 15.329 9.55109 15.25 9.75 15.25H21.75ZM21.75 10C21.9489 10 22.1397 10.079 22.2803 10.2197C22.421 10.3603 22.5 10.5511 22.5 10.75C22.5 10.9489 22.421 11.1397 22.2803 11.2803C22.1397 11.421 21.9489 11.5 21.75 11.5H9.75C9.55109 11.5 9.36032 11.421 9.21967 11.2803C9.07902 11.1397 9 10.9489 9 10.75C9 10.5511 9.07902 10.3603 9.21967 10.2197C9.36032 10.079 9.55109 10 9.75 10H21.75Z"
        fill="#1D1D1D"
      />
    </Svg>
  </View>
);

export default LightMenuIcon;
