import React, { useState, useEffect, useRef } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Animated, ImageBackground, ActivityIndicatorComponent, BackHandler } from 'react-native';
import Dashboard from './dashboard/dashboard';
import WalletOverview from './wallet/walletOverview';
import { useTheme } from '../context/ThemeProvider';
import TextStyle from '../styles/TextStyle/textStyle';
import Profile from './myAccount/myAccount';
import TransferView from './transfer/transferView';
import AccountView from './account/accountView';
import Logout from './logout/logoutView';
import { handleLogoutCall } from './logout/logoutController';
import { useRoute } from '@react-navigation/native'; 
import SwapHistory from './history/historyView';
import History from './history/historyView';


export default function MainPage({navigation}) {

  const route = useRoute(); 

  const [currentTab, setCurrentTab] = useState('0');
  const { theme, isLightTheme } = useTheme();
  const [isModalVisible, setModalVisible] = useState(false); 
  const [bottomSheetAnim] = useState(new Animated.Value(0));
  const toastRef = useRef(null);

  const scaleValue = new Animated.Value(1);
  const translateX = new Animated.Value(0);

  const handleLogout = () => {
    setModalVisible(false);
    handleLogoutCall(navigation);
  };


  useEffect(() => {
    const { tab } = route.params || {}; 
  
    if (tab) {
      setCurrentTab(tab);  
    }
  }, [route.params]);

  
  useEffect(() => {
    const backAction = () => {
      if (currentTab === "0") {
        setModalVisible(true); 
      } else {
        setCurrentTab("0"); 
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

    return () => backHandler.remove();
  }, [currentTab]);


  const animateTabChange = (tab) => {
    setCurrentTab(tab);
    Animated.spring(scaleValue, {
      toValue: 1.2,
      friction: 5,
      tension: 100,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scaleValue, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }).start();
    });

    Animated.spring(translateX, {
      toValue: tab === '0' ? 0 : tab === '1' ? -60 : tab === '2' ? -120 : tab === '3' ? -180 : -240,
      friction: 5,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const renderScreen = () => {
    switch (currentTab) {
      case '0':
        return <Dashboard />;
      case '1':
        return <WalletOverview />;
      case '2':
        return <AccountView />;
      case '3':
        return <TransferView />;
      case '4':
        return <History />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ImageBackground
      source={
        isLightTheme ? require('../../assets/bottom/light.png') : require('../../assets/bottom/dark.png')
      }
      style={styles.imageBackground}
    >
      {renderScreen()}
      <ImageBackground
        source={
          isLightTheme
            ? require('../../assets/bottom/light.png')
            : require('../../assets/bottom/dark.png')
        }
        style={styles.bottomNavBackground}
      >
        {['0', '1', '2', '3', '4'].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => animateTabChange(tab)}
            style={styles.tab}
          >
            {currentTab === tab ? (
              <View
                style={[
                  styles.selectedContainer,
                  { backgroundColor: theme.bottomTabBg },
                ]}
              >
                <View style={styles.row}>
                  <Animated.Image
                    source={
                      tab === '0'
                        ? require('../../assets/mainpage/dashboardSelected.png')
                        : tab === '1'
                          ? require('../../assets/mainpage/walletSelected.png')
                          : tab === '2'
                            ? require('../../assets/mainpage/accSelected.png')
                            : tab === '3'
                              ? require('../../assets/mainpage/transferSelected.png')
                              : require('../../assets/mainpage/SelectedHistory.png')
                    }
                    style={[styles.selectedIconStyle, { transform: [{ scale: scaleValue }] }]}
                  />
                  <Text style={[TextStyle(theme).selectedText, { fontSize: 10, fontFamily: 'DMSans-Bold' }]}>
                    {tab === '0'
                      ? 'Dashboard'
                      : tab === '1'
                        ? 'Wallet'
                        : tab === '2'
                          ? 'Account'
                          : tab === '3'
                            ? 'Transfers'
                            : 'History'}
                  </Text>
                </View>
              </View>
            ) : (
              <View style={styles.unselectedContainer}>
                <Animated.Image
                  source={
                    tab === '0'
                      ? require('../../assets/mainpage/Union.png')
                      : tab === '1'
                        ? require('../../assets/mainpage/wallet.png')
                        : tab === '2'
                          ? require('../../assets/mainpage/account.png')
                          : tab === '3'
                            ? require('../../assets/mainpage/transfer.png')
                            : require('../../assets/mainpage/unselectedHistory.png')
                  }
                  style={styles.iconStyle}
                />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ImageBackground>
      <Logout
        isVisible={isModalVisible}
        onClose={() => {
          setModalVisible(false);
          Animated.timing(bottomSheetAnim, {
            toValue: 0, // Reset position when the bottom sheet is closed
            duration: 300,
            useNativeDriver: true,
          }).start();
        }}
        onLogout={handleLogout}
        animation={bottomSheetAnim}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,  // Ensures the background takes up the full screen
  },
  bottomNavBackground: {
    flexDirection: 'row',
    height: 80, // Set the height for the bottom navigation background
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    position: 'absolute',  // Position it at the bottom of the screen
    bottom: 0,
    left: 0,
    right: 0,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  iconStyle: {
    width: 24, // Same size for both selected and unselected icons
    height: 24, // Same size for both selected and unselected icons
    marginBottom: 5,
    opacity: 0.6,
  },
  selectedContainer: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20, // Increased radius for smooth rounding
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row', // Display icon and text in a row
  },
  selectedIconStyle: {
    width: 24, // Same icon size as unselected
    height: 24,
    marginRight: 4,
  },
  unselectedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedText: {
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'DMSans-Bold',
  },
});
