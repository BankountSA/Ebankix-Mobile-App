import { View, Text, StatusBar, SafeAreaView, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import { useFocusEffect } from '@react-navigation/native';
import { Platform } from 'react-native';

import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { useNavigation } from '@react-navigation/native';
import GoogleIconLight from '../../styles/commonSVG/security/securityLight/googleIconDark';
import GoogleIconDark from '../../styles/commonSVG/security/securityDark/googleIconDark';
import EmailIconLight from '../../styles/commonSVG/security/securityLight/emailIconLight';
import EmailIconDark from '../../styles/commonSVG/security/securityDark/emailIconDark';
import KycIconLight from '../../styles/commonSVG/security/securityLight/kycIconDark';
import KycIconDark from '../../styles/commonSVG/security/securityDark/kycIconDark';
import QuestionIconDark from '../../styles/commonSVG/security/securityDark/questionIconDark';
import QuestionIconLight from '../../styles/commonSVG/security/securityLight/questionIconDark';
import { getUserData } from '../../utils/storage';
import { handleDisableEmail2FA, handleDisableGoogle2FA, handleEmailSendOTP } from './securityController';
import ToastNotification from '../../utils/toast/toastNotification';
import ActivityIconLight from '../../styles/commonSVG/security/securityLight/activityIconLight';
import ActivityIconDark from '../../styles/commonSVG/security/securityDark/activityIconDark';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import * as Animatable from 'react-native-animatable';
import FingerprintIconLight from '../../styles/commonSVG/security/securityLight/fingerprintIconLight';
import { handleDisableBiometric, handleEnableBiometric } from '../biometric/biometricEnableController';
import Loader from '../../utils/loader';
import FingerprintIconDark from '../../styles/commonSVG/security/securityDark/fingerprintIconDark';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;


export default function Security() {


    const [currentTab, setCurrentTab] = useState('Home');
    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const [bounceValueKYC] = useState(new Animated.Value(1));
    const [bounceValueEmail] = useState(new Animated.Value(1));
    const [bounceValueGoogle] = useState(new Animated.Value(1));
    const [bounceValueGoogleDisable] = useState(new Animated.Value(1));
    const [bounceValueEmailDisable] = useState(new Animated.Value(1));
    const [bounceValueBiometricEnable] = useState(new Animated.Value(1));
    const [bounceValueBiometricDisable] = useState(new Animated.Value(1));
    const [bounceValueQuestion] = useState(new Animated.Value(1));
    const [bounceValueActivity] = useState(new Animated.Value(1));
    const [userData, setUserData] = useState({ email: '', twoFA: '', biometricStatus: '' });
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);


    useFocusEffect(
        React.useCallback(() => {
            const fetchData = async () => {
                const data = await getUserData();
                if (data) {
                    setUserData(data);
                    console.log('Security Screen Updated userData:', data);
                }
            };

            fetchData();
        }, [])
    );



    const bounceAndNavigateKyc = () => {
        navigation.navigate('KYC');
        Animated.sequence([
            Animated.spring(bounceValueKYC, {
                toValue: 0.9, // Scale up
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueKYC, {
                toValue: 1, // Return to normal size
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start(() => {
        });
    };


    const bounceAndNavigateEmail = async () => {
        if (!userData || !userData.email) {
            console.log('User data is not available');
            return;
        }
        Animated.sequence([
            Animated.spring(bounceValueEmail, {
                toValue: 0.9, // Scale up
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueEmail, {
                toValue: 1, // Return to normal size
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start();

        await handleEmailSendOTP(navigation, toastRef, userData.email);



    };

    const bounceAndNavigateGoogle = () => {
        navigation.navigate('GoogleAuth2FA');
        Animated.sequence([
            Animated.spring(bounceValueGoogle, {
                toValue: 0.9, // Scale up
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueGoogle, {
                toValue: 1, // Return to normal size
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start();


    };

    const bounceAndNavigateQuestion = () => {
        navigation.navigate('SecurityQuestion');
        Animated.sequence([
            Animated.spring(bounceValueQuestion, {
                toValue: 0.9,
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueQuestion, {
                toValue: 1,
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start(() => {

        });
    };

    const bounceAndNavigateActivity = () => {
        navigation.navigate('ActivityLog');
        Animated.sequence([
            Animated.spring(bounceValueActivity, {
                toValue: 0.9,
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueActivity, {
                toValue: 1,
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start(() => {

        });
    };

    const bounceAndNavigateGoogleDisable = async () => {
        if (!userData || !userData.twoFA) {
            console.log('User data is not available');
            return;
        }
        Animated.sequence([
            Animated.spring(bounceValueGoogleDisable, {
                toValue: 0.9,
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueGoogleDisable, {
                toValue: 1,
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start();
        console.log(userData.twoFA);
        await handleDisableGoogle2FA(navigation, toastRef, userData.twoFA);



    };



    const bounceAndNavigateBiometricEnable = async () => {
        if (!userData || !userData.biometricStatus) {
            console.log('User data is not available');
            return;
        }
        Animated.sequence([
            Animated.spring(bounceValueBiometricEnable, {
                toValue: 0.9, // Scale up
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueBiometricEnable, {
                toValue: 1, // Return to normal size
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start();

        await handleEnableBiometric( {type: 'fingerprint'}, setIsLoading, toastRef, navigation );

    };

    const bounceAndNavigateBiometricDisable = async () => {
        if (!userData || !userData.biometricStatus) {
            console.log('User data is not available');
            return;
        }
        Animated.sequence([
            Animated.spring(bounceValueBiometricDisable, {
                toValue: 0.9,
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueBiometricDisable, {
                toValue: 1,
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start();

        await handleDisableBiometric( {type: 'fingerprint'}, setIsLoading, toastRef, navigation );

    };

    const bounceAndNavigateEmailDisable = async () => {
        if (!userData || !userData.twoFA) {
            console.log('User data is not available');
            return;
        }
        Animated.sequence([
            Animated.spring(bounceValueEmailDisable, {
                toValue: 0.9, // Scale up
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
            Animated.spring(bounceValueEmailDisable, {
                toValue: 1, // Return to normal size
                friction: 2,
                tension: 150,
                useNativeDriver: true,
            }),
        ]).start();

        if (userData.twoFA === 'email') {
            await handleDisableEmail2FA(navigation, toastRef, userData.twoFA);
        }
        else {
            console.log("some error");
        }

    };


    const toastRef = useRef(null);

    const handleBackToMainPage = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'MainPage', params: { tab: '0' } }],
        });
    };

    useEffect(() => {
        const backAction = () => {
            handleBackToMainPage();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, []);


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <ToastNotification ref={toastRef} />
            <Loader visible={isLoading} />

            <View style={styles.fullPadding}>
                <View style={styles.SecurityHeader}>
                    <TouchableOpacity
                        onPress={() => handleBackToMainPage()}
                        style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>Security Settings</Text>
                </View>

                <View style={styles.spaceVerticalSmall}></View>

                <ScrollView showsVerticalScrollIndicator={false}>

                    <View style={{ flex: 1 }}>

                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={200}
                            style={[
                                styles.horizontalCardcontainer,
                                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                            ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />

                                <View>
                                    <Text style={TextStyle(theme).SideHeadingText}>Two-Factor Authentication (2FA)
                                    </Text>
                                </View>
                            </View>

                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                            <View style={styles.rowStyle}>
                                <Text style={TextStyle(theme).startText}>Two-factor authentication is an enhanced security measure. Once enabled, you will be required to give two types of identification when you log into.
                                </Text>
                            </View>

                            <View style={styles.spaceVerticalSmall} />

                            <View style={styles.rowStyle}>
                                {isLightTheme ? <GoogleIconLight /> : <GoogleIconDark />}
                                <View style={styles.columnStyle}>
                                    <View style={{ width: wp('50%') }}>
                                        <Text style={TextStyle(theme).endboldText}>Google Authenticator</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).startText}>Used to verify account logins, withdrawals etc.</Text>
                                    </View>
                                </View>
                                {userData.twoFA === 'email' ? (
                                    <TouchableOpacity activeOpacity={0.7}>
                                        <Animated.View style={{ transform: [{ scale: bounceValueGoogle }] }}>
                                            <View style={[styles.statusBgNone, { backgroundColor: theme.contentBox, borderColor: theme.contentBox }]}>
                                                <Text style={TextStyle(theme).statusTextNone}>Enable</Text>
                                            </View>
                                        </Animated.View>
                                    </TouchableOpacity>
                                ) : userData.twoFA === 'google' ? (
                                    <TouchableOpacity onPress={() => bounceAndNavigateGoogleDisable()} activeOpacity={0.7}>
                                        <Animated.View style={{ transform: [{ scale: bounceValueGoogleDisable }] }}>
                                            <View style={styles.statusBgDisable}>
                                                <Text style={TextStyle(theme).statusText}>Disable</Text>
                                            </View>
                                        </Animated.View>
                                    </TouchableOpacity>
                                ) : (
                                    <TouchableOpacity onPress={() => bounceAndNavigateGoogle()} activeOpacity={0.7}>
                                        <Animated.View style={{ transform: [{ scale: bounceValueGoogle }] }}>
                                            <View style={styles.statusBg}>
                                                <Text style={TextStyle(theme).greenStatus}>Enable</Text>
                                            </View>
                                        </Animated.View>
                                    </TouchableOpacity>
                                )}
                            </View>

                            <View style={styles.spaceVerticalSmall} />

                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                            <View style={styles.rowStyle}>
                                {isLightTheme ? <EmailIconLight /> : <EmailIconDark />}
                                <View style={styles.columnStyle}>
                                    <View style={{ width: wp('50%') }}>
                                        <Text style={TextStyle(theme).endboldText}>Email Verification</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).startText}>Send 2FA code via Email</Text>
                                    </View>
                                </View>
                                {userData.twoFA === 'google' ? (
                                    <TouchableOpacity activeOpacity={0.7}>
                                        <Animated.View style={{ transform: [{ scale: bounceValueEmail }] }}>
                                            <View style={[styles.statusBgNone, { backgroundColor: theme.contentBox, borderColor: theme.contentBox }]}>
                                                <Text style={TextStyle(theme).statusTextNone}>Enable</Text>
                                            </View>
                                        </Animated.View>
                                    </TouchableOpacity>
                                ) : userData.twoFA === 'email' ? (
                                    <TouchableOpacity onPress={() => bounceAndNavigateEmailDisable()} activeOpacity={0.7}>
                                        <Animated.View style={{ transform: [{ scale: bounceValueEmailDisable }] }}>
                                            <View style={styles.statusBgDisable}>
                                                <Text style={TextStyle(theme).statusText}>Disable</Text>
                                            </View>
                                        </Animated.View>
                                    </TouchableOpacity>
                                ) : (
                                    <TouchableOpacity onPress={() => bounceAndNavigateEmail()} activeOpacity={0.7}>
                                        <Animated.View style={{ transform: [{ scale: bounceValueEmail }] }}>
                                            <View style={styles.statusBg}>
                                                <Text style={TextStyle(theme).greenStatus}>Enable</Text>
                                            </View>
                                        </Animated.View>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </Animatable.View>
                        <View style={styles.spaceVerticalSmall} />
                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={400}
                            style={[
                                styles.horizontalCardcontainer,
                                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                            ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />
                                <View>
                                    <Text style={TextStyle(theme).SideHeadingText}>Identity Verification</Text>
                                </View>
                            </View>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            <View style={styles.rowStyle}>
                                <Text style={TextStyle(theme).startText}>Identity Verification is an enhanced security measure. Once enabled, you will be required to give two types of identification when you log into.</Text>
                            </View>
                            <View style={styles.spaceVerticalSmall} />
                            <View style={styles.rowStyle}>
                                {isLightTheme ? <KycIconLight /> : <KycIconDark />}
                                <View style={styles.columnStyle}>
                                    <View style={{ width: wp('50%') }}>
                                        <Text style={TextStyle(theme).endboldText}>KYC Verification</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).startText}>View login and security activity history.</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    onPress={() => bounceAndNavigateKyc()}
                                    activeOpacity={0.7}
                                >
                                    <Animated.View
                                        style={[styles.actionBg, { transform: [{ scale: bounceValueKYC }] }]}
                                    >
                                        <Text style={TextStyle(theme).viewButtonText}>View</Text>
                                    </Animated.View>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.spaceVerticalSmall} />
                        </Animatable.View>

                        <View style={styles.spaceVerticalSmall} />
                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={600}

                            style={[
                                styles.horizontalCardcontainer,
                                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                            ]}>
                            <View style={styles.sideMenuRowStyle}>
                                <View style={styles.spaceVerticalSmall} />

                                <View>
                                    <Text style={TextStyle(theme).SideHeadingText}>Advanced Settings</Text>
                                </View>
                            </View>

                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                            <View style={styles.spaceVerticalSmall} />
                            <View style={styles.rowStyle}>
                                {isLightTheme ? <QuestionIconLight /> : <QuestionIconDark />}
                                <View style={styles.columnStyle}>
                                    <View style={{ width: wp('45%') }}>
                                        <Text style={TextStyle(theme).endboldText}>Security Question</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).startText}>Update security questions</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    onPress={() => bounceAndNavigateQuestion()}
                                    activeOpacity={0.7}
                                >
                                    <Animated.View
                                        style={[styles.actionBg, { transform: [{ scale: bounceValueQuestion }] }]}
                                    >
                                        <Text style={TextStyle(theme).viewButtonText}>Update</Text>
                                    </Animated.View>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.spaceVerticalSmall} />

                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />



                            <View style={styles.spaceVerticalSmall} />
                            <View style={styles.rowStyle}>
                                {isLightTheme ? <ActivityIconLight /> : <ActivityIconDark />}
                                <View style={styles.columnStyle}>
                                    <View style={{ width: wp('50%') }}>
                                        <Text style={TextStyle(theme).endboldText}>Account Activities</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).startText}>View login and security activity history</Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    onPress={() => bounceAndNavigateActivity()}
                                    activeOpacity={0.7}
                                >
                                    <Animated.View
                                        style={[styles.actionBg, { transform: [{ scale: bounceValueActivity }] }]}
                                    >
                                        <Text style={TextStyle(theme).viewButtonText}>View</Text>
                                    </Animated.View>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                            <View style={styles.rowStyle}>
                                {isLightTheme ? <FingerprintIconLight /> : <FingerprintIconDark />}
                                <View style={styles.columnStyle}>
                                    <View style={{ width: wp('50%') }}>
                                        <Text style={TextStyle(theme).endboldText}>Biometric Authentication</Text>
                                        <View style={styles.spaceBwText} />
                                        <Text style={TextStyle(theme).startText}>Once Locked, you may unlock using the following authentication methods</Text>
                                    </View>
                                </View>
                                {userData.biometricStatus === '1' ? (
                                    <TouchableOpacity onPress={() => bounceAndNavigateBiometricDisable()} activeOpacity={0.7}>
                                        <Animated.View style={{ transform: [{ scale: bounceValueBiometricDisable }] }}>
                                            <View style={styles.statusBgDisable}>
                                                <Text style={TextStyle(theme).statusText}>Disable</Text>
                                            </View>
                                        </Animated.View>
                                    </TouchableOpacity>
                                ) : (
                                    <TouchableOpacity onPress={() => bounceAndNavigateBiometricEnable()} activeOpacity={0.7}>
                                        <Animated.View style={{ transform: [{ scale: bounceValueBiometricEnable }] }}>
                                            <View style={styles.statusBg}>
                                                <Text style={TextStyle(theme).greenStatus}>Enable</Text>
                                            </View>
                                        </Animated.View>
                                    </TouchableOpacity>
                                )}
                            </View>
                            <View style={styles.spaceVerticalSmall} />
                        </Animatable.View>
                        <View style={styles.spaceVertical} />
                    </View>
                    <View style={styles.spaceVertical}></View>
                    <View style={styles.spaceVertical}></View>

                </ScrollView>
            </View>

        </SafeAreaView>
    );
}



const styles = StyleSheet.create({

    SecurityHeader: {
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
        borderWidth: 1,

    },
    statusBgNone: {

        borderRadius: 5,
        paddingLeft: 10,
        paddingEnd: 10,
        paddingTop: 2,
        paddingBottom: 2,
        borderWidth: 1,

    },
    statusBgDisable: {
        backgroundColor: '#FF7F7F',
        borderColor: '#f00a1d',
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

    },
    sideMenuRowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start'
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
    spaceDouble: {
        width: 40
    },
    spaceVertical: {
        height: 25
    },
    spaceVerticalSmall: {
        height: 12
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

        width: screenWidth,
        justifyContent: 'center',
        paddingStart: 30,
        paddingBottom: 15,

    },
    walletStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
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