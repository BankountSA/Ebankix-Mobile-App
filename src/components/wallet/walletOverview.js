import { View, Text, StatusBar, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import CheckIcon from '../../styles/commonSVG/register/check';
import UncheckIcon from '../../styles/commonSVG/register/uncheck';
import DarkCheckIcon from '../../styles/commonSVG/register/darkCheck';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function WalletOverview() {
  const [currentTab, setCurrentTab] = useState('Home');
  const [data, setData] = useState([]);
  const { theme, isLightTheme } = useTheme();
  const [bounceValueDeposit] = useState(new Animated.Value(1));
  const [bounceValueWithdraw] = useState(new Animated.Value(1)); // Initial value of scale

  const navigation = useNavigation(); // Initialize navigation

  const [isSelected, setSelection] = useState(false);

  const [searchText, setSearchText] = useState(''); // Add state for managing TextInput

  const bounceAndNavigateDeposit = () => {
    navigation.navigate('Deposit');

    Animated.sequence([
      Animated.spring(bounceValueDeposit, {
        toValue: 0.9, // Scale up
        friction: 2,
        tension: 150,
        useNativeDriver: true,
      }),
      Animated.spring(bounceValueDeposit, {
        toValue: 1, // Return to normal size
        friction: 2,
        tension: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {

    });
  };

  const bounceAndNavigateWithdraw = () => {
    navigation.navigate('Withdraw');
    Animated.sequence([
      Animated.spring(bounceValueWithdraw, {
        toValue: 0.9, // Scale up
        friction: 2,
        tension: 150,
        useNativeDriver: true,
      }),
      Animated.spring(bounceValueWithdraw, {
        toValue: 1, // Return to normal size
        friction: 2,
        tension: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Once the animation is complete, navigate to the Deposit page
      //  navigation.navigate('Deposit'); // Replace 'Deposit' with your screen name
    });
  };

  const toggleCheckbox = (currentValue) => {
    setSelection(!isSelected); // Toggle the checkbox state
  };

  useEffect(() => {
    setData([{
      'id': '1',
    }]);

  }, []);
  const handleInputChange = (name, value) => {
    console.log("handleInputChange", name, " value ", value)

  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={isLightTheme ? 'dark-content' : 'light-content'}
      />

      <View style={styles.fullPadding}>

        <View style={styles.header}>
          <Text style={TextStyle(theme).title}>Wallet Balance</Text>
        </View>
        <View style={styles.spaceVerticalSmall}></View>
        <ScrollView>

        <Text style={TextStyle(theme).noRecord}>Coming soon ....</Text>

          {/* <View style={styles.rowStyle}>

            <View style={[styles.inputContainer, { backgroundColor: theme.inputBox, borderColor: theme.subHeading }]}>
              <TextInput
                style={styles.input}
                value={searchText}  // Bind TextInput to state
                onChangeText={(value) => setSearchText(value)}  // Update state on text change
                placeholder=" Search"
                placeholderTextColor='#848484'
                color={isLightTheme ? '#1d1d1d' : '#f5f5f5'}
                selectionColor="#ffdd55"
              />
            </View>

            <View style={styles.check}>
              <TouchableOpacity
                onPress={() => toggleCheckbox()}
              >
                {
                  isSelected
                    ? (isLightTheme ? <CheckIcon /> : <DarkCheckIcon />)
                    : <UncheckIcon />
                }

              </TouchableOpacity>
              <Text style={TextStyle(theme).hide}>  Hide small Assets</Text>
            </View>
          </View>

          <View style={styles.spaceVerticalSmall}></View>
          <View style={[styles.assetInfoContainer, { backgroundColor: theme.accountContainer }]}>
            <View style={styles.column}>
              <Text style={TextStyle(theme).containerText}>Total Asset Valution</Text>
              <View style={styles.spaceVerticalVerySmall}></View>
              <View style={styles.rowStyle}>
                <Text style={TextStyle(theme).accountText}>$ 0.0000 </Text>
                <Text style={TextStyle(theme).containerText}>=0.00000 BTC</Text>
              </View>

            </View>
            <Image source={require('../../../assets/wallet/downArrow.png')} style={styles.selectedIconStyle} />
          </View>

          <View style={styles.spaceVerticalSmall} />
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()} // Ensure unique keys

            renderItem={({ item }) =>

              <View style={[
                styles.horizontalCardcontainer,
                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
              ]}>

                <View style={styles.spaceVerticalSmall} />
                <View style={styles.rowStyle}>

                  <View>
                    <Text style={TextStyle(theme).startText}>Sr.No</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{item.id}</Text>
                  </View>

                  <View>
                    <Text style={TextStyle(theme).startText}>Name</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>BTC Bitcoin</Text>
                  </View>

                </View>

                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>

                  <View>
                    <Text style={TextStyle(theme).startText}>Balance</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>0.29446.00</Text>
                  </View>
                  <View style={styles.spaceVertical} />

                  <View style={styles.endRow}>
                    <View>
                      <Text style={TextStyle(theme).startText}>Free Balance</Text>
                      <View style={styles.spaceBwText} />
                      <Text style={TextStyle(theme).endboldText}>231,446.00</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>

                  <View>
                    <Text style={TextStyle(theme).startTextt}>Locked Balance</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>231,446.00</Text>
                  </View>
                  <View style={styles.spaceVertical} />

                  <View style={styles.endRow}>
                    <View >

                      <Text style={styles.endText}>Action</Text>
                      <View style={styles.spaceBwText} />
                      <View style={styles.rowStyle}>
                        <TouchableOpacity
                          onPress={() => bounceAndNavigateDeposit()}
                          activeOpacity={0.7}
                        >
                          <Animated.View
                            style={[styles.actionBg, { transform: [{ scale: bounceValueDeposit }] }]}
                          >
                            <Text style={TextStyle(theme).viewButtonText}>Deposit</Text>
                          </Animated.View>
                        </TouchableOpacity>
                        <View style={styles.space} />
                        <TouchableOpacity
                          onPress={() => bounceAndNavigateWithdraw()}
                          activeOpacity={0.7}
                        >
                          <Animated.View
                            style={[styles.actionBg, { transform: [{ scale: bounceValueWithdraw }] }]}
                          >
                            <Text style={TextStyle(theme).viewButtonText}>Withdraw</Text>
                          </Animated.View>
                        </TouchableOpacity>
                      </View>
                    </View>

                  </View>
                </View>

              </View>

            }
            horizontal={true} // Enable horizontal scrolling
          /> */}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
// onChange= (text) =>{

// }

const styles = StyleSheet.create({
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
  WalletHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullPadding: {
    padding: 15
  },

  endRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    alignContent: 'flex-end'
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
  elipseStyle: {
    position: 'absolute', height: 250, width: 500,
  },

  label: {
    margin: 8,
    color: '#000'
  },
  check: {
    flexDirection: "row",
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 10,
    justifyContent: 'center'
  },

  startText: {
    color: '#000',
    fontWeight: '300',
    fontSize: 11,

    fontFamily: 'DMSans-Regular',
    textAlign: 'left'
  },

  endText: {
    color: '#000',
    fontWeight: '300',
    fontSize: 11,
    fontFamily: 'DMSans-Regular',
    textAlign: 'right'
  },
  startBoldText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    textAlign: 'left'
  },
  endBoldText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    textAlign: 'right'
  },

  statusBg: {
    backgroundColor: '#40BF6A1A',
    borderColor: '#00C48D',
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
  statusText: {
    color: '#00C48D',
    fontFamily: 'DMSans-Regular',
    fontWeight: 'bold',
    fontSize: 12
  },
  horizontalCardcontainer: {
    width: screenWidth * 0.92,
    padding: 15,
    borderRadius: 15,
  },
  subTitleBg: {
    width: screenWidth * 0.45,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 8

  },

  rowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'

  },
  rowStyleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'

  },
  normalText: {
    color: '#000',
    fontWeight: '300',
    fontSize: 12,
    fontFamily: 'DMSans-Regular'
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
    fontFamily: 'DMSans-Regular'
  },
  semiBoldText: {
    color: '#000',
    fontWeight: '700',
    fontFamily: 'DMSans-Light'
  },
  subTitle: {
    color: '#000',
    fontWeight: '700',
    fontFamily: 'DMSans-Regular',
    fontSize: 17
  },
  balanceText: {
    color: '#000',
    fontWeight: '300',
    fontFamily: 'DMSans-Regular',
    fontSize: 18,
    paddingTop: 10
  },
  amountText: {
    color: '#000',
    fontWeight: '600',
    fontFamily: 'DMSans-Regular',
    fontSize: 25
  },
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
    height: 25
  },
  menuIconStyle: {
    width: 40,
    height: 40,
    alignContent: 'flex-end',
    alignItems: 'flex-end',
    alignSelf: 'flex-end'
  },
  space: {
    width: 10
  },
  spaceVertical: {
    height: 25
  },
  spaceVerticalSmall: {
    height: 12
  },
  spaceVerticalVerySmall: {
    height: 6
  },
  spaceBwText: {
    height: 5
  },
  selectedText: {
    color: '#000',
    fontWeight: '900',
    fontFamily: 'DMSans-Regular',
    fontSize: 10
  },
  profileImgBg: {
    height: 50,
    width: 50,
    borderRadius: 50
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
    padding: 10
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
    borderRadius: 10
  }
});