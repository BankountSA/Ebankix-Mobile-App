

import React from 'react';
import Svg, { Path, Rect, G, Defs, LinearGradient, Stop, Filter, FeFlood, FeGaussianBlur, FeComposite, FeBlend } from 'react-native-svg';

const SubBGLight = () => (
    <Svg width="150" height="145" viewBox="0 0 188 145" fill="none" xmlns="http://www.w3.org/2000/svg">
        <G filter="url(#filter0_b_9_526)">
            <Path d="M0 20.0543C0 8.98744 8.9874 0.0243762 20.0542 0.0543925L108.534 0.294374C115.853 0.314225 122.577 4.3304 126.064 10.7653L129.826 17.7066C133.322 24.1586 140.071 28.1776 147.41 28.1776H168C179.046 28.1776 188 37.1319 188 48.1776V125C188 136.046 179.046 145 168 145H20C8.9543 145 0 136.046 0 125V20.0543Z" fill="#F5F5F5" />
        </G>
        <Defs>
            <Filter id="filter0_b_9_526" x="-12" y="-11.9453" width="212" height="168.945" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <FeFlood flood-opacity="0" result="BackgroundImageFix" />
                <FeGaussianBlur in="BackgroundImageFix" stdDeviation="6" />
                <FeComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_9_526" />
                <FeBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_9_526" result="shape" />
            </Filter>
        </Defs>
    </Svg>
);

export default SubBGLight;
