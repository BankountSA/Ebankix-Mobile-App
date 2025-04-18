import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

const SendIcon = () => (
    <Svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <Rect width="40" height="40" rx="20" fill="#FFDD55" />
        <Path d="M17 26L23 20L17 14" stroke="#1D1D1D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </Svg>
);

export default SendIcon;
