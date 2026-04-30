import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {useTheme} from '../../context/ThemeProvider'; // Assuming this is where the theme is coming from
import TextStyle from '../../styles/TextStyle/textStyle';
import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Platform,
  Text,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  BackHandler,
  KeyboardAvoidingView,
} from 'react-native';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import {useNavigation} from '@react-navigation/native';
import Summary from './summary/summary';
import ChangePassword from './changePassword/changePassword';
import Settings from './settings/settings';
import EditProfile from './editProfile/editProfile';
import Files from './file/file';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  ScaledSheet,
  scale,
  moderateScale,
  verticalScale,
} from 'react-native-size-matters';
import ToastNotification from '../../utils/toast/toastNotification';
import Loader from '../../utils/loader';
import {SafeAreaView} from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
const Tab = createMaterialTopTabNavigator();

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function Profile() {
  const {theme, isLightTheme} = useTheme(); // Access theme here
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation();
  const toastRef = useRef(null);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: theme.background}}>
      {/* <ScrollView
          contentContainerStyle={{flexGrow: 1}}> */}
        <StatusBar
          backgroundColor={theme.background}
          barStyle={isLightTheme ? 'dark-content' : 'light-content'}
        />
        <Loader visible={isLoading} />

        <ToastNotification ref={toastRef} />

        <View style={styles.Container}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backIcon}>
              {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
            </TouchableOpacity>
            <Text style={TextStyle(theme).title}>My Account</Text>
          </View>

          <View style={{flex: 1}}>
            <Tab.Navigator
              screenOptions={{
                tabBarActiveTintColor: isLightTheme ? '#000000' : '#ffffff',
                tabBarInactiveTintColor: '#848484',
                tabBarLabelStyle: TextStyle(theme).tabText,
                tabBarStyle: {backgroundColor: theme.background},
                tabBarIndicatorStyle: {
                  backgroundColor: theme.indicator,
                  height: 3,
                },
                tabBarItemStyle: {
                  flex: 1, // Ensures equal spacing
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: 'auto', // Allows flexibility
                },
              }}>
              <Tab.Screen
                options={{
                  tabBarScrollEnabled: true,
                  tabBarLabel: ({focused}) => (
                    <Text
                      style={[
                        TextStyle(theme).tabText,
                        {
                          color: focused
                            ? isLightTheme
                              ? '#000'
                              : '#fff'
                            : '#848484',
                        },
                      ]}>
                      Summary
                    </Text>
                  ),
                }}
                name="Summary"
                component={Summary}
              />
              <Tab.Screen
                options={{
                  tabBarScrollEnabled: true,
                  tabBarLabel: ({focused}) => (
                    <Text
                      style={[
                        TextStyle(theme).tabText,
                        {
                          color: focused
                            ? isLightTheme
                              ? '#000'
                              : '#fff'
                            : '#848484',
                        },
                      ]}>
                      Edit Profile
                    </Text>
                  ),
                }}
                name="Edit Profile"
                component={EditProfile}
              />
              <Tab.Screen
                options={{
                  tabBarScrollEnabled: true,
                  tabBarLabel: ({focused}) => (
                    <Text
                      style={[
                        TextStyle(theme).tabText,
                        {
                          color: focused
                            ? isLightTheme
                              ? '#000'
                              : '#fff'
                            : '#848484',
                        },
                      ]}>
                      Change Password
                    </Text>
                  ),
                }}
                name="Change Password"
                component={ChangePassword}
              />
              <Tab.Screen
                options={{
                  tabBarScrollEnabled: true,
                  tabBarLabel: ({focused}) => (
                    <Text
                      style={[
                        TextStyle(theme).tabText,
                        {
                          color: focused
                            ? isLightTheme
                              ? '#000'
                              : '#fff'
                            : '#848484',
                        },
                      ]}>
                      Settings
                    </Text>
                  ),
                }}
                name="Settings"
                component={Settings}
              />

              <Tab.Screen
                options={{
                  tabBarScrollEnabled: true,
                  tabBarLabel: ({focused}) => (
                    <Text
                      style={[
                        TextStyle(theme).tabText,
                        {
                          color: focused
                            ? isLightTheme
                              ? '#000'
                              : '#fff'
                            : '#848484',
                        },
                      ]}>
                      Files
                    </Text>
                  ),
                }}
                name="Files"
                component={Files}
              />
            </Tab.Navigator>
          </View>
        </View>
      {/* </ScrollView> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  changeRoute: {
    flexDirection: 'row',
    paddingBottom: 10,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  form: {
    paddingTop: 5,
    paddingBottom: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40, // Set fixed height
    position: 'relative',
  },
  backIcon: {
    position: 'absolute',
    left: 6,
    zIndex: 100,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  fullPadding: {
    padding: 15,
  },
  Container: {flex: 1, padding: 15},
  endRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
  },
  startRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
  },
  absoluteBg: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
  },
  elipseStyle: {
    position: 'absolute',
    height: 250,
    width: 500,
  },

  label: {
    margin: 8,
    color: '#000',
  },
  check: {
    flexDirection: 'row',
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 10,
    justifyContent: 'center',
  },

  startText: {
    color: '#000',
    fontWeight: '300',
    fontSize: 11,

    fontFamily: 'DMSans-Regular',
    textAlign: 'left',
  },

  endText: {
    color: '#000',
    fontWeight: '300',
    fontSize: 11,
    fontFamily: 'DMSans-Regular',
    textAlign: 'right',
  },
  startBoldText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    textAlign: 'left',
  },
  endBoldText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    textAlign: 'right',
  },

  statusBg: {
    backgroundColor: '#40BF6A1A',
    borderColor: '#00C48D',
    borderRadius: 5,
    paddingLeft: 10,
    paddingEnd: 10,
    paddingTop: 2,
    paddingBottom: 2,
    borderWidth: 1,
  },

  actionBg: {
    backgroundColor: '#FFDD55',
    borderColor: '#FFDD55',
    borderRadius: 5,
    paddingLeft: 10,
    paddingEnd: 10,
    paddingTop: 2,
    paddingBottom: 2,
    borderWidth: 1,
  },
  statusText: {
    color: '#00C48D',
    fontFamily: 'DMSans-Regular',
    fontWeight: 'bold',
    fontSize: 12,
  },
  horizontalCardcontainer: {
    width: screenWidth * 0.92,
    padding: 15,
    borderRadius: 15,
  },
  hrLight: {
    width: '100%',
    height: 0.8,
    backgroundColor: '#CDCDCD',
    marginVertical: 10,
    alignItems: 'center',
  },
  hrDark: {
    width: '100%',
    height: 0.8,
    backgroundColor: '#444444',
    marginVertical: 10,
    alignItems: 'center',
  },
  subTitleBg: {
    width: screenWidth * 0.45,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 8,
  },

  columnStyle: {
    flexDirection: 'column',
  },
  sideMenuRowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  rowButton: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  rowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowStyleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  normalText: {
    color: '#000',
    fontWeight: '300',
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
  },
  redirectRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 10,
    marginRight: 10,
  },
  redirectBg: {
    width: 80,
    height: 80,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
  },
  boldText: {
    color: '#000',
    fontWeight: '900',
    fontFamily: 'DMSans-Regular',
  },
  semiBoldText: {
    color: '#000',
    fontWeight: '700',
    fontFamily: 'DMSans-Light',
  },
  subTitle: {
    color: '#000',
    fontWeight: '700',
    fontFamily: 'DMSans-Regular',
    fontSize: 17,
  },
  balanceText: {
    color: '#000',
    fontWeight: '300',
    fontFamily: 'DMSans-Regular',
    fontSize: 18,
    paddingTop: 10,
  },
  amountText: {
    color: '#000',
    fontWeight: '600',
    fontFamily: 'DMSans-Regular',
    fontSize: 25,
  },
  iconStyle: {
    width: 50,
    height: 50,
    backgroundColor: '#FFDD55',
    borderRadius: 50,
  },
  redirectImg: {
    width: 22,
    height: 22,
  },
  selectedContainer: {
    paddingBottom: 5,
    paddingTop: 5,
    backgroundColor: '#dfdfdf',
    borderRadius: 15,
  },
  row: {
    flexDirection: 'row', // Align items horizontally
    justifyContent: 'space-between', // Space between items
    alignItems: 'center', // Align items vertically in the center
  },
  row: {
    flexDirection: 'row', // Align items horizontally
    justifyContent: 'space-between', // Space between items
    alignItems: 'center', // Align items vertically in the center
  },
  column: {
    flexDirection: 'column', // Align items horizontally
    justifyContent: 'space-between', // Space between items
  },
  selectedIconStyle: {
    width: 25,
    height: 25,
  },
  menuIconStyle: {
    width: 40,
    height: 40,
    alignContent: 'flex-end',
    alignItems: 'flex-end',
    alignSelf: 'flex-end',
  },
  space: {
    width: 10,
  },
  spaceDouble: {
    width: 40,
  },
  spaceVertical: {
    height: 25,
  },
  spaceVerticalSmall: {
    height: 12,
  },
  spaceBwText: {
    height: 5,
  },
  selectedText: {
    color: '#000',
    fontWeight: '900',
    fontFamily: 'DMSans-Regular',
    fontSize: 10,
  },
  profileImgBg: {
    height: 50,
    width: 50,
    borderRadius: 50,
  },
  backgroundImage: {
    // flexDirection:'column',
    // justifyContent:'space-between',
    // flex: 1,
    // alignSelf: 'auto',
    // // width: null,
    // width: 'auto',
    // height:'50%',
    width: screenWidth,
    justifyContent: 'center',
    // alignItems: 'center',
    paddingStart: 30,
    paddingBottom: 15,
  },
  walletStyle: {
    flexDirection: 'row', // Align items horizontally
    justifyContent: 'space-between', // Space between items
    // alignItems: 'center', // Align items vertically in the center
  },
  towerStyle: {
    borderRadius: 15,
    height: 130,
    width: 50,
    marginTop: '12%',
    alignItems: 'center',
    alignContent: 'center',
    backgroundColor: '#FFDD55',
    justifyContent: 'center',
  },
  inputContainer: {
    justifyContent: 'center',
    // backgroundColor: '#F5F5F5',
    // borderColor: '#CDCDCD',
    borderRadius: 10,
    width: '50%',
  },
  input: {
    height: 50,
    padding: 10,
  },
  icon: {
    position: 'absolute',
    right: 10,
  },
  assetInfoContainer: {
    padding: 10,
    flexDirection: 'row', // Align items horizontally
    justifyContent: 'space-between', // Space between items
    alignItems: 'center', // Align items vertically in the center
    borderRadius: 10,
  },
});
