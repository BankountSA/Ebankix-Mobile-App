import React, { useEffect, useState } from 'react';
import { Image, StyleSheet } from 'react-native';
import { SvgXml } from 'react-native-svg';
import ProfileImageIcon from './commonSVG/profileImage';


const RemoteProfileImage = ({ imageUrl, style, size = 50 }) => {
  const [svgXmlData, setSvgXmlData] = useState(null);
  const [isSvg, setIsSvg] = useState(false);

  useEffect(() => {
    if (!imageUrl) return;

    const isSvgImage = imageUrl.toLowerCase().endsWith('.svg');
    setIsSvg(isSvgImage);

    if (isSvgImage) {
      fetch(imageUrl)
        .then(response => response.text())
        .then(data => setSvgXmlData(data))
        .catch(() => setSvgXmlData(null)); // just ignore error
    }
  }, [imageUrl]);

  if (!imageUrl) {
    return <ProfileImageIcon style={[styles.fallbackIcon, style]} />;
  }

  if (isSvg && svgXmlData) {
    return <SvgXml xml={svgXmlData} width={size} height={size} style={style} />;
  }

  return (
    <Image
      source={{ uri: imageUrl }}
      style={[{ width: size, height: size, borderRadius: size / 2 }, style]}
      resizeMode="cover"
    />
  );
};

const styles = StyleSheet.create({
  fallbackIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#FFDD55',
    borderRadius: 50,
  },
});

export default RemoteProfileImage;
