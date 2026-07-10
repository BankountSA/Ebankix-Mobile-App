import { View, Text, StatusBar, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import { useFocusEffect, useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../utils/loader';
import BSCDarkIcon from '../../styles/commonSVG/transfer/dark/bscDark';
import BSCLightIcon from '../../styles/commonSVG/transfer/light/bscLight';
import TBALightIcon from '../../styles/commonSVG/transfer/light/tbaLight';
import TBADarkIcon from '../../styles/commonSVG/transfer/dark/tbaDark';
import NavigateIcon from '../../styles/commonSVG/transfer/navigate';
import TBULightIcon from '../../styles/commonSVG/transfer/light/tbuLight';
import TBUDarkIcon from '../../styles/commonSVG/transfer/dark/tbuDark';
import OWTLightIcon from '../../styles/commonSVG/transfer/light/owtLight';
import OWTDarkIcon from '../../styles/commonSVG/transfer/dark/owtDark';
import SEPALightIcon from '../../styles/commonSVG/transfer/light/sepaLight';
import SEPADarkIcon from '../../styles/commonSVG/transfer/dark/sepaDark';
import CFTLightIcon from '../../styles/commonSVG/transfer/light/cftLight';
import CFTDarkIcon from '../../styles/commonSVG/transfer/dark/cftDark';
import IWTLightIcon from '../../styles/commonSVG/transfer/light/iwtLight';
import IWTDarkIcon from '../../styles/commonSVG/transfer/dark/iwtDark';
import { getUserData } from '../../utils/storage';
import ToastNotification from '../../utils/toast/toastNotification';
import * as Animatable from 'react-native-animatable';
import LightMenuIcon from '../../styles/commonSVG/light/lightMenu';
import DarkMenuIcon from '../../styles/commonSVG/dark/darkMenu';
import { handleFileConfig } from './transferController';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const TransferView = ({ openDrawer = () => {} }) => {

    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); 
    const [isLoading, setIsLoading] = useState(true);
    const [isShow, setIsShow] = useState(null);
    const transferTypes = isShow?.split(',') || [];

    const toastRef = useRef(null);

    const [userData, setUserData] = useState({ kycStatus: '' });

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

    useFocusEffect(
        useCallback(() => {
            console.log("Fetching files...");
            handleFileConfig(setIsShow, setIsLoading, toastRef)
        }, [])
    );

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <ToastNotification ref={toastRef} />

            <View style={styles.fullPadding}>
                <View style={styles.header}>

                    <TouchableOpacity onPress={() => handleBackToMainPage()}
                        style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>

                    <Text style={TextStyle(theme).title}>Transfers</Text>
                    <TouchableOpacity onPress={openDrawer} style={styles.menuIcon}>
                        {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
                    </TouchableOpacity>
                </View>
                <View style={styles.spaceVerticalHalf}></View>

                {isLoading ?
                    <>
                        <Animated.View style={[styles.horizontalCardcontainer, { backgroundColor: theme.contentBox }]}>

                            <View style={styles.rowStyle}>
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                            </View>
                            <View style={styles.spaceVerticalSmall} />
                            <View style={styles.rowStyle}>
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                            </View>
                        </Animated.View>
                        <View style={styles.spaceVerticalHalf}></View>
                        <Animated.View style={[styles.horizontalCardcontainer, { backgroundColor: theme.contentBox }]}>
                            <View style={styles.rowStyle}>
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                            </View>
                            <View style={styles.spaceVerticalSmall} />
                            <View style={styles.rowStyle}>
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                        </Animated.View>
                        <View style={styles.spaceVerticalHalf}></View>
                        <Animated.View style={[styles.horizontalCardcontainer, { backgroundColor: theme.contentBox }]}>
                            <View style={styles.rowStyle}>
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                            </View>
                            <View style={styles.spaceVerticalSmall} />
                            <View style={styles.rowStyle}>
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                        </Animated.View>
                        <View style={styles.spaceVerticalHalf}></View>
                        <Animated.View style={[styles.horizontalCardcontainer, { backgroundColor: theme.contentBox }]}>
                            <View style={styles.rowStyle}>
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                            </View>
                            <View style={styles.spaceVerticalSmall} />
                            <View style={styles.rowStyle}>
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                                <ShimmerPlaceholder style={styles.shimmerBox} />
                            </View>
                            <View style={styles.spaceVerticalSmall} />

                        </Animated.View>
                    </>
                    :

                    <ScrollView>
                        {transferTypes.includes('tba') && (
                            <>
                                <TouchableOpacity onPress={() => {
                                    navigation.navigate('Transfer Between Accounts')
                                    // Number(userData.kycStatus) === 0
                                    //     ? toastRef.current?.show("Please complete KYC process before sending transfer request.", 'error', 400)
                                    //     : navigation.navigate('Transfer Between Accounts');
                                }}>
                                    <View

                                        style={[
                                            styles.horizontalCardcontainer,
                                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                        ]}
                                    >
                                        <View style={styles.sideMenuRowStyle}>
                                            <View style={{ flexDirection: 'row' }}>
                                                {isLightTheme ? <TBALightIcon /> : <TBADarkIcon />}
                                                <View style={styles.space} />
                                                <View>
                                                    <Text style={TextStyle(theme).SideHeadingText}>Transfer Between Account</Text>
                                                </View>
                                            </View>
                                            <NavigateIcon />
                                        </View>
                                    </View>
                                </TouchableOpacity>
                                <View style={styles.spaceVerticalSmall}></View>

                            </>
                        )}

                        {transferTypes.includes('tbu') && (
                            <>
                                <TouchableOpacity onPress={() => {
                                    navigation.navigate('Transfer Between Users')
                                    // Number(userData.kycStatus) === 0
                                    //     ? toastRef.current?.show("Please complete KYC process before sending transfer request.", 'error', 400)
                                    //     : navigation.navigate('Transfer Between Users');

                                }}>
                                    <View

                                        style={[
                                            styles.horizontalCardcontainer,
                                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                        ]}
                                    >
                                        <View style={styles.sideMenuRowStyle}>

                                            <View style={{ flexDirection: 'row' }}>
                                                {isLightTheme ? <TBULightIcon /> : <TBUDarkIcon />}
                                                <View style={styles.space} />
                                                <View>
                                                    <Text style={TextStyle(theme).SideHeadingText}>Transfer Between Users</Text>
                                                </View>
                                            </View>
                                            <NavigateIcon />
                                        </View>
                                    </View>
                                </TouchableOpacity>
                                <View style={styles.spaceVerticalSmall}></View>

                            </>
                        )}
                        {transferTypes.includes('owt') && (
                            <>

                                <TouchableOpacity onPress={() => {
                                    navigation.navigate('Outgoing Wire Transfer')
                                    // Number(userData.kycStatus) === 0
                                    //     ? toastRef.current?.show("Please complete KYC process before sending transfer request.", 'error', 400)
                                    //     : navigation.navigate('Outgoing Wire Transfer');

                                }}>
                                    <View
                                        style={[
                                            styles.horizontalCardcontainer,
                                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                        ]}
                                    >
                                        <View style={styles.sideMenuRowStyle}>

                                            <View style={{ flexDirection: 'row' }}>
                                                {isLightTheme ? <OWTLightIcon /> : <OWTDarkIcon />}
                                                <View style={styles.space} />
                                                <View>
                                                    <Text style={TextStyle(theme).SideHeadingText}>Outgoing Wire Transfer</Text>
                                                </View>
                                            </View>
                                            <NavigateIcon />
                                        </View>
                                    </View>
                                </TouchableOpacity>

                                <View style={styles.spaceVerticalSmall}></View>

                            </>

                        )}

                        {transferTypes.includes('sepa') && (
                        <Animatable.View
                            delay={500}
                        >
                            <TouchableOpacity onPress={() => {
                                navigation.navigate('Outgoing SEPA Transfer')
                                // Number(userData.kycStatus) === 0
                                //     ? toastRef.current?.show("Please complete KYC process before sending transfer request.", 'error', 400)
                                //     : navigation.navigate('Outgoing SEPA Transfer');

                            }}>

                                <View

                                    style={[
                                        styles.horizontalCardcontainer,
                                        { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                    ]}
                                >
                                    <View style={styles.sideMenuRowStyle}>

                                        <View style={{ flexDirection: 'row' }}>
                                            {isLightTheme ? <SEPALightIcon /> : <SEPADarkIcon />}
                                            <View style={styles.space} />
                                            <View>
                                                <Text style={TextStyle(theme).SideHeadingText}>SEPA Transfer</Text>
                                            </View>
                                        </View>
                                        <NavigateIcon />
                                    </View>
                                </View>
                            </TouchableOpacity>

                            <View style={styles.spaceVerticalSmall}></View>
                        </Animatable.View>
                        )}

                        {transferTypes.includes('cft') && (
                        <Animatable.View
                            delay={500}
                        >
                            <TouchableOpacity onPress={() => {
                                navigation.navigate('Card Funding Transfer')

                                // Number(userData.kycStatus) === 0
                                //     ? toastRef.current?.show("Please complete KYC process before sending transfer request.", 'error', 400)
                                //     : navigation.navigate('Card Funding Transfer');

                            }}>
                                <View

                                    style={[
                                        styles.horizontalCardcontainer,
                                        { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                    ]}
                                >
                                    <View style={styles.sideMenuRowStyle}>
                                        <View style={{ flexDirection: 'row' }}>
                                            {isLightTheme ? <CFTLightIcon /> : <CFTDarkIcon />}
                                            <View style={styles.space} />
                                            <View>
                                                <Text style={TextStyle(theme).SideHeadingText}>Card Funding Transfer</Text>
                                            </View>
                                        </View>
                                        <NavigateIcon />
                                    </View>
                                </View>
                            </TouchableOpacity>
                            <View style={styles.spaceVerticalSmall}></View>
                        </Animatable.View>
                        )}

                        {transferTypes.includes('bsc') && (
                        <Animatable.View
                            delay={500}
                        >
                            <TouchableOpacity onPress={() => {
                                navigation.navigate('Buy/Sell Crypto')
                                // Number(userData.kycStatus) === 0
                                //     ? toastRef.current?.show("You must complete KYC before accessing Buy/Sell Crypto page.", 'error', 400)
                                //     : navigation.navigate('Buy/Sell Crypto');

                            }}>
                                <View

                                    style={[
                                        styles.horizontalCardcontainer,
                                        { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                    ]}
                                >
                                    <View style={styles.sideMenuRowStyle}>
                                        <View style={{ flexDirection: 'row' }}>
                                            {isLightTheme ? <BSCLightIcon /> : <BSCDarkIcon />}
                                            <View style={styles.space} />
                                            <View>
                                                <Text style={TextStyle(theme).SideHeadingText}>Buy Sell Crypto</Text>
                                            </View>
                                        </View>
                                        <NavigateIcon />
                                    </View>
                                </View>
                            </TouchableOpacity>

                            <View style={styles.spaceVerticalSmall}></View>
                        </Animatable.View>
                        )}

                        {transferTypes.includes('iwt') && (
                            <>
                                <TouchableOpacity onPress={() => {
                                    navigation.navigate('Incoming Wire Transfer')
                                    // Number(userData.kycStatus) === 0
                                    //     ? toastRef.current?.show("Please complete KYC process before sending transfer request.", 'error', 400)
                                    //     : navigation.navigate('Incoming Wire Transfer');
                                }}>
                                    <View

                                        style={[
                                            styles.horizontalCardcontainer,
                                            { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                                        ]}
                                    >
                                        <View style={styles.sideMenuRowStyle}>
                                            <View style={{ flexDirection: 'row' }}>
                                                {isLightTheme ? <IWTLightIcon /> : <IWTDarkIcon />}
                                                <View style={styles.space} />
                                                <View>
                                                    <Text style={TextStyle(theme).SideHeadingText}>Incoming Wire Transfer</Text>
                                                </View>
                                            </View>
                                            <NavigateIcon />
                                        </View>
                                    </View>

                                </TouchableOpacity>
                            </>

                        )}

                    </ScrollView>

                }

            </View>
            {!isLoading && (
                <View></View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    shimmerBox: {
        width: 120,
        height: 15,
        borderRadius: 5,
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
        padding: 20,
        borderRadius: 10,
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
        justifyContent: 'space-between'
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
    spaceVerticalHalf: {
        height: 12
    },
    menuIcon: {
        position: 'absolute',
        right: 10,  // Ensures icon is always at the left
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

export default TransferView;
