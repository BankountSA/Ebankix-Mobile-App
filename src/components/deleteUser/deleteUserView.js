import { View, Text, Modal, StatusBar, Easing, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { useFocusEffect, useNavigation } from '@react-navigation/native'; // Import navigation
import { CancelButton, DeleteButton, SubmitButton } from '../../styles/button';
import Loader from '../../utils/loader';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';

import ToastNotification from '../../utils/toast/toastNotification';
import * as Animatable from 'react-native-animatable';
import SelectIconLight from '../../styles/commonSVG/reqNewAcc/selectIcon';
import SelectIconDark from '../../styles/commonSVG/reqNewAcc/dark/selectIconDark';
import DeselectIconDark from '../../styles/commonSVG/reqNewAcc/dark/deSelectIconDark';
import DeselectIconLight from '../../styles/commonSVG/reqNewAcc/deSelectIcon';
import CheckIcon from '../../styles/commonSVG/register/check';
import UncheckIcon from '../../styles/commonSVG/register/uncheck';
import DarkCheckIcon from '../../styles/commonSVG/register/darkCheck';
import { getUserData } from '../../utils/storage';
import { handleDeleteUser, handleDeleteUserOTP } from './deleteUserController';
import { Formik } from 'formik';
import { login2FAValidationSchema } from '../../utils/validate';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function DeleteUser() {

    const [agreeTerms, setAgreeTerms] = useState(false);

    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);
    const [selectedReason, setSelectedReason] = useState(null);
    const [selectedReasonText, setSelectedReasonText] = useState('');
    const [otpConfirm, setOtpConfirm] = useState(false);
    const [slideAnim] = useState(new Animated.Value(-300)); // Drawer animation

    const toastRef = useRef(null);

    useFocusEffect(
        useCallback(() => {
            const fetchData = async () => {
                const data = await getUserData();
                if (data) {
                    setData(data);
                }
            };

            fetchData();
        }, [])
    );

  useEffect(() => {
    if (otpConfirm) {
      Animated.timing(slideAnim, {
        toValue: 0, // Move the bottom sheet to visible position
        duration: 300,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 300, // Move it off-screen
        duration: 300,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }).start();
    }
  }, [otpConfirm]);

    const bulletPoints = [
        'All trading capacities and login for your account will be disabled.',
        'All API Keys for your account will be deleted.',
        'All pending withdrawals will be cancelled.',
        'All open orders will be cancelled.',
    ];

    const bulletPointTwo = [
        '1. Account cannot be merged after deletion.',
        '2. Make sure you delete the deposit address of this account from your wallets to avoid assets losses.',
        '3. Make sure you have withdrawn all your assets. Otherwise, you will be deemed to have abandoned all remaining assets in your account. Tradyex is not liable for any assets that you fail to withdraw and lose due to account deletion and you will not be able to claim any type of compensation from Tradyex for such assets.'
    ];

    const reasons = [
        'All trading capacities and login for your account will be disabled.',
        'There is suspicious account activity. I would like to disable login for the account.',
        'I have another account already, so I want to delete this account.',
        "I don't want to use eBankix anymore.",
        'Others',
    ];

    const codeMessage = 'Email Verification';

    const codeMessageSecond = `Enter the verification code sent to your ${data.email} to confirm \n account deletion`;

    const codeText = `Verification Code`;

    const handleSelect = (index) => {
        const reason = reasons[index];
        setSelectedReason(index);
        setSelectedReasonText(reason);
    };

    const BulletPointItem = ({ item }) => (
        <View style={styles.bulletItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={TextStyle(theme).hint}>{item}</Text>
        </View>
    );

    const BulletPointTwoItem = ({ item }) => (
        <View style={styles.bulletItem}>
            <Text style={TextStyle(theme).hint}>{item}</Text>
        </View>
    );
    useEffect(() => {
        console.log("Toast Ref:", toastRef.current);
    }, []);

    useEffect(() => {
        console.log('Updated selectedReason:', selectedReason);
    }, [selectedReason]);

    useEffect(() => {
        console.log('Updated selectedReasontext:', selectedReasonText);
    }, [selectedReasonText]);

    // useEffect(() => {
    //     handleToSendQuestionList(setData, setIsLoading, toastRef);
    // }, []);

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, [navigation]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <ToastNotification ref={toastRef} />

            <Loader visible={isLoading} />

            <View style={styles.fullPadding}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.reset({
                            index: 0,
                            routes: [{ name: 'Security' }],
                        })}
                        style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>Delete Account</Text>
                </View>
                <View style={styles.spaceVerticalSmall}></View>

                <ScrollView showsVerticalScrollIndicator={false} >

                    <View style={{ flex: 1 }}>

                        <View style={styles.spaceVerticalSmall}></View>

                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={600}

                            style={[
                                styles.horizontalCardcontainer,
                                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                            ]}>
                            <Text style={TextStyle(theme).sideText}>By Continuing, you confirm that you have read and agree to the following. After deleting your account.</Text>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                            <FlatList
                                data={bulletPoints}
                                renderItem={({ item }) => <BulletPointItem item={item} />}
                                keyExtractor={(item, index) => index.toString()}
                                scrollEnabled={false}
                            />
                        </Animatable.View>
                        <View style={styles.spaceVerticalSmall}></View>
                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={600}

                            style={[
                                styles.horizontalCardcontainer,
                                { backgroundColor: isLightTheme ? '#FFF7D9' : '#2B250E' },
                            ]}>
                            <FlatList
                                data={bulletPointTwo}
                                renderItem={({ item }) => <BulletPointTwoItem item={item} />}
                                keyExtractor={(item, index) => index.toString()}
                                scrollEnabled={false}
                            />
                        </Animatable.View>

                        <View style={styles.spaceVerticalSmall}></View>
                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={600}

                            style={[
                                styles.horizontalCardcontainer,
                                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                            ]}>
                            <Text style={TextStyle(theme).sideText}>Please select your reason for delete your account:</Text>
                            <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                            {reasons.map((reason, index) => {
                                const isSelected = selectedReason === index;
                                const Icon = isSelected
                                    ? isLightTheme
                                        ? <SelectIconLight />
                                        : <SelectIconDark />
                                    : isLightTheme
                                        ? <DeselectIconLight />
                                        : <DeselectIconDark />;

                                return (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => handleSelect(index)}
                                        style={styles.reasonRow}
                                        activeOpacity={0.8}
                                    >
                                        <View style={styles.iconContainer}>{Icon}</View>
                                        <Text style={[styles.reasonText, { color: theme.text.inputText }]}>{reason}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </Animatable.View>

                        <View style={styles.spaceVerticalSmall}></View>
                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={600} style={{ flexDirection: 'row' }}>
                            <TouchableOpacity onPress={() => setAgreeTerms(prev => !prev)}>
                                {
                                    agreeTerms
                                        ? (isLightTheme ? <CheckIcon /> : <DarkCheckIcon />)
                                        : <UncheckIcon />
                                }
                            </TouchableOpacity>

                            <View style={styles.space}></View>
                            <Text style={TextStyle(theme).hint}>I fully understand and agree to the above.</Text>
                        </Animatable.View>

                        <View style={styles.spaceVerticalSmall}></View>
                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={600}

                            style={[
                                styles.horizontalCardcontainer,
                                { backgroundColor: isLightTheme ? '#FFE4E4' : '#1C0A0A' },
                            ]}>
                            <Text style={[TextStyle(theme).hint, { color: '#BD3546',   fontWeight: '700', fontSize: wp('3%'), }]}>Please DO NOT deposit any assets to a deleted account. If you do, your funds will be lost, and we will not be able to retrieve them.</Text>

                        </Animatable.View>

                        <View style={styles.spaceVerticalSmall}></View>

                        <Animatable.View
                            animation="zoomIn"
                            duration={500}
                            delay={600}
                        >
                            <DeleteButton
                                onPress={() => {

                                    if (!agreeTerms) {
                                        toastRef.current?.show('Please, Confirm the Terms!', 'error', 400);
                                    }

                                    else if (selectedReasonText === '') {
                                        toastRef.current?.show('Please, select the Reason!', 'error', 400);
                                    }

                                    console.log("email", data.email);
                                    handleDeleteUser({ email: data.email, reason: selectedReasonText, agreeterms: agreeTerms }, setOtpConfirm, setIsLoading, toastRef);
                                }}
                                title="Delete" />
                        </Animatable.View>

                        <View style={{ height: 100 }}></View>

                    </View>

                </ScrollView>

                <Modal visible={otpConfirm} transparent={true} animationType="fade">
                    <View style={styles.overlay}>
                        <Animated.View
                            style={[
                                styles.bottomSheet,
                                { transform: [{ translateY: slideAnim }], backgroundColor: theme.background },
                            ]}
                        >
                            <Text style={TextStyle(theme).LogoutText}>
                                {codeMessage}
                            </Text>
                            <Text style={TextStyle(theme).LogoutTextTwo}>
                                {codeMessageSecond}
                            </Text>

                            <View style={styles.form}>
                                <Formik
                                    initialValues={{ code: '', email: data.email }}
                                    validationSchema={login2FAValidationSchema}
                                    onSubmit={(values) => {
                                        handleDeleteUserOTP(values, setIsLoading, setOtpConfirm, toastRef);
                                    }}
                                >
                                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                                        <View style={styles.form}>
                                            <Text style={TextStyle(theme).startText}>{codeText}</Text>
                                            <View style={styles.space} />
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('code')}
                                                onBlur={handleBlur('code')}
                                                value={values.code}
                                                selectionColor="#ffdd55"
                                                keyboardType='numeric'

                                            />
                                            {touched.code && errors.code && (
                                                <Text style={TextStyle(theme).error}>{errors.code}</Text>
                                            )}

                                            <View style={styles.rowButton}>
                                                <CancelButton
                                                    onPress={() => setOtpConfirm(false)}
                                                    title="Close"
                                                />

                                                <View style={styles.spaceBtw} />
                                                <View style={styles.spaceBtw} />

                                                <SubmitButton
                                                    onPress={() => {

                                                        handleSubmit();
                                                    }}
                                                    title="Submit"
                                                />
                                            </View>
                                        </View>
                                    )}
                                </Formik>
                            </View>
                        </Animated.View>
                    </View>
                </Modal>

            </View>
            {!isLoading && (
                <View></View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    spaceBtw: {
        width: 10,
      },
    iconContainer: {
        marginRight: 12,
        marginTop: 3,
    },


    dropdown: (theme) => ({
        height: 50,
        width: screenWidth * 0.90,
        borderColor: theme.contentBox,
        backgroundColor: theme.inputBox,
        borderWidth: 1,
        borderRadius: 5,
        justifyContent: 'center',
        paddingHorizontal: 10,
        marginBottom: 10,
        fontFamily: 'DMSans-Regular',

    }),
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

    fullPadding: {
        padding: 15,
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
        borderColor: '#fd5'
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

    rowButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingBottom: 20
    },
    rowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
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
    form: {
        paddingTop: wp('2%'),
       // paddingBottom: wp('1%'),
      },
    spaceVerticalSmall: {
        height: 12
    },
    cardContainer: {
        width: screenWidth * 0.92,
        height: 60,
        padding: 20,
        borderRadius: 10,
        borderColor: '#848484',
        borderWidth: 1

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
    reasonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,

    },
    icon: {
        marginLeft: 12,
    },
    reasonText: {
        flex: 1,
        lineHeight: 20,
        fontSize: wp('3.5%'),
        fontWeight: '600',
        textAlign:'justify',
        fontFamily: 'DMSans-Regular',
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
    },
    bottomSheet: {
        position: 'absolute',
        bottom: 0, // Ensures it stays at the bottom
        width: '100%',
        backgroundColor: 'white',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 20,
        paddingBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 10,
      },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 10,
        width: '80%',
        padding: 10,
    },
    modalItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    modalText: {
        fontSize: 15, color: '#000', fontFamily: 'DMSans-Regular',
    },
    bulletItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 8
    },
    bullet: {
        fontSize: 25,
        marginRight: 8,
        marginTop: 3,
        lineHeight: 22,
        color: '#888',
    },

});