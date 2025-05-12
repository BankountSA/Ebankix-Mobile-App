import { View, Text, StatusBar, SafeAreaView, TouchableOpacity, StyleSheet, Dimensions, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import { Formik } from 'formik';
import { ChangePasswordValidationSchema } from '../../../utils/validate';
import EyeIcon from '../../../styles/commonSVG/login/eye';
import EyeOffIcon from '../../../styles/commonSVG/login/eyeOff';
import TestMenu from '../../../styles/info';
import { CancelButton, SubmitButton } from '../../../styles/button';
import { handleChangePassword } from './changePasswordController';
import ToastNotification from '../../../utils/toast/toastNotification';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;


export default function ChangePassword() {


    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);



    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isCurrentPasswordVisible, setIsCurrentPasswordVisible] = useState(false);
    const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);


    const toastRef = useRef(null);

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, [navigation]);


    const togglePasswordVisibility = () => {
        setIsPasswordVisible(!isPasswordVisible);
    };

    const toggleCurrentPasswordVisibility = () => {
        setIsCurrentPasswordVisible(!isCurrentPasswordVisible);
    };

    const toggleConfirmPasswordVisibility = () => {
        setIsConfirmPasswordVisible(!isConfirmPasswordVisible);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />

            <ToastNotification ref={toastRef} />


            <View style={styles.spaceVerticalSmall}></View>
            <ScrollView>
                <View style={styles.form}>
                    <Formik
                        initialValues={{
                            current_password: '',
                            password: '',
                            confirm_password: '',


                        }}
                        validationSchema={ChangePasswordValidationSchema}
                        onSubmit={(values, { resetForm }) =>
                            handleChangePassword(values, resetForm, setIsLoading, toastRef)
                        }
                    >
                        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => {
                            return (
                                <View style={styles.form}>

                                    <Text style={TextStyle(theme).startText}>Current Password</Text>
                                    <View style={styles.spaceVerticalVerySmall} />

                                    <View style={styles.passwordContainer}>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            secureTextEntry={!isCurrentPasswordVisible}
                                            onChangeText={handleChange('current_password')}
                                            onBlur={handleBlur('current_password')}
                                            value={values.current_password}
                                            selectionColor="#ffdd55" />
                                        <TouchableOpacity
                                            onPress={toggleCurrentPasswordVisibility}
                                            style={styles.eyeIcon}
                                        >
                                            {isCurrentPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
                                        </TouchableOpacity>
                                    </View>
                                    {touched.current_password && errors.current_password && (
                                        <Text style={TextStyle(theme).error}>{errors.current_password}</Text>
                                    )}

                                    <Text style={TextStyle(theme).startText}>New Password</Text>
                                    <View style={styles.spaceVerticalVerySmall} />

                                    <View style={styles.passwordContainer}>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            secureTextEntry={!isPasswordVisible}
                                            onChangeText={handleChange('password')}
                                            onBlur={handleBlur('password')}
                                            value={values.password}
                                            selectionColor="#ffdd55" />
                                        <TouchableOpacity
                                            onPress={togglePasswordVisibility}
                                            style={styles.eyeIcon}
                                        >
                                            {isPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
                                        </TouchableOpacity>
                                    </View>
                                    {touched.password && errors.password && (
                                        <Text style={TextStyle(theme).error}>{errors.password}</Text>
                                    )}

                                    <Text style={TextStyle(theme).startText}>Confirm New Password</Text>
                                    <View style={styles.spaceVerticalVerySmall} />


                                    <View style={styles.passwordContainer}>
                                        <TextInput
                                            style={TextStyle(theme).input}
                                            secureTextEntry={!isConfirmPasswordVisible}
                                            onChangeText={handleChange('confirm_password')}
                                            onBlur={handleBlur('confirm_password')}
                                            value={values.confirm_password}
                                            selectionColor="#ffdd55" />
                                        <TouchableOpacity
                                            onPress={toggleConfirmPasswordVisibility}
                                            style={styles.eyeIcon}
                                        >
                                            {isConfirmPasswordVisible ? <EyeIcon /> : <EyeOffIcon />}
                                        </TouchableOpacity>
                                    </View>
                                    {touched.confirm_password && errors.confirm_password && (
                                        <Text style={TextStyle(theme).error}>{errors.confirm_password}</Text>
                                    )}

                                    <View style={{ justifyContent: 'center', alignItems: 'center' }}>




                                        <SubmitButton
                                            onPress={handleSubmit}
                                            title="Submit" />

                                    </View>
                                    <View style={styles.spaceVertical} />


                                </View>
                            );
                        }}
                    </Formik>
                    <View style={[styles.row, { justifyContent: 'center', alignItems: 'center' }]}>
                        <Text style={TextStyle(theme).depositNote}>Note : Password must contain at least: 8 characters, One lowercase letter (a-z),One uppercase letter (A-Z), One special character (!, @, #, $, %, ^, &), No spaces
                        </Text>
                    </View>
                </View>
            </ScrollView>
            {
                !isLoading && (
                    <View></View>
                )
            }
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    eyeIcon: {
        position: 'absolute',
        right: 20,
        top: 12,
        width: 20,
        height: 20,
        resizeMode: 'contain',
    },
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
    endColumn: {
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',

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


    rowButton: {
        flexDirection: 'row',
        justifyContent: 'center'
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
    column: {
        flexDirection: 'column', // Align items horizontally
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
    spaceVerticalVerySmall: {
        height: 6
    },
    spaceBwText: {
        height: 5
    },
    sideMenuRowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start'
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