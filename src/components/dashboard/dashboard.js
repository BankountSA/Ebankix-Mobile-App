import {
  View, Text, Image, StatusBar,
  SafeAreaView, TouchableOpacity, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, VirtualizedList
} from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../context/ThemeProvider';
import TextStyle from '../../styles/TextStyle/textStyle';
import DarkMenuIcon from '../../styles/commonSVG/dark/darkMenu';
import LightMenuIcon from '../../styles/commonSVG/light/lightMenu';
import DepositDark from '../../styles/commonSVG/mainpage/dark/deposit';
import DepositLight from '../../styles/commonSVG/mainpage/light/deposit';
import WithdrawLight from '../../styles/commonSVG/mainpage/light/withdraw';
import WithdrawDark from '../../styles/commonSVG/mainpage/dark/withdraw';
import HistoryDark from '../../styles/commonSVG/mainpage/dark/history';
import HistoryLight from '../../styles/commonSVG/mainpage/light/history';
import WalletDark from '../../styles/commonSVG/mainpage/dark/wallet';
import WalletLight from '../../styles/commonSVG/mainpage/light/wallet';
import Drawer from '../../utils/drawerAfterLogin';
import CardLight from '../../styles/commonSVG/mainpage/light/card';
import CardDark from '../../styles/commonSVG/mainpage/dark/card';
import TotalDepositDark from '../../styles/commonSVG/mainpage/dark/totalDeposit';
import TotalDepositLight from '../../styles/commonSVG/mainpage/light/totalDeposit';
import SubBGLight from '../../styles/commonSVG/mainpage/light/car';
import SubBGDark from '../../styles/commonSVG/mainpage/dark/car';
import TotalWithdrawLight from '../../styles/commonSVG/mainpage/light/totalWithdraw';
import TotalWithdrawDark from '../../styles/commonSVG/mainpage/dark/totalWithdraw';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';
import { getUserData } from '../../utils/storage';
import WithdrawDarkIcon from '../../styles/commonSVG/drawer/drawerDark/withdrawDarkIcon';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import * as Animatable from 'react-native-animatable';
import { handleDashboardDetails } from './dashboardController';
import NoRecordIcon from '../../styles/commonSVG/support/noRecord';
import ToastNotification from '../../utils/toast/toastNotification';
import ProfileImageIcon from '../../styles/commonSVG/profileImage';
import RemoteProfileImage from '../../styles/remoteProfileImage';
const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;


