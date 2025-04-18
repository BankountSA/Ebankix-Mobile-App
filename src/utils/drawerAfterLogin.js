import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Image,
  Dimensions,
  Modal,
  Button,
  InteractionManager
} from 'react-native';

import LightCloseIcon from '../styles/commonSVG/light/lightClose';
import DarkCloseIcon from '../styles/commonSVG/dark/darkClose';
import LightSunIcon from '../styles/commonSVG/light/lightSun';
import LightMoonIcon from '../styles/commonSVG/light/lightMoon';
import DarkSunIcon from '../styles/commonSVG/dark/darkSun';
import DarkMoonIcon from '../styles/commonSVG/dark/darkMoon';
import { lightTheme, darkTheme } from '../styles/themes';
import { useTheme } from '../context/ThemeProvider';
import TextStyle from '../styles/TextStyle/textStyle';
import DashboardInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/dashboardInactiveIcon';
import DashboardLightIcon from '../styles/commonSVG/drawer/drawerLight/dashboardLightIcon';
import DashboardDarkIcon from '../styles/commonSVG/drawer/drawerDark/dashboardDarkIcon';
import AccountLightIcon from '../styles/commonSVG/drawer/drawerLight/accountLightIcon';
import AccountDarkIcon from '../styles/commonSVG/drawer/drawerDark/accountDarkIcon';
import AccountInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/accountInactiveIcon';
import SecurityLightIcon from '../styles/commonSVG/drawer/drawerLight/securityLightIcon';
import SecurityDarkIcon from '../styles/commonSVG/drawer/drawerDark/securityDarkIcon';
import SecurityInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/securityInactiveIcon';
import KycLightIcon from '../styles/commonSVG/drawer/drawerLight/kycLightIcon';
import KycDarkIcon from '../styles/commonSVG/drawer/drawerDark/kycDarkIcon';
import KycInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/kycInactiveIcon';
import SupportLightIcon from '../styles/commonSVG/drawer/drawerLight/supportLightIcon';
import SupportDarkIcon from '../styles/commonSVG/drawer/drawerDark/supportDarkIcon';
import SupportInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/supportInactiveIcon';
import DepositLight from '../styles/commonSVG/mainpage/light/deposit';
import DepositLightIcon from '../styles/commonSVG/drawer/drawerLight/depositLightIcon';
import DepositDarkIcon from '../styles/commonSVG/drawer/drawerDark/depositDarkIcon';
import DepositInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/depositInactiveIcon';
import WithdrawLightIcon from '../styles/commonSVG/drawer/drawerLight/withdrawLightIcon';
import WithdrawDarkIcon from '../styles/commonSVG/drawer/drawerDark/withdrawDarkIcon';
import WithdrawInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/withdrawInactiveIcon';
import DepositHistoryLightIcon from '../styles/commonSVG/drawer/drawerLight/depositHistoryLightIcon';
import DepositHistoryDarkIcon from '../styles/commonSVG/drawer/drawerDark/depositHistoryDarkIcon';
import DepositHistoryInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/depositHistoryInactiveIcon';
import WithdrawHistoryLightIcon from '../styles/commonSVG/drawer/drawerLight/withdrawHistoryLightIcon';
import WithdrawHistoryDarkIcon from '../styles/commonSVG/drawer/drawerDark/withdrawHistoryDarkIcon';
import WithdrawHistoryInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/withdrawHistoryInactiveIcon';
import ReportLightIcon from '../styles/commonSVG/drawer/drawerLight/reportsLightIcon';
import ReportDarkIcon from '../styles/commonSVG/drawer/drawerDark/reportsDarkIcon';
import ReportsInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/reportsInactiveIcon';
import NewsLightIcon from '../styles/commonSVG/drawer/drawerLight/newsLightIcon';
import NewsDarkIcon from '../styles/commonSVG/drawer/drawerDark/newsDarkIcon';
import NewsInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/newsInactiveIcon';
import LogoutLightIcon from '../styles/commonSVG/drawer/drawerLight/logoutLightIcon';
import LogoutDarkIcon from '../styles/commonSVG/drawer/drawerDark/logoutDarkIcon';
import LogoutInactiveIcon from '../styles/commonSVG/drawer/drawerInactive/logoutInactiveIcon';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // Import navigation hook
import { getUserData } from './storage';
import Logout from '../components/logout/logoutView';
import { handleLogoutCall } from '../components/logout/logoutController';
import ToastNotification from './toast/toastNotification';
import { ScrollView } from 'react-native-gesture-handler';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';
import ReqCardLightIcon from '../styles/commonSVG/reqNewCard/reqCardLight';
import ReqCardDarkIcon from '../styles/commonSVG/reqNewCard/reqCardDark';
import ReqCardInactiveIcon from '../styles/commonSVG/reqNewCard/reqCardInactive';
import CardLightIcon from '../styles/commonSVG/card/cardLight';
import CardDarkIcon from '../styles/commonSVG/card/cardDark';
import CardInactiveIcon from '../styles/commonSVG/card/cardInactive';
import ReqAccInactiveIcon from '../styles/commonSVG/reqNewAcc/reqAccInactive';
import ReqAccLightIcon from '../styles/commonSVG/reqNewAcc/reqAccLight';
import ReqAccDarkIcon from '../styles/commonSVG/reqNewAcc/reqAccDark';
import RemoteProfileImage from '../styles/remoteProfileImage';
import ReqWalletInactiveIcon from '../styles/commonSVG/reqWallet/reqWalletInactive';
import ReqWalletLightIcon from '../styles/commonSVG/reqWallet/reqWalletLight';
import ReqWalletDarkIcon from '../styles/commonSVG/reqWallet/reqWalletDark';

