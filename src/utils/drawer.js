import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Dimensions,
} from 'react-native';

import LightCloseIcon from '../styles/commonSVG/light/lightClose';
import DarkCloseIcon from '../styles/commonSVG/dark/darkClose';
import LightSunIcon from '../styles/commonSVG/light/lightSun';
import LightMoonIcon from '../styles/commonSVG/light/lightMoon';
import DarkSunIcon from '../styles/commonSVG/dark/darkSun';
import DarkMoonIcon from '../styles/commonSVG/dark/darkMoon';
import { lightTheme, darkTheme } from '../styles/themes';
import { useTheme } from '../context/ThemeProvider';

const { width } = Dimensions.get('window');

const SideMenu = ({ visible, onClose }) => {
  
  const [slideAnim] = useState(new Animated.Value(width));
  const [mode, setMode] = useState(true);

  const { theme, isLightTheme, toggleTheme } = useTheme();


  useEffect(() => {
    // Sync the mode with the isLightTheme from the theme context
    setMode(isLightTheme);
  }, [isLightTheme]);
  
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: visible ? 0 : width,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [visible]);

  const handleModeToggle = (newMode) => {
    setMode(newMode);
    toggleTheme(newMode ? lightTheme : darkTheme);
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      {visible && (
        <TouchableOpacity
          style={styles.overlay}
          onPress={onClose}
          activeOpacity={1}
        />
      )}

      <Animated.View style={[styles.drawer, { right: slideAnim, backgroundColor: theme.background }]}>
        <View style={styles.container}>
          <View style={styles.welcome}>
            <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Welcome to eBankix</Text>
            <Text style={[styles.sideMenuHint, { color: theme.text.subHeading }]}>Please log in to your account or sign up</Text>
          </View>
          <TouchableOpacity onPress={onClose}>
            {isLightTheme ? <LightCloseIcon /> : <DarkCloseIcon />}
          </TouchableOpacity>
        </View>

        <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

        <View style=
          {isLightTheme ? styles.toggleContainerLight : styles.toggleContainerDark}>
          <TouchableOpacity
            style={[styles.toggleButton, mode && styles.activeButtonLight]}
            onPress={() => handleModeToggle(true)}
            disabled={mode}  // Disable the button if mode is true (Light is active)
          >
            <View style={{ flexDirection: "row", justifyContent: 'space-between' }}>
              {isLightTheme ? <LightSunIcon /> : <DarkSunIcon />}

              <Text style={[isLightTheme ? styles.activeText : styles.inactiveText, { color: theme.text.heading }]}>Light</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, !mode && styles.activeButtonDark]}
            onPress={() => handleModeToggle(false)}
            disabled={!mode}  // Disable the button if mode is false (Dark is active)
          >
            <View style={{ flexDirection: "row", justifyContent: 'space-between' }}>
              {mode ? <LightMoonIcon /> : <DarkMoonIcon />}
              <Text style={[mode ? styles.activeText : styles.inactiveText, { color: theme.text.heading }]}>Dark</Text>
            </View>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  toggleContainerLight: {
    flexDirection: 'row',
    marginTop: 5,
    backgroundColor: '#ffdd55',
    borderRadius: 25,
    width: "75%",
    marginLeft: 10,
  },
  toggleContainerDark: {
    flexDirection: 'row',
    marginTop: 5,
    backgroundColor: '#1D1D1D',
    borderRadius: 25,
    width: "75%",
    marginLeft: 10,
  },

  toggleButton: {
    flex: 1,
    margin: 5,
    padding: 3,
    alignItems: 'center',
    borderRadius: 25,
  },
  activeButtonLight: {
    backgroundColor: '#ffffff',
    margin: 5,
  },
  activeButtonDark: {
    backgroundColor: '#141414',
    margin: 5,
  },
  hrLight: {
    width: '100%',
    height: 0.5,
    backgroundColor: '#CDCDCD',
    marginVertical: 10,
    alignItems: 'center',
  },
  hrDark: {
    width: '100%',
    height: 0.5,
    backgroundColor: '#444444',
    marginVertical: 10,
    alignItems: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
  },
  welcome: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    textAlign: 'center',
    paddingLeft: 5,
    paddingBottom: 0,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 330,
    padding: 20,
  },
  sideMenuSubtitle: {
    fontSize: 15,
    paddingBottom: 2,
    fontFamily: 'DMSans-Bold',
  },
  sideMenuHint: {
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
  },
  activeText: {
    fontWeight: 'bold',
    paddingLeft: 10,
    paddingTop: 2,
    fontSize: 13.5,
    fontFamily: 'DMSans-Bold',
  },
  inactiveText: {
    fontWeight: 'bold',
    paddingLeft: 10,
    paddingTop: 2,
    fontSize: 13.5,
    fontFamily: 'DMSans-Bold',
  },
});

export default SideMenu;
