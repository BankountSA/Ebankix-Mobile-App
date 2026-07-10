import { View, Text, Image, StatusBar, TouchableOpacity, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, VirtualizedList, Animated } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../context/ThemeProvider';
import TextStyle from '../../styles/TextStyle/textStyle';
import DarkMenuIcon from '../../styles/commonSVG/dark/darkMenu';
import LightMenuIcon from '../../styles/commonSVG/light/lightMenu';
import Carousel from 'react-native-reanimated-carousel';
import { SafeAreaView } from 'react-native-safe-area-context';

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
import SwapLightIcon from '../../styles/commonSVG/dashboardNav/iconsLight/swapIconLight';
import SwapIconDark from '../../styles/commonSVG/dashboardNav/iconsDark/swapIconDark';
import ExchangeLightIcon from '../../styles/commonSVG/dashboardNav/iconsLight/exchangeLightIcon';
import ExchangeDarkIcon from '../../styles/commonSVG/dashboardNav/iconsDark/exchangeDarkIcon';
import TopUpLightIcon from '../../styles/commonSVG/dashboardNav/iconsLight/topUpIconLight';
import TopUpDarkIcon from '../../styles/commonSVG/dashboardNav/iconsDark/topUpIconDark';
import CardDarkIcon from '../../styles/commonSVG/dashboardNav/iconsDark/cardDarkIcon';
import CardLightIcon from '../../styles/commonSVG/dashboardNav/iconsLight/cardLightIcon';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const Dashboard = ({ openDrawer = () => { } }) => {

  const [dashboardData, setDashboardData] = useState([]);
  const toastRef = useRef(null);

  const { theme, isLightTheme } = useTheme();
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

  const iconRoutes = ['Buy/Sell Crypto', 'Transfer Between Accounts', 'Incoming Wire Transfer', 'Cards'];

  const icons = [
    {
      light: <SwapLightIcon />,
      dark: <SwapIconDark />,
      label: 'Buy/Sell Crypto',
      screen: 'Buy/Sell Crypto',
    },
    {
      light: <ExchangeLightIcon />,
      dark: <ExchangeDarkIcon />,
      label: 'Transfer Between Accounts',
      screen: 'Transfer Between Accounts',
    },
    {
      light: <TopUpLightIcon />,
      dark: <TopUpDarkIcon />,
      label: 'Incoming Wire Transfer',
      screen: 'Incoming Wire Transfer',
    },
    {
      light: <CardLightIcon />,
      dark: <CardDarkIcon />,
      label: 'Cards',
      screen: 'Cards',
    },
  ];

  const cards = [
    {
      iconLight: <TotalDepositLight />,
      iconDark: <TotalDepositDark />,
      title: "Total Deposit",
      amount: "$ 0"
    },
    {
      iconLight: <TotalWithdrawLight />,
      iconDark: <TotalWithdrawDark />,
      title: "Total Withdraw",
      amount: "$ 0"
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
        style={{ flex: 1, width: '100%' }}

      >
        <ScrollView

          nestedScrollEnabled={true}
          contentContainerStyle={{
            paddingBottom: 20,
          }}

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
                  <TouchableOpacity onPress={openDrawer} style={styles.menuIcon}>
                    {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
                  </TouchableOpacity>

                </View>

              </View>
            </View>
            <View style={styles.spaceVerticalSmall} />

            <Animatable.View
              animation="flipInY"
              delay={1000}
              duration={800}
              style={[styles.box, { width: screenWidth }]}
            >
              <View>
                <View style={[styles.svgBackground, { alignItems: 'center' }]}>
                  {isLightTheme ? <CardLight /> : <CardDark />}
                </View>
              </View>
              <View style={styles.spaceVerticalSmall} />

              <View>
                <View style={styles.column}>
                  <View style={styles.spaceVerticalHalf} />

                  <Text style={TextStyle(theme).balanceText}>Balance</Text>
                  <View style={styles.spaceVerticalSmall} />

                  <Text style={TextStyle(theme).amountText}>$ 0</Text>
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
              {icons.map((icon, index) => {
                const screenLabel = [
                  'Buy/Sell Crypto',
                  'Transfer Between Accounts',
                  'Incoming Wire Transfer',
                  'Cards',
                ];

                return (
                  <Animatable.View
                    key={index}
                    animation="fadeInRight"
                    duration={1000}
                    delay={index * 300}
                  >
                    <TouchableOpacity
                      onPress={() => {
                        if (screenLabel.includes(icon.label)) {
                          navigation.navigate(icon.screen);
                        }
                      }}
                    >
                      <View style={[styles.navIcons, { backgroundColor: theme.contentBox }]}>
                        {isLightTheme ? icon.light : icon.dark}
                      </View>

                    </TouchableOpacity>
                  </Animatable.View>
                );
              })}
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
              <View style={styles.spaceVerticalSmall} />

              <View>

              {isLoading ? (
                  <View style={styles.rowStyle}>
                    <Animated.View
                      style={[
                        styles.horizontalCardcontainerHeight,
                        { backgroundColor: theme.contentBox },
                      ]}
                    >
                      {Array.from({ length: 4 }).map((_, index) => (
                        <View key={index}>
                          <View style={styles.rowStyle}>
                            <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                          </View>
                          <View style={styles.spaceVerticalHalf} />

                          <View style={styles.rowStyle}>
                            <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                          </View>
                          <View style={styles.spaceVerticalHalf} />
                        </View>
                      ))}
                    </Animated.View>
                  </View>
                ) : (dashboardData?.length ?? 0) === 0 ? (
                  <>
                  <View style={styles.spaceVerticalHalf} />

                    <View
                      style={[
                        styles.noRecordContainer,
                        { backgroundColor: theme.contentBox },
                      ]}
                    >
                      <NoRecordIcon width={30} height={30} />
                      <View style={styles.spaceVerticalSmall} />
                      <Text style={TextStyle(theme).noRecord}>No Records Found</Text>
                    </View>
                    <View style={styles.spaceVerticalHalf} />
                    <View style={styles.spaceVertical} />
                    <View style={styles.spaceVertical} />

                  </>

                ) : (
                  <Carousel
                    data={dashboardData}
                    width={screenWidth}
                    height={Dimensions.get('window').height * 0.65}
                    mode="parallax"
                    loop={false}
                    scrollAnimationDuration={500}
                    modeConfig={{
                      parallaxScrollingScale: 0.94,
                      parallaxScrollingOffset: 70,
                    }}
                    panGestureHandlerProps={{
                      activeOffsetX: [-10, 10],
                      failOffsetY: [-10, 10],
                    }}

                    renderItem={({ item }) => (
                      <>
                        <Animatable.View
                          animation="zoomIn"
                          duration={500}
                          delay={300}
                          style={[
                            styles.horizontalCardcontainer,
                            {
                              backgroundColor: isLightTheme
                                ? '#F5F5F5'
                                : '#1D1D1D',
                            },
                          ]}
                        >
                          <View style={styles.spaceVerticalSmall} />

                          {/* Date / Time */}
                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>
                                Date / Time
                              </Text>
                              <View style={styles.spaceBwText} />
                              <Text style={TextStyle(theme).endboldText}>
                                {new Date(item.createdAt).toLocaleString()}
                              </Text>
                            </View>
                          </View>

                          <View style={styles.spaceVerticalSmall} />

                          {/* Transaction ID */}
                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>
                                Transaction ID
                              </Text>
                              <View style={styles.spaceBwText} />
                              <Text style={TextStyle(theme).endboldText}>
                                {item?.txnId && item.txnId.length > maxLength
                                  ? `${item.txnId.substring(0, maxLength)}...`
                                  : item?.txnId || 'N/A'}
                              </Text>
                            </View>
                          </View>

                          <View style={styles.spaceVerticalSmall} />

                          {/* Description */}
                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>
                                Description
                              </Text>
                              <View style={styles.spaceBwText} />
                              <Text style={TextStyle(theme).endboldText}>
                                {item.description || 'N/A'}
                              </Text>
                            </View>
                          </View>

                          <View style={styles.spaceVerticalSmall} />

                          {/* Status & Action */}
                          <View style={styles.rowStyle}>
                            <View>
                              <Text style={TextStyle(theme).startText}>
                                Status
                              </Text>
                              <View style={styles.spaceBwText} />
                              {item.status === 1 ? (
                                <View style={styles.statusBg}>
                                  <Text style={TextStyle(theme).greenStatus}>
                                    Executed
                                  </Text>
                                </View>
                              ) : (
                                <View style={styles.statusBgPending}>
                                  <Text style={TextStyle(theme).statusText}>
                                    Pending
                                  </Text>
                                </View>
                              )}
                            </View>

                            <View style={styles.endRow}>
                              <View style={styles.endColumn}>
                                <Text style={TextStyle(theme).startText}>
                                  Action
                                </Text>
                                <View style={styles.spaceBwText} />
                                <TouchableOpacity
                                  onPress={() =>
                                    navigation.navigate(
                                      'ViewAllTransaction',
                                      { txnId: item.txnId }
                                    )
                                  }
                                >
                                  <View style={styles.actionBg}>
                                    <Text style={TextStyle(theme).viewButtonText}>
                                      View
                                    </Text>
                                  </View>
                                </TouchableOpacity>
                              </View>
                            </View>
                          </View>

                          <View style={styles.spaceVerticalSmall} />
                        </Animatable.View>

                        <View style={{ width: 10 }} />
                      </>
                    )}
                  />
                )}


              </View>

            </View>

          </View>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  horizontalCardcontainerHeight: {
    width: screenWidth * 0.80,
    height: 250,
    minHeight: 300,

    padding: 20,
    borderRadius: 10,
  },
  minorSpace: {
    width: 5
  },
  shimmerBox: {
    width: "100%",
    height: 15,
    borderRadius: 5,
  },
  shimmerBoxSmall: {
    width: "90%",
    height: 15,
    borderRadius: 5,
  },

  shimmerBoxHeight: {
    width: "50%",
    height: 15,
    borderRadius: 5,
  },
  endColumn: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-end',
    alignContent: 'center'
  },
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
    backgroundColor: '#FFD7001A',
    borderColor: '#FFC107',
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
    minHeight: 200,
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
    { width: wp('33%') },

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
    height: hp('0.5%')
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
    overflow: 'hidden',
  },

  subBgBackground: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  navIcons: {
    width: screenWidth * 0.19,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    padding: moderateScale(18),
    borderRadius: moderateScale(15),
  },
  cardContainer: {
    aspectRatio: 1,
    position: 'relative',
    paddingLeft: moderateScale(35),
    paddingRight: moderateScale(35),
    paddingTop: moderateScale(27),
    alignItems: 'flex-start',
    alignContent: 'flex-start',
    justifyContent: 'flex-start',
  },
  content: {
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    alignContent: 'flex-start',
    zIndex: 1,
  },

});

export default Dashboard;