const { width } = Dimensions.get('window');

const Drawer = ({ visible, onClose, setCurrentTab }) => {
  const [mode, setMode] = useState(true);
  const { theme, isLightTheme, toggleTheme } = useTheme();
  const [activeDrawerItem, setActiveDrawerItem] = useState('');
  const navigation = useNavigation();
  const [userData, setUserData] = useState({ username: '', email: '', token: '' });
  const [isModalVisible, setModalVisible] = useState(false); // Bottom Sheet visibility
  const [slideAnim] = useState(new Animated.Value(width)); // Start from the right

  const [bottomSheetAnim] = useState(new Animated.Value(0)); // Bottom sheet animation
  const toastRef = useRef(null);


  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        const data = await getUserData();
        if (data) {
          setUserData(data);
        }
      };

      fetchData();
    }, [])
  );

  useEffect(() => {
    setMode(isLightTheme);
  }, [isLightTheme]);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: visible ? 0 : width, // Move to 0 when opening, move right when closing
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [visible]);

  const handleModeToggle = (newMode) => {
    setMode(newMode);
    toggleTheme(newMode ? lightTheme : darkTheme);
  };

  const handleLogout = () => {
    setModalVisible(false);
    handleLogoutCall(navigation);
  };

  const handleDrawerItemPress = (item) => {
    setActiveDrawerItem(item);
    setTimeout(() => {

      InteractionManager.runAfterInteractions(() => {
        onClose();
        if (item === 'Logout') {
          setModalVisible(true);
          setActiveDrawerItem('');
        } else {
          Animated.timing(slideAnim, {
            toValue: -300,
            duration: 300,
            useNativeDriver: false,
          }).start(() => {
            switch (item) {
              case 'Dashboard':
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'MainPage', params: { tab: '0' } }],
                }); break;
              case 'My Account':
                navigation.navigate('My Account');
                break;
              case 'Security':
                navigation.navigate('Security');
                break;
              case 'KYC':
                navigation.navigate('KYC');
                break;
              case 'Support':
                navigation.navigate('Support');
                break;
              case 'Reports':
                navigation.navigate('Reports');
                break;
              case 'Request New Wallet':
                navigation.navigate('Request New Wallet');
                break;
              case 'Request New Account':
                navigation.navigate('Request New Account');
                break;
              case 'Request New Card':
                navigation.navigate('Request New Card');
                break;
              case 'Cards':
                navigation.navigate('Cards');
                break;
              case 'News':
                navigation.navigate('NewsStack');
                break;

              default:
                break;
            }
            setActiveDrawerItem('');

            if (item === 'Logout') {
              // Now trigger the bottom sheet animation after drawer closes
              Animated.spring(bottomSheetAnim, {
                toValue: 0, // Slide the bottom sheet up
                friction: 8,
                tension: 100,
                useNativeDriver: true,
              }).start();
            }
          });
        }
      });
    }, 300); // Adjust delay time if needed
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

      <Modal visible={visible} transparent>

        <Animated.View style={[styles.drawer, { right: slideAnim, backgroundColor: theme.background }]}>
          <View style={styles.container}>
            <View style={styles.welcome}>
              <View style={styles.row}>
                <View style={styles.profileImgBg}>
                  <RemoteProfileImage imageUrl={userData.profileImage} style={styles.iconStyle} />

                </View>
                <View style={styles.space}></View>
                <View>
                  <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>{userData.username || 'Guest'}</Text>
                  <Text style={[styles.sideMenuHint, { color: theme.text.subHeading }]}>{userData.email || 'Guest'}</Text>
                </View>

              </View>

            </View>
            <TouchableOpacity onPress={onClose}>
              {isLightTheme ? <LightCloseIcon /> : <DarkCloseIcon />}
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>

            <View style={styles.columnContainer}>


              <TouchableOpacity onPress={() => handleDrawerItemPress('Dashboard')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Dashboard' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Dashboard' ? (isLightTheme ? <DashboardLightIcon /> : <DashboardDarkIcon />) : (
                    <DashboardInactiveIcon />
                  )}
                  <View style={styles.space}></View>
                  {activeDrawerItem === 'Dashboard' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Dashboard</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Dashboard</Text>
                  }
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDrawerItemPress('My Account')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'My Account' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'My Account' ? (isLightTheme ? <AccountLightIcon /> : <AccountDarkIcon />) : (
                    <AccountInactiveIcon />
                  )}
                  <View style={styles.space}></View>
                  {activeDrawerItem === 'My Account' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>My Account</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>My Account</Text>
                  }
                </View>
              </TouchableOpacity>


              <TouchableOpacity onPress={() => handleDrawerItemPress('Security')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Security' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Security' ? (isLightTheme ? <SecurityLightIcon /> : <SecurityDarkIcon />) : (
                    <SecurityInactiveIcon />
                  )}
                  <View style={styles.space}></View>


                  {activeDrawerItem === 'Security' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Security</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Security</Text>
                  }
                </View>
              </TouchableOpacity>


              <TouchableOpacity onPress={() => handleDrawerItemPress('KYC')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'KYC' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'KYC' ? (isLightTheme ? <KycLightIcon /> : <KycDarkIcon />) : (
                    <KycInactiveIcon />
                  )}
                  <View style={styles.space}></View>
                  {activeDrawerItem === 'KYC' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>KYC</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>KYC</Text>
                  }
                </View>
              </TouchableOpacity>


              <TouchableOpacity onPress={() => handleDrawerItemPress('Support')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Support' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Support' ? (isLightTheme ? <SupportLightIcon /> : <SupportDarkIcon />) : (
                    <SupportInactiveIcon />
                  )}
                  <View style={styles.space}></View>
                  {activeDrawerItem === 'Support' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Support</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Support</Text>
                  }
                </View>
              </TouchableOpacity>


              {/* <TouchableOpacity onPress={() => handleDrawerItemPress('Deposit')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Deposit' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Deposit' ? (isLightTheme ? <DepositLightIcon /> : <DepositDarkIcon />) : (
                    <DepositInactiveIcon />
                  )}
                  <View style={styles.space}></View>
                  {activeDrawerItem === 'Deposit' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Deposit</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Deposit</Text>
                  }
                </View>
              </TouchableOpacity> */}

              {/* <TouchableOpacity onPress={() => handleDrawerItemPress('Withdraw')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Withdraw' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Withdraw' ? (isLightTheme ? <WithdrawLightIcon /> : <WithdrawDarkIcon />) : (
                    <WithdrawInactiveIcon />
                  )}
                  <View style={styles.space}></View>
                  {activeDrawerItem === 'Withdraw' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Withdraw</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Withdraw</Text>
                  }


                </View>
              </TouchableOpacity> */}


              {/* <TouchableOpacity onPress={() => handleDrawerItemPress('DepositHistory')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'DepositHistory' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'DepositHistory' ? (isLightTheme ? <DepositHistoryLightIcon /> : <DepositHistoryDarkIcon />) : (
                    <DepositHistoryInactiveIcon />
                  )}
                  <View style={styles.space}></View>

                  {activeDrawerItem === 'DepositHistory' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Deposit History</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Deposit History</Text>
                  }
                </View>
              </TouchableOpacity> */}


              {/* <TouchableOpacity onPress={() => handleDrawerItemPress('WithdrawHistory')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'WithdrawHistory' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'WithdrawHistory' ? (isLightTheme ? <WithdrawHistoryLightIcon /> : <WithdrawHistoryDarkIcon />) : (
                    <WithdrawHistoryInactiveIcon />
                  )}
                  <View style={styles.space}></View>

                  {activeDrawerItem === 'WithdrawHistory' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Withdraw History</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Withdraw History</Text>
                  }

                </View>
              </TouchableOpacity> */}


              <TouchableOpacity onPress={() => handleDrawerItemPress('Reports')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Reports' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Reports' ? (isLightTheme ? <ReportLightIcon /> : <ReportDarkIcon />) : (
                    <ReportsInactiveIcon />
                  )}
                  <View style={styles.space}></View>

                  {activeDrawerItem === 'Reports' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Reports</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Reports</Text>
                  }
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity onPress={() => handleDrawerItemPress('Request New Wallet')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Request New Wallet' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Request New Wallet' ? (isLightTheme ? <ReqWalletLightIcon /> : <ReqWalletDarkIcon />) : (
                    <ReqWalletInactiveIcon />
                  )}
                  <View style={styles.space}></View>

                  {activeDrawerItem === 'Request New Wallet' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Request New Wallet</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Request New Wallet</Text>
                  }
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDrawerItemPress('Request New Account')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Request New Account' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Request New Account' ? (isLightTheme ? <ReqAccLightIcon /> : <ReqAccDarkIcon />) : (
                    <ReqAccInactiveIcon />
                  )}
                  <View style={styles.space}></View>

                  {activeDrawerItem === 'Request New Account' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Request New Account</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Request New Account</Text>
                  }
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDrawerItemPress('Request New Card')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Request New Card' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Request New Card' ? (isLightTheme ? <ReqCardLightIcon /> : <ReqCardDarkIcon />) : (
                    <ReqCardInactiveIcon />
                  )}
                  <View style={styles.space}></View>

                  {activeDrawerItem === 'Request New Card' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Request New Card</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Request New Card</Text>
                  }
                </View>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDrawerItemPress('Cards')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Cards' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Cards' ? (isLightTheme ? <CardLightIcon /> : <CardDarkIcon />) : (
                    <CardInactiveIcon />
                  )}
                  <View style={styles.space}></View>

                  {activeDrawerItem === 'Cards' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Cards</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Cards</Text>
                  }
                </View>
              </TouchableOpacity>


              <TouchableOpacity onPress={() => handleDrawerItemPress('News')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'News' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'News' ? (isLightTheme ? <NewsLightIcon /> : <NewsDarkIcon />) : (
                    <NewsInactiveIcon />
                  )}
                  <View style={styles.space}></View>
                  {activeDrawerItem === 'News' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>News</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>News</Text>
                  }

                </View>
              </TouchableOpacity>




              <TouchableOpacity onPress={() => handleDrawerItemPress('Logout')}>
                <View style={[
                  styles.drawerNav,
                  activeDrawerItem === 'Logout' && { backgroundColor: (isLightTheme ? '#FFDD55' : '#2B250E'), borderRadius: 15, },
                ]}>
                  {activeDrawerItem === 'Logout' ? (isLightTheme ? <LogoutLightIcon /> : <LogoutDarkIcon />) : (
                    <LogoutInactiveIcon />
                  )}
                  <View style={styles.space}></View>
                  {activeDrawerItem === 'Logout' ? <Text style={[styles.sideMenuSubtitle, { color: theme.text.heading }]}>Logout</Text>
                    : <Text style={[styles.sideMenuSubtitle, { color: theme.text.subHeading }]}>Logout</Text>
                  }
                </View>
              </TouchableOpacity>

            </View>

            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

            <View style=
              {isLightTheme ? styles.toggleContainerLight : styles.toggleContainerDark}>
              <TouchableOpacity
                style={[styles.toggleButton, mode && styles.activeButtonLight]}
                onPress={() => handleModeToggle(true)}
                disabled={mode}
              >
                <View style={{ flexDirection: "row", justifyContent: 'space-between' }}>
                  {isLightTheme ? <LightSunIcon /> : <DarkSunIcon />}

                  <Text style={[isLightTheme ? styles.activeText : styles.inactiveText, { color: theme.text.heading }]}>Light</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.toggleButton, !mode && styles.activeButtonDark]}
                onPress={() => handleModeToggle(false)}
                disabled={!mode}
              >
                <View style={{ flexDirection: "row", justifyContent: 'space-between' }}>
                  {mode ? <LightMoonIcon /> : <DarkMoonIcon />}
                  <Text style={[mode ? styles.activeText : styles.inactiveText, { color: theme.text.heading }]}>Dark</Text>
                </View>
              </TouchableOpacity>


            </View>
            <View style={styles.spaceVertical}></View>
            <View style={styles.spaceVertical}></View>


          </ScrollView>
        </Animated.View>
      </Modal>
      <ToastNotification ref={toastRef} />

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
    </View>
  );
};

