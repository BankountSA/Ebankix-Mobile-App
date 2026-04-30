import { StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';


const TextStyle = (theme) => StyleSheet.create({
  text: {
    fontSize: 16,
    color: theme.text.inputText, // Adjust based on theme
    fontFamily: 'DMSans-Regular',
  },
  title: {
    fontSize: moderateScale(18),
    color: theme.text.heading, // Adjust based on theme
    fontFamily: 'DMSans-Medium',
    textAlign: 'center',
    flex: 1
  },

  nameTitle: {
    fontSize: moderateScale(18),
    color: theme.text.heading, // Adjust based on theme
    fontFamily: 'DMSans-Medium',
  },
  normalText: {
    color: theme.text.subHeading, // Adjust based on theme
    fontSize: moderateScale(13),
    fontFamily: 'DMSans-Regular'
  },

  boldText: {
    color: theme.text.heading, // Adjust based on theme
    fontSize: moderateScale(16),
    fontFamily: 'DMSans-Regular'
  },
  startText: {
    color: theme.text.subHeading, // Adjust based on theme
    fontSize: wp('3'),
    fontFamily: 'DMSans-Regular',
  },

  startTextEnable: {
    color: theme.enableGreen, // Adjust based on theme
    fontSize: 14,
    fontFamily: 'DMSans-Bold'
  },
  startTextDisable: {
    color: theme.disableRed, // Adjust based on theme
    fontSize: 16,
    fontFamily: 'DMSans-Bold'
  },
  editProfileText: {
    color: theme.text.subHeading, // Adjust based on theme
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
    paddingBottom: 5
  },
  chatBoxText: {
    color: theme.text.subHeading, // Adjust based on theme
    fontSize: 11,
    fontFamily: 'DMSans-Regular',
    paddingBottom: 5,
    flexShrink: 1, // Helps prevent overflow

  },
  chatUserText: {
    color: theme.text.buttonText, // Adjust based on theme
    fontSize: 11,
    flexShrink: 1, // Helps prevent overflow

    fontFamily: 'DMSans-Regular',

  },
  timeText: {
    color: theme.text.subHeading, // Adjust based on theme
    fontSize: 10,
    fontFamily: 'DMSans-Regular',
  },
  dateChatText: {
    color: theme.text.subHeading, // Adjust based on theme
    fontSize: 11,
    fontFamily: 'DMSans-SemiBold',
  },
  newsSub: {
    color: theme.text.subHeading, // Adjust based on theme
    fontSize: 14,
    fontFamily: 'DMSans-Regular',
  },
  tabText: {
    color: theme.text.heading, // Adjust based on theme
    fontSize: 13.5,
    fontFamily: 'DMSans-Medium'
  },
  tabTextProfile: {
    color: theme.text.heading, // Adjust based on theme
    fontSize: 12,
    fontFamily: 'DMSans-Bold'
  },
  checkBoxText: {
    color: theme.text.heading, // Adjust based on theme
    fontSize: 13,
    fontFamily: 'DMSans-Regular'
  },
  endboldText: {
    color: theme.text.heading, // Adjust based on theme
    fontSize: wp('3.5%'),
    fontFamily: 'DMSans-Regular',
  },
  googleCodeText: {
    fontSize: moderateScale(13),
    fontFamily: 'DMSans-Bold',
    color: theme.text.inputText,
    borderColor: theme.white,
    backgroundColor: theme.white,
  },
  sideText: {
    fontSize: moderateScale(12),
    color: theme.text.heading, // Adjust based on theme
    fontFamily: 'DMSans-Bold',

  },
  accountText: {
    color: theme.text.heading, // Adjust based on theme
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
  },
  SideHeadingText: {
    color: theme.text.heading, // Adjust based on theme
    fontSize: 16,
    fontFamily: 'DMSans-Medium',
  },
  hint: {
    fontSize: wp('3.5%'),
    fontWeight: '600',
    textAlign:'justify',
    color: theme.text.subHeading, // Adjust based on theme
    fontFamily: 'DMSans-Regular',
   
  },
  fingerprintCancel: {
    fontSize: wp('3.5%'),
    color: theme.fingerprintCancel, // Adjust based on theme
    fontFamily: 'DMSans-Medium',
  
  },
  containerText: {
    fontSize: 14,
    color: theme.text.heading, // Adjust based on theme
    fontFamily: 'DMSans-Regular',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideMenuHint: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.text.subHeading, // Adjust based on theme
    fontFamily: 'DMSans-Regular',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedText: {
    color: theme.text.heading,
   // fontWeight: '900',
    fontFamily: 'DMSans-Bold',
    fontSize: 10,


  },
  selectedDropdownText: {
    color: theme.text.heading,
    fontFamily: 'DMSans-Regular',
    fontSize: wp('3.5%'),

  },
  pendingText: {
    color: theme.text.subHeading,
    fontFamily: 'DMSans-Regular',
    fontSize: wp('3.5%'),

  },
  confirmButtonText: {
    fontSize: 16,
    color: theme.text.buttonText,
    fontFamily: 'DMSans-Regular',
  },
  
  innerDropdownText: {
    color: theme.text.subHeading,
    fontFamily: 'DMSans-Regular',
    fontSize: wp('3.5%'),
  },


  titleOnboard: {
    fontFamily: 'DMSans-SemiBold',
    fontSize: wp('8%'),
    textAlign: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: '700',


  },
  filterText: {
    color: theme.text.inputText,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'DMSans-bold',

  },
  LogoutText: {
    fontSize: 17,
    fontFamily: 'DMSans-Medium',
    color: theme.text.heading, // Adjust based on theme
    marginBottom: 20,
    textAlign: 'center',
  },
  LogoutTextTwo: {
    fontSize: 15,
    fontFamily: 'DMSans-Regular',
    color: theme.text.heading, // Adjust based on theme
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitleOnboard: {
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'DMSans-Regular',
    fontSize: wp('4%'),
    textAlign: 'center',
    lineHeight: 20,
    alignContent: 'center',
  },

  noRecord: {
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'DMSans-Regular',
    fontSize: wp('3.5%'),
    textAlign: 'center',
    alignContent: 'center',
    color: theme.text.heading, // Adjust based on theme
  },


  routeHint: {
    fontSize: wp('4%'),
    color: theme.text.heading, // Adjust based on theme
    fontFamily: 'DMSans-Medium',
  },
  codeRoute: {
    fontSize: wp('3.5%'),
    color: theme.text.codeRoute, // Adjust based on theme
    fontFamily: 'DMSans-Medium',
  },
  error: {
    color: theme.disableRed, // Adjust based on theme
    marginBottom: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: moderateScale(12),
    fontFamily: 'DMSans-Regular',
  },
  dropdownText: {
    color: theme.text.heading, // Adjust based on theme
    fontFamily: 'DMSans-Regular',
    borderColor: theme.contentBox, // Adjust based on theme
    backgroundColor: theme.inputBox, // Adjust based on theme
    borderWidth: 1,
    borderRadius: 8,
    fontSize: wp('3.5%'),
  },
  dateText: {
    fontFamily: 'DMSans-Bold',
    color: theme.text.inputText,
    fontFamily: 'DMSans-Bold',
    fontSize: 16,
  },
  input: {
    width: wp('90%'),
    height: hp('6%'),
    borderColor: theme.contentBox,
    backgroundColor: theme.inputBox,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
    paddingLeft: 12,
    color: theme.text.heading, 
    fontSize: wp('3.5%'),
    fontFamily: 'DMSans-Regular',
    
  },
  subFingerprintHeading: {

    color: theme.text.heading, 
    fontSize: wp('3.5%'),
    fontFamily: 'DMSans-Regular',
    
  },
  address: {
    width: 280,
    height: 40,
    fontFamily: 'DMSans-Bold',
    color: theme.text.inputText,
    borderColor: theme.contentBox,
    backgroundColor: theme.inputBox,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,

    paddingLeft: 15,
    fontSize: 18,
  },
  // selectedText: {
  //   color: theme.text.inputBox,
  //   fontWeight: '900',
  //   fontFamily: 'DMSans-Regular',
  //   fontSize: 10
  // },
  semiBoldText: {
    color: theme.text.heading,
    fontFamily: 'DMSans-Bold',
    fontSize: moderateScale(13),

  },

  balanceText: {
    color: theme.text.subHeading,
    fontFamily: 'DMSans-SemiBold',
    fontSize: moderateScale(14),
  },
  amountText: {
    color: theme.text.heading,
    fontFamily: 'DMSans-Bold',
    fontSize: moderateScale(20),
  },


  statusText: {
    color: theme.text.heading,
    fontFamily: 'DMSans-Medium',
    fontSize: 12
  },
  greenStatus:{
    fontFamily: 'DMSans-Medium',
    fontSize: 12,
    color: theme.enableGreen, // Adjust based on theme

  },
  redStatus:{
    fontFamily: 'DMSans-Medium',
    fontSize: 12,
    color: theme.disableRed, // Adjust based on theme

  },

  statusTextNone: {
    color: theme.contentBox,
    fontFamily: 'DMSans-Medium',
    fontWeight: 'bold',
    fontSize: 12
  },
  viewButtonText: {
    color: theme.text.buttonText,
    fontFamily: 'DMSans-Medium',
    fontSize: 12
  },
  activityButtonText: {
    color: theme.text.onBoardSubtitle,
    fontFamily: 'DMSans-Bold',
    fontWeight: 'bold',
    fontSize: 12
  },

  hide: {
    color: theme.text.heading,
    fontSize: 15,
    fontFamily: 'DMSans-Regular',
  },
  deposit: {
    color: theme.text.heading,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'DMSans-Medium',
  },
  newsTitle: {
    color: theme.text.heading,
    fontSize: 18,
    fontFamily: 'DMSans-Medium',
  },
  depositNote: {
    color: theme.disableRed,
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'DMSans-Medium',
  },
  startBoldText: {
    color: theme.text.inputBox,
    fontWeight: 'bold',
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    textAlign: 'left'
  },

  sideMenuSubtitle: {
    fontSize: 16.5,
    color: theme.text.heading, // Adjust based on theme
    paddingBottom: 2,
    fontFamily: 'DMSans-Bold',
  },
  subtitle: {
    fontSize: wp('4%'),
    color: theme.text.heading, // Adjust based on theme
    paddingBottom: wp('1.5%'),
    fontFamily: 'DMSans-Medium',
  },
  menuOptionText: {
    fontSize: 14,
    fontFamily: 'DMSans-SemiBold',
    color: 'black',
    paddingVertical: 15,
    paddingHorizontal: 15,
  },

  question: {
    fontSize: wp('4%'),
    color: theme.text.heading, // Adjust based on theme
    fontFamily: 'DMSans-Medium',
  },
  button: {
    fontSize: wp('4%'),
    color: theme.text.buttonText,
    fontFamily: 'DMSans-Medium',
  },
  buttonCancel: {
    fontSize: 15,
    color: theme.text.fingerprint,
    fontFamily: 'DMSans-Medium',
  },
  resetCancel: {
    fontSize: 15,
    color: theme.white,
    fontFamily: 'DMSans-Medium',
  },
  buttonSubmit: {
    fontSize: 15,
    color: theme.text.buttonText,
    fontFamily: 'DMSans-Medium',
  },
  activeText: {
    color: theme.text.heading, // Adjust based on theme
    fontWeight: 'bold',
    fontFamily: 'DMSans-Bold',
    paddingLeft: 8,
    justifyContent: 'center',
    alignContent: 'center',
    paddingTop: 2,
  },
  inactiveText: {
    color: theme.text.inactiveButtonText, // Adjust based on theme
    fontWeight: 'bold',
    fontFamily: 'DMSans-Bold',
    paddingLeft: 8,
    justifyContent: 'center',
    alignContent: 'center',
    paddingTop: 2,
  },
});

export default TextStyle;
