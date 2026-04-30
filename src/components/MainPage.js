import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Image, ImageBackground, BackHandler, Keyboard } from 'react-native';
import Dashboard from './dashboard/dashboard';
import WalletOverview from './wallet/walletOverview';
import { useTheme } from '../context/ThemeProvider';
import TextStyle from '../styles/TextStyle/textStyle';
import TransferView from './transfer/transferView';
import AccountView from './account/accountView';
import Logout from './logout/logoutView';
import { handleLogoutCall } from './logout/logoutController';
import { useRoute } from '@react-navigation/native';
import History from './history/historyView';
import { SafeAreaView } from 'react-native-safe-area-context';
import withDrawer from '../utils/withDrawer';

const TABS = [
  {
    id: '0',
    label: 'Dashboard',
    icon: require('../../assets/mainpage/Union.png'),
    selected: require('../../assets/mainpage/dashboardSelected.png'),
  },
  {
    id: '1',
    label: 'Wallet',
    icon: require('../../assets/mainpage/wallet.png'),
    selected: require('../../assets/mainpage/walletSelected.png'),
  },
  {
    id: '2',
    label: 'Account',
    icon: require('../../assets/mainpage/account.png'),
    selected: require('../../assets/mainpage/accSelected.png'),
  },
  {
    id: '3',
    label: 'Transfers',
    icon: require('../../assets/mainpage/transfer.png'),
    selected: require('../../assets/mainpage/transferSelected.png'),
  },
  {
    id: '4',
    label: 'History',
    icon: require('../../assets/mainpage/unselectedHistory.png'),
    selected: require('../../assets/mainpage/SelectedHistory.png'),
  },
];

function MainPage({ navigation, openDrawer = () => {} }) {
  const route = useRoute();
  const [currentTab, setCurrentTab] = useState('0');
  const { theme, isLightTheme } = useTheme();
  const [isModalVisible, setModalVisible] = useState(false);
  const [bottomSheetAnim] = useState(new Animated.Value(0));
  const toastRef = useRef(null);
  // const [keyboardVisible, setKeyboardVisible] = useState(false);

  const animations = useRef(TABS.map(() => new Animated.Value(1))).current;

  const handleLogout = () => {
    setModalVisible(false);
    handleLogoutCall(navigation);
  };

  useEffect(() => {
    const { tab } = route.params || {};
    if (tab) setCurrentTab(tab);
  }, [route.params]);

  useEffect(() => {
    const backAction = () => {
      if (currentTab === '0') {
        setModalVisible(true);
      } else {
        setCurrentTab('0');
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [currentTab]);

  const animateTabChange = (tabId) => {
    setCurrentTab(tabId);

    const index = TABS.findIndex((t) => t.id === tabId);
    if (index !== -1) {
      Animated.spring(animations[index], {
        toValue: 1.06,
        friction: 4,
        tension: 80,
        useNativeDriver: true,
      }).start(() => {
        Animated.spring(animations[index], {
          toValue: 1,
          useNativeDriver: true,
        }).start();
      });
    }
  };

  // useEffect(() => {
  //   const keyboardDidShowListener = Keyboard.addListener("keyboardDidShow", () => {
  //     setKeyboardVisible(true);
  //   });
  //   const keyboardDidHideListener = Keyboard.addListener("keyboardDidHide", () => {
  //     setKeyboardVisible(false);
  //   });

  //   return () => {
  //     keyboardDidShowListener.remove();
  //     keyboardDidHideListener.remove();
  //   };
  // }, []);

  const renderScreen = () => {
    switch (currentTab) {
      case '0':
        return <Dashboard openDrawer={openDrawer} />;
      case '1':
        return <WalletOverview />;
      case '2':
        return <AccountView openDrawer={openDrawer} />;
      case '3':
        return <TransferView openDrawer={openDrawer} />;
      case '4':
        return <History openDrawer={openDrawer} />;
      default:
        return <Dashboard openDrawer={openDrawer} />;
    }
  };

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>

    <ImageBackground
      source={
        isLightTheme
          ? require('../../assets/bottom/light.png')
          : require('../../assets/bottom/dark.png')
      }
      style={styles.imageBackground}
    >

      <View style={{ flex: 1 }}>
      {renderScreen()}
      </View>

      <View style={ styles.floatingTabBarWrapper}>
        <View
          style={[
            styles.floatingTabBar,
            {
              backgroundColor: isLightTheme ? '#ffffffee' : '#1e1e1ecc',
              borderColor: isLightTheme ? '#ddd' : '#333',
            },
          ]}
        >
          {TABS.map((tab, index) => {
            const isActive = currentTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                activeOpacity={0.8}
                onPress={() => animateTabChange(tab.id)}
                style={styles.tabContainer}
              >
                <Animated.View
                  style={[
                    styles.animatedTab,
                    isActive && {
                      backgroundColor: isLightTheme ? '#fff' : '#333',
                      elevation: 5,
                      

                    },
                    {
                      transform: [{ scale: animations[index] }],
                    },
                  ]}
                >
                  <Image
                    source={isActive ? tab.selected : tab.icon}
                    style={{
                      width: 25,
                      height: 25,
                      marginRight: isActive ? 6 : 0,
                      tintColor: isActive ? undefined : isLightTheme ? '#444' : '#aaa',
                    }}
                  />
                  {isActive && (
                    <Text
                      style={[
                        TextStyle(theme).selectedText,
                        {
                          fontSize: 6.5,
                          fontFamily: 'DMSans-Bold',
                          color: isLightTheme ? '#000' : '#f2f2f2',
                        },
                      ]}
                    >
                      {tab.label}
                    </Text>
                  )}
                </Animated.View>
              </TouchableOpacity>
             );
          })}
        </View>
      </View>
     
      

      {/* Logout Modal */}
      <Logout
        isVisible={isModalVisible}
        onClose={() => {
          setModalVisible(false);
          Animated.timing(bottomSheetAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }).start();
        }}
        onLogout={handleLogout}
        animation={bottomSheetAnim}
      />
    </ImageBackground>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  imageBackground: {
    flex: 1,
  },
  // floatingTabBarWrapper: {
  //   position: 'absolute',
  //   bottom: 20,          // 👈 keeps it floating above keyboard bar area
  //   left: 10,
  //   right: 10,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   pointerEvents: 'box-none',
  // },
  
  floatingTabBarWrapper: {
    position: 'absolute',
    bottom: 0,     // 👈 pin to screen bottom
    left: 0,
    right: 0,
    paddingBottom: 0, // safe area spacing
    justifyContent: 'center',
    alignItems: 'center',
  },

  floatingTabBar: {
    flexDirection: 'row',
    paddingVertical: 20,
    paddingHorizontal: 12,
    borderRadius: 5,
    justifyContent: 'space-around',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 10,
    borderWidth: 0.5,
  },
  tabContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    minWidth: 60,  
  },
  
  animatedTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 20,

  },

});

export default withDrawer(MainPage);