const styles = StyleSheet.create({
  profileImgBg: {
    height: 50,
    width: 50,
    borderRadius: 50
  },
  iconStyle: {
    width: 50,
    height: 50,
    backgroundColor: '#FFDD55',
    borderRadius: 50
  },
  columnContainer: {
    flexDirection: 'column',
  },
  drawerNav: {
    flexDirection: 'row',
    padding: 13,


  },
  spaceVertical: {
    height: hp('4%')
  },
  spaceVerticalSmall: {
    height: hp('2%')
  },
  spaceVerticalVerySmall: {
    height: hp('1%')
  },


  row: {
    flexDirection: 'row', // Align items horizontally
    justifyContent: 'space-between', // Space between items
    alignItems: 'center', // Align items vertically in the center
  },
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
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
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
    top: 2,
    bottom: 5,
    width: 320,
    padding: 15,
    borderRadius: 15
  },
  sideMenuSubtitle: {
    fontSize: wp('3.5'),
    fontFamily: 'DMSans-SemiBold',
  },
  space: {
    width: 10
  },
  spaceDouble: {
    width: 20
  },

  sideMenuHint: {
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
  },
  activeText: {
    fontWeight: 'bold',
    paddingLeft: 10,
    paddingTop: 1,
    fontSize: 14.5,
    fontFamily: 'DMSans-SemiBold',
  },
  inactiveText: {
    paddingLeft: 10,
    paddingTop: 1,
    fontSize: 14,
    fontFamily: 'DMSans-SemiBold',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  bottomSheet: {
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 30,
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default Drawer;
