import { View, Text, StatusBar, BackHandler, ToastAndroid, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import { TwoFAValidationSchema } from '../../utils/validate';
import { BouncingButton, CancelButton, SubmitButton } from '../../styles/button';
import { Formik } from 'formik';
import OneGoogleIconLight from '../../styles/commonSVG/google2FA/light/oneGLight';
import OneGoogleIconDark from '../../styles/commonSVG/google2FA/dark/oneGDark';
import LineGoogleIconLight from '../../styles/commonSVG/google2FA/light/lineGLight';
import LineGoogleIconDark from '../../styles/commonSVG/google2FA/dark/lineGDark';
import TwoGoogleIconLight from '../../styles/commonSVG/google2FA/light/twoGLight';
import TwoGoogleIconDark from '../../styles/commonSVG/google2FA/dark/twoGDark';
import ThreeGoogleIconLight from '../../styles/commonSVG/google2FA/light/threeGLight';
import ThreeGoogleIconDark from '../../styles/commonSVG/google2FA/dark/threeGDark';
import QRGoogleIconDark from '../../styles/commonSVG/google2FA/dark/qrGDark';
import QRGoogleIconLight from '../../styles/commonSVG/google2FA/light/qrGLight';
import CopyGoogleIconLight from '../../styles/commonSVG/google2FA/light/copyGLight';
import CopyGoogleIconDark from '../../styles/commonSVG/google2FA/dark/copyGDark';
import ToastNotification from '../../utils/toast/toastNotification';
import Loader from '../../utils/loader';
import QRCode from "react-native-qrcode-svg";
import { handleEnableGoogle2FA, handleGoogleAuthKey } from './googleAuthController';
import * as Clipboard from 'expo-clipboard';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView, KeyboardToolbar } from 'react-native-keyboard-controller';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function GoogleAuth2FA() {

    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);

    const toastRef = useRef(null);

    const copyToClipboard = async () => {
        await Clipboard.setStringAsync(data?.secret ?? '');
        toastRef.current?.show("Secret Key Copied!", 'info', 400);
    };

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, [navigation]);

    useEffect(() => {
        handleGoogleAuthKey(setData, setIsLoading, toastRef);
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <View>

                <ToastNotification ref={toastRef} />

                <Loader visible={isLoading} />

                <View style={styles.fullPadding}>
                    <View style={styles.header}>

                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            style={styles.backIcon}
                        >
                            {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                        </TouchableOpacity>
                        <View style={styles.spaceWidth}></View>

                        <Text style={TextStyle(theme).title}>Enable Google Authentication</Text>
                    </View>
                    <View style={styles.spaceVerticalVerySmall}></View>
                    
                    {/* <ScrollView showsVerticalScrollIndicator={false}> */}
                    <KeyboardAwareScrollView bottomOffset={60} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
                        <View style={[styles.columnStyle, { justifyContent: 'center', alignContent: 'center' }]}>
                            <View>
                                <Text style={[TextStyle(theme).startText,]}>Google Authenticator is a dynamic password tool that works like SMS dynamic verification. A dynamic verification code is generated every 30s after binding, and the verification code can be used for security verification of operations such as login, coin withdrawal, and modification of security settings.</Text>
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                        </View>

                        <View style={[
                            styles.horizontalCardcontainer,
                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                        ]}>
                            <View style={styles.row}>
                                <View style={[styles.columnStyle, { padding: moderateScale(2) }]}>
                                    {isLightTheme ? <OneGoogleIconLight /> : <OneGoogleIconDark />}
                                    <View style={{ paddingLeft: moderateScale(15) }}>
                                        {isLightTheme ? <LineGoogleIconLight /> : <LineGoogleIconDark />}
                                    </View>
                                    {isLightTheme ? <TwoGoogleIconLight /> : <TwoGoogleIconDark />}
                                    <View style={{ paddingLeft: moderateScale(15) }}>
                                        {isLightTheme ? <LineGoogleIconLight /> : <LineGoogleIconDark />}
                                    </View>
                                    <View style={{ paddingLeft: moderateScale(15) }}>
                                        {isLightTheme ? <LineGoogleIconLight /> : <LineGoogleIconDark />}
                                    </View>
                                    <View style={{ paddingLeft: moderateScale(15) }}>
                                        {isLightTheme ? <LineGoogleIconLight /> : <LineGoogleIconDark />}
                                    </View>
                                    {isLightTheme ? <ThreeGoogleIconLight /> : <ThreeGoogleIconDark />}
                                </View>
                                <View style={styles.columnStyle}>
                                    <View style={styles.spaceVerticalVerySmall}></View>

                                    <View style={{ paddingLeft: moderateScale(10), paddingRight: moderateScale(40) }}>
                                        <Text style={TextStyle(theme).sideText}>Download Google Authenticator APP</Text>
                                        <View style={styles.spaceVerticalVerySmall}></View>

                                        <Text style={TextStyle(theme).startText}>iOS users log in to the App Store to search for "Google Authenticator".</Text>
                                        <View style={styles.spaceVerticalVerySmall}></View>

                                        <Text style={TextStyle(theme).startText}>Android users log in to the app store or use the mobile browser to search for "Google Authenticator".</Text>
                                         <View style={styles.spaceVertical} />                                       

                                        <Text style={TextStyle(theme).sideText}>Add key in Google Authenticator and back up</Text>
                                        <View style={styles.spaceVerticalSmall}></View>
                                        <Text style={TextStyle(theme).startText}>Open Google Authenticator, scan the QR code or enter the key below to add the verification token.</Text>

                                        <View style={styles.spaceVerticalSmall}></View>
                                        <View style={styles.spaceVertical}></View>

                                        <View style={[styles.row, { justifyContent: 'flex-start' }]}>

                                            <View style={styles.columnStyle}>

                                                {data.url ? (
                                                    <QRCode value={data.url} size={100} />
                                                ) : isLightTheme ? (
                                                    <QRGoogleIconLight />
                                                ) : (
                                                    <QRGoogleIconDark />
                                                )}

                                            </View>
                                            <View style={styles.spaceDouble}></View>
                                            <View style={[styles.columnStyle, { justifyContent: 'center', alignItems: 'center' }]}>
                                                <Text style={TextStyle(theme).sideText}> {data.secret || 'NA'}</Text>

                                                <View style={styles.spaceVerticalSmall}></View>

                                                <TouchableOpacity onPress={copyToClipboard}>
                                                    {isLightTheme ? <CopyGoogleIconLight /> : <CopyGoogleIconDark />}
                                                </TouchableOpacity>

                                            </View>
                                        </View>

                                        <View style={styles.spaceVertical}></View>
                                        <View style={styles.spaceVerticalVerySmall}></View>

                                        <Text style={TextStyle(theme).startText}>Note: Please save your private key properly in case of any login issues caused by switching or losing your phone.</Text>
                                        <View style={styles.spaceVertical}></View>

                                        <Text style={TextStyle(theme).sideText}>Please enter the 6-digit google authentication code.</Text>
                                        <View style={styles.spaceVertical}></View>

                                    </View>

                                </View>
                            </View>
                            <Formik
                                initialValues={{

                                    code: '',

                                }}
                                validationSchema={TwoFAValidationSchema}
                                onSubmit={(values, { resetForm }) =>
                                    handleEnableGoogle2FA(values, resetForm, setIsLoading, navigation, toastRef) // Pass setIsLoading to handle the loading state
                                }
                            >
                                {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => {
                                    return (
                                        <View style={styles.form}>

                                            <TextInput
                                                style={[
                                                    TextStyle(theme).googleCodeText,
                                                    { paddingHorizontal: 8,paddingVertical: 12,borderRadius:4}

                                                ]} onChangeText={handleChange('code')}
                                                onBlur={handleBlur('code')}
                                                placeholder=' Enter code here'
                                                keyboardType='numeric'
                                                
                                                value={values.code}
                                                selectionColor="#FFDD55" />
                                            <View style={styles.spaceVerticalVerySmall}></View>

                                            {touched.code && errors.code && (
                                                <Text style={TextStyle(theme).error}>{errors.code}</Text>
                                            )}
                                            <View style={styles.spaceVerticalVerySmall}></View>

                                            <SubmitButton
                                                onPress={handleSubmit}
                                                title="Submit" />
                                        </View>
                                    );
                                }}
                            </Formik>

                        </View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>
                        <View style={styles.spaceVertical}></View>

                    {/* </ScrollView> */}
                    </KeyboardAwareScrollView>
                </View>

            </View>

            {!isLoading && (
                <View></View>
            )}
        
        {/* <KeyboardToolbar /> */}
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
        // paddingTop: 5,
        // paddingBottom: 10,
        
        paddingHorizontal: 12,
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
        left: 4,
        zIndex: 100,  
      },
    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    fullPadding: {
        padding: moderateScale(15)
    },

    horizontalCardcontainer: {
        width: wp('92%'),
        padding: moderateScale(15),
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
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.5,
        shadowRadius: 2,
        elevation: 8

    },

    columnStyle: {
        flexDirection: 'column',
        justifyContent: 'flex-start',

    },
    sideMenuRowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start'
    },

    rowButton: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
    },

    column: {
        flexDirection: 'column', // Align items horizontally
        justifyContent: 'space-between', // Space between items
    },

    spaceDouble: {
        width: wp('3')
    },
    spaceWidth: {
        width: wp('5')
    },
    spaceVertical: {
        height: hp('3%')
    },
    spaceVerticalSmall: {
        height: hp('2%')
    },
    spaceVerticalVerySmall: {
        height: hp('1%')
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