export default function Dashboard() {

  const [dashboardData, setDashboardData] = useState([]);
  const toastRef = useRef(null);

  const { theme, isLightTheme } = useTheme();
  const [menuVisible, setMenuVisible] = useState(false);
  const [userData, setUserData] = useState({ username: '', email: '', profileImage: '' });
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const maxLength = 30;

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


  const iconRoutes = ['WalletOverview', 'WalletOverview', 'WalletPage', 'HistoryPage'];



  const icons = [
    { light: <DepositLight />, dark: <DepositDark />, tab: '1' },
    { light: <WithdrawLight />, dark: <WithdrawDark />, tab: '1' },
    { light: <WalletLight />, dark: <WalletDark />, tab: '1' },
    { light: <HistoryLight />, dark: <HistoryDark />, tab: '4' }
  ];


  const cards = [
    {
      iconLight: <TotalDepositLight />,
      iconDark: <TotalDepositDark />,
      title: "Total Deposit",
      amount: "$1.87615056"
    },
    {
      iconLight: <TotalWithdrawLight />,
      iconDark: <TotalWithdrawDark />,
      title: "Total Withdraw",
      amount: "$4.87615056"
    }
  ];

  useFocusEffect(
    useCallback(() => {
      handleDashboardDetails(setIsLoading, setDashboardData, toastRef);
    }, [])
  );

  useEffect(() => {
    console.log("Updated dashboardData:", dashboardData);
  }, [dashboardData]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={isLightTheme ? 'dark-content' : 'light-content'}
      />
      <ImageBackground
        source={isLightTheme ? require('../../../assets/mainpage/light/home-bg.png')
          : require('../../../assets/mainpage/dark/home-bg.png')
        }
        style={{ flex: 1, width: '100%', height: '100%' }}

      >
        <ScrollView
          nestedScrollEnabled={true}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <ToastNotification ref={toastRef} />

            <View style={styles.fullPaddingFirst}>
              <View style={styles.rowStyle}>
                <Animatable.View
                  animation="flipInX"
                  duration={500}
                  delay={200}
                  style={styles.row}
                >
                  <RemoteProfileImage imageUrl={userData.profileImage} style={styles.iconStyle} />



                  <View style={styles.space}></View>
                  <View>
                    <Text style={TextStyle(theme).normalText}>Hey, {userData.username || 'Guest'}</Text>
                    <Text style={TextStyle(theme).boldText}>Welcome Back </Text>
                  </View>
                  <View style={styles.space}>

                    <Image source={require('../../../assets/mainpage/welcome.png')} style={styles.selectedIconStyle} />
                  </View>
                </Animatable.View>

                <View style={styles.spaceWidth}></View>
                <View>
                  <TouchableOpacity onPress={() => setMenuVisible(true)}>
                    {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
                  </TouchableOpacity>

                </View>

              </View>
            </View>
            <View style={styles.spaceVerticalSmall} />

            <Animatable.View
              animation="fadeInRight"
              duration={500}
              style={[styles.box, { width: screenWidth }]}
            >
              <View style={styles.svgBackground}>

                <View>
                  {isLightTheme ? <CardLight /> : <CardDark />}
                </View>
              </View>
              <View style={styles.spaceVerticalSmall} />

              <View>
                <View style={styles.column}>
                  <View style={styles.spaceVerticalHalf} />

                  <Text style={TextStyle(theme).balanceText}>Balance</Text>
                  <View style={styles.spaceVerticalSmall} />

                  <Text style={TextStyle(theme).amountText}>$ 25,453.00</Text>
                  <View style={styles.spaceVerticalHalf} />

                  <View style={styles.rowNameStyle}>
                    <View style={{ justifyContent: 'flex-start', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <Text style={TextStyle(theme).normalText}>Name</Text>
                      <View style={styles.spaceVerticalSmall} />
                      <Text style={TextStyle(theme).semiBoldText}>{userData.username || "Guest"}</Text>
                    </View>

                    <View style={{ justifyContent: 'flex-end', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <Text style={TextStyle(theme).normalText}>Email</Text>
                      <View style={styles.spaceVerticalSmall} />
                      <Text style={TextStyle(theme).semiBoldText}>{userData.email || "****@****.com"}</Text>
                    </View>
                    <View style={styles.space} />
                    <View style={styles.space} />

                  </View>
                </View>

              </View>

            </Animatable.View>

            <View style={styles.spaceVerticalHalf}></View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.redirectRowOne}>
              {icons.map((icon, index) => (
                <Animatable.View
                  key={index}
                  animation="fadeInRight"
                  duration={1000}
                  delay={index * 300}
                >
                  <TouchableOpacity
                    onPress={() =>
                      navigation.reset({
                        index: 0,
                        routes: [{ name: 'MainPage', params: { tab: icon.tab } }],
                      })
                    }
                  >

                    {isLightTheme ? icon.light : icon.dark}
                  </TouchableOpacity>
                </Animatable.View>
              ))}
            </View>

            <View style={styles.spaceVerticalSmall}></View>

            <View style={styles.redirectRow}>
              {cards.map((card, index) => (
                <Animatable.View
                  key={index}
                  animation="zoomIn"
                  duration={1000}
                  delay={index * 300}
                  style={styles.cardContainer}
                >
                  <View style={styles.subBgBackground}>
                    {isLightTheme ? <SubBGLight /> : <SubBGDark />}
                  </View>

                  <View style={styles.content}>
                    {isLightTheme ? card.iconLight : card.iconDark}
                    <View style={styles.spaceVerticalHalf}></View>

                    <Text style={TextStyle(theme).normalText}>{card.title}</Text>
                    <View style={styles.spaceVerticalSmall}></View>

                    <Text style={TextStyle(theme).boldText}>{card.amount}</Text>
                  </View>
                </Animatable.View>
              ))}
            </View>

            <View style={styles.fullPadding}>
              <Text style={[TextStyle(theme).title, { textAlign: 'left' }]}>
                Recent Transaction History
              </Text>
              <View style={styles.spaceVerticalSmall} />

              <View>

                {(dashboardData?.length ?? 0) === 0 ? (
                  <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>
                    <NoRecordIcon width={30} height={30} />
                    <View style={styles.spaceVerticalSmall}></View>
                    <Text style={TextStyle(theme).noRecord}>No Records Found</Text>
                  </View>
                ) : (
                  <FlatList
                    data={dashboardData}
                    keyExtractor={(item, index) => `${item.id}_${index}`}
                    renderItem={({ item }) => (
                      <>
                        <Animatable.View
                          animation="zoomIn"
                          duration={500}
                          delay={300}
                          style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                          ]}
                        >

                          <View style={styles.spaceVerticalSmall} />

                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>Date/Time</Text>
                              <View style={styles.spaceBwText} />
                              <Text style={TextStyle(theme).endboldText}>
                                {new Date(item.createdAt).toLocaleString()}
                              </Text>
                            </View>
                          </View>

                          <View style={styles.spaceVerticalSmall} />

                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>Transaction ID</Text>
                              <View style={styles.spaceBwText} />
                              <Text style={TextStyle(theme).endboldText}>
                                {item.txnId.length > maxLength ? item.txnId.substring(0, maxLength) + "..." : item.txnId}

                              </Text>
                            </View>
                          </View>

                          <View style={styles.spaceVerticalSmall} />

                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>Description</Text>
                              <View style={styles.spaceBwText} />
                              <Text style={TextStyle(theme).endboldText}>{item.description || 'N/A'}</Text>
                            </View>
                          </View>

                          <View style={styles.spaceVerticalSmall} />

                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>Description</Text>
                              <View style={styles.spaceBwText} />
                              <Text style={TextStyle(theme).endboldText}>{item.description || 'N/A'}</Text>
                            </View>
                          </View>

                          <View style={styles.spaceVerticalSmall} />

                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>Status</Text>
                              <View style={styles.spaceBwText} />

                              {item.status == 1 ? (
                                <View style={styles.statusBg}>
                                  <Text style={TextStyle(theme).greenStatus}>Executed</Text>
                                </View>
                              ) : (
                                <View style={styles.statusBgPending}>
                                  <Text style={TextStyle(theme).statusText}>Pending</Text>
                                </View>
                              )}
                            </View>


                          </View>

                          <View style={styles.spaceVerticalSmall} />

                        </Animatable.View>
                        <View style={{ width: 10 }}
                        />

                      </>
                    )}
                    horizontal={true}
                    showsHorizontalScrollIndicator={true}
                  />
                )}
              </View>
            </View>


            <View style={styles.spaceVertical} />
            <View style={styles.spaceVertical} />
            <View style={styles.spaceVertical} />
            <View style={styles.spaceVertical} />
          </View>
        </ScrollView>
      </ImageBackground>
      <Drawer visible={menuVisible} onClose={() => setMenuVisible(false)} />

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  statusBgPending: {
    backgroundColor: '#FFD7001A',  // Light transparent yellow  
    borderColor: '#FFC107',  // Bright yellow border  
    borderRadius: 5,
    paddingLeft: 10,
    paddingEnd: 10,
    paddingTop: 2,
    paddingBottom: 2,
    borderWidth: 1,

  },
  noRecordContainer: {
    width: '100%',  // Ensure it spans the full width
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    padding: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: '#F5F5F5',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  fullPadding: {
    padding: moderateScale(10)
  },
  fullPaddingFirst: {
    paddingTop: moderateScale(12),
    paddingLeft: moderateScale(12),
    paddingRight: moderateScale(40),

    paddingbottom: moderateScale(12),
  },
  endRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    alignContent: 'flex-end'
  },
  rowName: {
    flexDirection: 'row',
  },
  startRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    alignContent: 'flex-start'
  },
  absoluteBg: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
  },


  startText: {
    color: '#000',
    fontWeight: '300',
    fontSize: 11,

    fontFamily: 'DMSans-Regular',
    textAlign: 'left'
  },



  statusBg: {
    backgroundColor: '#40BF6A1A',
    borderColor: '#40BF6A',
    borderRadius: 5,
    paddingLeft: 10,
    paddingEnd: 10,
    paddingTop: 2,
    paddingBottom: 2,
    borderWidth: 1
  },

  actionBg: {
    backgroundColor: '#FFDD55',
    borderColor: '#FFDD55',
    borderRadius: 5,
    paddingLeft: 10,
    paddingEnd: 10,
    paddingTop: 2,
    paddingBottom: 2,
    borderWidth: 1
  },

  horizontalCardcontainer: {
    width: screenWidth * 0.80,
    padding: 15,
    borderRadius: 15,
  },


  rowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'

  },
  rowNameStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  redirectRow: {
    flexDirection: 'row',
    justifyContent: 'center',

  },
  redirectRowOne: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: moderateScale(15),
    marginTop: moderateScale(10),
  },

  spaceWidth:
    { width: wp('32%') },
  iconStyle: {
    width: 50,
    height: 50,
    backgroundColor: '#FFDD55',
    borderRadius: 50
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
    justifyContent: 'center', // Space between items
    alignItems: 'center', // Align items vertically in the center
  },

  column: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingLeft: 30,
    paddingTop: 50
  },
  selectedIconStyle: {
    width: moderateScale(25),
    height: moderateScale(25),
  },

  space: {
    width: wp('2%')
  },
  spaceVertical: {
    height: hp('6%')
  },
  spaceVerticalHalf: {
    height: hp('3%')
  },
  spaceVerticalSmall: {
    height: hp('1%')
  },

  box: {
    flex: 1,
    justifyContent: 'center',
  },

  spaceBwText: {
    height: 5
  },

  profileImgBg: {
    height: 50,
    width: 50,
    borderRadius: 50
  },
  svgBackground: {
    flex: 1,
    position: 'absolute',
    zIndex: 0,
    width: '100%',
    alignItems: 'center',
    alignContent:'center',
    justifyContent:'center',
    overflow: 'hidden',
    marginLeft:5,
    marginEnd:5,
    paddingTop:50
  },

  
  

  
  subBgBackground: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  cardContainer: {
    aspectRatio: 1,
    position: 'relative',
    paddingLeft: moderateScale(30),
    paddingRight: moderateScale(30),
    paddingTop: moderateScale(20),
    alignItems: 'flex-start',
    alignContent:'flex-start',
    justifyContent:'flex-start',

  },
  content: {

    width: '100%',
    justifyContent:'flex-start',
    alignItems: 'flex-start',
    alignContent:'flex-start',
    zIndex: 1,
  },

});




