import { View, Modal, Text, StatusBar, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import { registerValidationSchema } from '../../utils/validate';
import Loader from '../../utils/loader';
import { Formik } from 'formik';
import { depositValidationSchema } from '../../utils/validate';
import QRGoogleIconLight from '../../styles/commonSVG/google2FA/light/qrGLight';
import QRGoogleIconDark from '../../styles/commonSVG/google2FA/dark/qrGDark';
import CopyGoogleIconLight from '../../styles/commonSVG/google2FA/light/copyGLight';
import CopyGoogleIconDark from '../../styles/commonSVG/google2FA/dark/copyGDark';
import DownloadLightIcon from '../../styles/commonSVG/deposit/light/downloadLight';
import DownloadDarkIcon from '../../styles/commonSVG/deposit/dark/downloadDark';
import CopyLightIcon from '../../styles/commonSVG/deposit/light/copyLight';
import CopyDarkIcon from '../../styles/commonSVG/deposit/dark/copyDark';
import { CancelButton, SubmitButton } from '../../styles/button';
import LinearIndicator from '../../styles/linearIndicator';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function Deposit() {

    const [isCoinDropdownVisible, setIsCoinDropdownVisible] = useState(false);
    const [isNetworkDropdownVisible, setIsNetworkDropdownVisible] = useState(false);

    const currencyOptions = [
        { label: 'BTC', value: 'btc' },
        { label: 'ETH', value: 'ETH' },
    ];

    const networkOptions = [
        { label: 'BTC', value: 'btc' },
        { label: 'ETH', value: 'eth' },
        { label: 'ERC20', value: 'ERC20' },
        { label: 'BEP20', value: 'BEP20' },
    ];

    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);

    const handleCrytoCurrencyDropdownToggle = () => {
        setIsCoinDropdownVisible(!isCoinDropdownVisible);
    };

    const handleNetworkDropdownToggle = () => {
        setIsNetworkDropdownVisible(!isNetworkDropdownVisible);
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />

            <View style={styles.fullPadding}>
                <View style={styles.header}>

                    <TouchableOpacity
                        onPress={() => navigation.goBack()}

                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>

                    <View style={{ paddingLeft: 120, justifyContent: 'center' }}>
                        <Text style={TextStyle(theme).title}>Deposit</Text>
                    </View>
                </View>
                <View style={styles.spaceVerticalSmall}></View>
                <ScrollView showsVerticalScrollIndicator={false} >
                    <View style={styles.form}>
                        <Formik
                            initialValues={{
                                coinType: '',
                                network: ''

                            }}
                            validationSchema={depositValidationSchema}
                            onSubmit={(values, { resetForm }) =>
                                handleRegister(values, resetForm, setIsLoading, navigation) // Pass setIsLoading to handle the loading state
                            }
                        >
                            {({ handleChange, handleBlur, handleSubmit, setFieldValue, values, errors, touched }) => {
                                return (
                                    <View style={styles.form}>

                                        <Text style={TextStyle(theme).startText}>Select Crypto/Currency Type</Text>
                                        <View style={styles.spaceVerticalSmall}></View>

                                        <TouchableOpacity
                                            style={styles.dropdown(theme)}
                                            onPress={handleCrytoCurrencyDropdownToggle}
                                        >
                                            <Text style={TextStyle(theme).dropdownText}>
                                                {values.coinType
                                                    ? currencyOptions.find((opt) => opt.value === values.coinType)?.label
                                                    : 'Select Crypto/Currency'}
                                            </Text>
                                        </TouchableOpacity>
                                        {touched.coinType && errors.coinType && (
                                            <Text style={TextStyle(theme).error}>{errors.coinType}</Text>
                                        )}

                                        <Modal
                                            visible={isCoinDropdownVisible}
                                            transparent
                                            animationType="fade"
                                        >
                                            <TouchableOpacity
                                                style={styles.modalOverlay}
                                                onPress={handleCrytoCurrencyDropdownToggle}
                                            >
                                                <View style={styles.modalContent}>
                                                    <FlatList
                                                        data={currencyOptions}
                                                        keyExtractor={(item) => item.value}
                                                        renderItem={({ item }) => (
                                                            <TouchableOpacity
                                                                style={styles.modalItem}
                                                                onPress={() => {
                                                                    setFieldValue('coinType', item.value);
                                                                    handleCrytoCurrencyDropdownToggle();
                                                                }}
                                                            >
                                                                <Text style={styles.modalText}>{item.label}</Text>
                                                            </TouchableOpacity>
                                                        )}
                                                    />
                                                </View>
                                            </TouchableOpacity>
                                        </Modal>

                                        <Text style={TextStyle(theme).startText}>Select Network</Text>
                                        <View style={styles.spaceVerticalSmall}></View>

                                        <TouchableOpacity
                                            style={styles.dropdown(theme)}
                                            onPress={handleNetworkDropdownToggle}
                                        >
                                            <Text style={TextStyle(theme).dropdownText}>
                                                {values.network
                                                    ? networkOptions.find((opt) => opt.value === values.network)?.label
                                                    : 'Select Network'}
                                            </Text>
                                        </TouchableOpacity>
                                        {touched.network && errors.network && (
                                            <Text style={TextStyle(theme).error}>{errors.network}</Text>
                                        )}

                                        <Modal
                                            visible={isNetworkDropdownVisible}
                                            transparent
                                            animationType="fade"
                                        >
                                            <TouchableOpacity
                                                style={styles.modalOverlay}
                                                onPress={handleNetworkDropdownToggle}
                                            >
                                                <View style={styles.modalContent}>
                                                    <FlatList
                                                        data={networkOptions}
                                                        keyExtractor={(item) => item.value}
                                                        renderItem={({ item }) => (
                                                            <TouchableOpacity
                                                                style={styles.modalItem}
                                                                onPress={() => {
                                                                    setFieldValue('network', item.value);
                                                                    handleNetworkDropdownToggle();
                                                                }}
                                                            >
                                                                <Text style={styles.modalText}>{item.label}</Text>
                                                            </TouchableOpacity>
                                                        )}
                                                    />
                                                </View>
                                            </TouchableOpacity>
                                        </Modal>

                                        <Text style={TextStyle(theme).startText}>Wallet Address</Text>
                                        <View style={styles.spaceVerticalSmall}></View>

                                        <View style={[styles.dividerContainer, {
                                            color: theme.text.inputText,
                                            borderColor: theme.contentBox,
                                            backgroundColor: theme.inputBox,
                                        }]}>
                                            <TextInput
                                                style={TextStyle(theme).address}
                                                onChangeText={handleChange('email')}
                                                onBlur={handleBlur('email')}
                                                value={values.email}
                                                selectionColor="#ffdd55"
                                            />
                                            {touched.email && errors.email && (
                                                <Text style={TextStyle(theme).error}>{errors.email}</Text>
                                            )}
                                            <View style={[styles.dividerVertical, { backgroundColor: isLightTheme ? '#CDCDCD' : '#444444', }]}></View>
                                            <View style={{ justifyContent: 'center', paddingLeft: 13 }}>
                                                <TouchableOpacity>
                                                    <Text style={TextStyle(theme).startText}>Copy</Text>
                                                </TouchableOpacity>
                                            </View>

                                        </View>

                                        <View style={styles.spaceVerticalSmall}></View>

                                        <View style={[styles.row, { justifyContent: 'flex-start' }]}>
                                            {isLightTheme ? <QRGoogleIconLight /> : <QRGoogleIconDark />}
                                            <View style={styles.spaceDouble}></View>
                                            <View style={styles.spaceDouble}></View>

                                            <View style={[styles.columnStyle, { justifyContent: 'center', alignItems: 'center' }]}>
                                                <TouchableOpacity>
                                                    {isLightTheme ? <CopyLightIcon /> : <CopyDarkIcon />}
                                                </TouchableOpacity>
                                                <View style={styles.spaceVerticalVerySmall}></View>
                                                <Text style={TextStyle(theme).deposit}>Copy</Text>
                                            </View>
                                            <View style={styles.spaceDouble}></View>
                                            <View style={[styles.columnStyle, { justifyContent: 'center', alignItems: 'center' }]}>
                                                <TouchableOpacity>
                                                    {isLightTheme ? <DownloadLightIcon /> : <DownloadDarkIcon />}
                                                </TouchableOpacity>
                                                <View style={styles.spaceVerticalVerySmall}></View>
                                                <Text style={TextStyle(theme).deposit}>Download</Text>
                                            </View>
                                        </View>
                                        <View style={styles.spaceVerticalSmall}></View>

                                        <View style={[styles.row, { justifyContent: 'space-between' }]}>
                                            <View style={[styles.columnStyle, { justifyContent: 'flex-start', alignItems: 'flex-start' }]}>
                                                <Text style={TextStyle(theme).startText}>Minimum Deposit Limit</Text>
                                                <View style={styles.spaceBwText}></View>
                                                <Text style={TextStyle(theme).deposit}>0.0000600 BTC</Text>
                                            </View>
                                            <View style={[styles.columnStyle, { justifyContent: 'flex-start', alignItems: 'flex-end' }]}>

                                                <Text style={TextStyle(theme).startText}>Deposit Fee</Text>
                                                <View style={styles.spaceBwText}></View>
                                                <Text style={TextStyle(theme).deposit}>0.0000500 BTC</Text>
                                            </View>
                                        </View>
                                        <View style={styles.spaceVerticalSmall}></View>
                                        <View style={[styles.row, { justifyContent: 'center', alignItems: 'center' }]}>
                                            <Text style={TextStyle(theme).depositNote}>Note : Deposit may take from a few minutes to over 30 minutes.</Text>
                                        </View>
                                        <View style={styles.spaceVerticalSmall}></View>
                                        <View style={styles.rowButton}>

                                            <CancelButton
                                                onPress={handleSubmit}
                                                title="Cancel" />
                                            <View style={styles.space} />
                                            <View style={styles.space} />

                                            <SubmitButton
                                                onPress={handleSubmit}
                                                title="Submit" />
                                        </View>

                                    </View>

                                );
                            }}
                        </Formik>
                    </View>

                </ScrollView>
            </View>
            {!isLoading && (
                <View></View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    rowButton: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    dividerVertical: {
        width: 1, // Thin line
        height: '100%', // Full height of the parent container
        marginHorizontal: 10, // Add space around the divider
    },
    dividerContainer: {
        flexDirection: 'row',
        width: '100%',
        height: 45,
        fontFamily: 'DMSans-Bold',

        borderWidth: 1,
        borderRadius: 8,
        marginBottom: 16,
        fontSize: 18,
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
    dropdown: (theme) => ({
        height: 50,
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