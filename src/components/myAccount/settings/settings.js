import { View, Text, StatusBar, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useFocusEffect, useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import ToggleActiveIcon from '../../../styles/commonSVG/settings/toggleActive';
import ToggleInactiveIcon from '../../../styles/commonSVG/settings/toggleInactive';
import { CancelButton, SaveChangesButton, SubmitButton } from '../../../styles/button';
import { handleGetUserSettings, handleSaveSettings } from './settingsController';
import ToastNotification from '../../../utils/toast/toastNotification';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

export default function Settings() {

    const [settings, setSettings] = useState({
        executed: false,
        cancelled: false,
        received: false,
        newsPublished: false,
        fundsAdded: false,
        internalMessage: false,
        loginAttempt: false,
    });

    const [executed, setExecuted] = useState(false);
    const [cancelled, setCancelled] = useState(false);
    const [received, setReceived] = useState(false);

    const [newsPublished, setNewsPublished] = useState(false);
    const [fundsAdded, setFundsAdded] = useState(false);
    const [internalMessage, setInternalMessage] = useState(false);
    const [loginAttempt, setLoginAttempt] = useState(false);

    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation(); // Initialize navigation
    const [isLoading, setIsLoading] = useState(false);
    const toastRef = useRef(null);

    useFocusEffect(
        useCallback(() => {
            handleGetUserSettings(setIsLoading, setSettings, toastRef);
        }, [])
    );

    const toggleSetting = (key) => {
        setSettings((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const handleSaveChanges = () => {
        handleSaveSettings(settings, setIsLoading, toastRef, setSettings);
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
                <View style={[
                    styles.horizontalCardcontainer,
                    { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                ]}>
                    <View style={styles.sideMenuRowStyle}>
                        <View style={styles.spaceVerticalSmall} />

                        <View>
                            <Text style={TextStyle(theme).SideHeadingText}>Internal Message Notifications</Text>
                        </View>
                    </View>

                    <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                    <View style={styles.spaceVerticalSmall} />

                    <View style={styles.rowStyle}>
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>When Pending transactions are Executed</Text>
                        </View>
                        <View style={styles.endColumn}>
                            <TouchableOpacity onPress={() => toggleSetting("executed")}>
                                {settings.executed ? <ToggleActiveIcon /> : <ToggleInactiveIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.spaceVerticalSmall} />
                    <View style={styles.rowStyle}>
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>When Pending transactions are Cancelled</Text>
                        </View>
                        <View style={styles.endColumn}>
                        <TouchableOpacity onPress={() => toggleSetting("cancelled")}>
                                {settings.cancelled ? <ToggleActiveIcon /> : <ToggleInactiveIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.spaceVerticalSmall} />
                    <View style={styles.rowStyle}>
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>When a Transfer from Another User is Received</Text>
                        </View>
                        <View style={styles.endColumn}>
                        <TouchableOpacity onPress={() => toggleSetting("received")}>
                                {settings.received ? <ToggleActiveIcon /> : <ToggleInactiveIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.spaceVerticalSmall} />

                </View>

                <View style={styles.spaceVerticalSmall} />

                <View style={[
                    styles.horizontalCardcontainer,
                    { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
                ]}>
                    <View style={styles.sideMenuRowStyle}>
                        <View style={styles.spaceVerticalSmall} />

                        <View>
                            <Text style={TextStyle(theme).SideHeadingText}>E-mail Notifications</Text>
                        </View>
                    </View>

                    <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                    <View style={styles.spaceVerticalSmall} />

                    <View style={styles.rowStyle}>
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>When News Published</Text>
                        </View>
                        <View style={styles.endColumn}>
                        <TouchableOpacity onPress={() => toggleSetting("newsPublished")}>
                                {settings.newsPublished ? <ToggleActiveIcon /> : <ToggleInactiveIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.spaceVerticalSmall} />
                    <View style={styles.rowStyle}>
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>When Funds are Added to my Account</Text>
                        </View>
                        <View style={styles.endColumn}>
                        <TouchableOpacity onPress={() => toggleSetting("fundsAdded")}>
                                {settings.fundsAdded ? <ToggleActiveIcon /> : <ToggleInactiveIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.spaceVerticalSmall} />
                    <View style={styles.rowStyle}>
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>When an Internal Message is Received</Text>
                        </View>
                        <View style={styles.endColumn}>
                        <TouchableOpacity onPress={() => toggleSetting("internalMessage")}>
                                {settings.internalMessage ? <ToggleActiveIcon /> : <ToggleInactiveIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.spaceVerticalSmall} />

                    <View style={styles.rowStyle}>
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>When Login Attempt Fails</Text>
                        </View>
                        <View style={styles.endColumn}>
                        <TouchableOpacity onPress={() => toggleSetting("loginAttempt")}>
                                {settings.loginAttempt ? <ToggleActiveIcon /> : <ToggleInactiveIcon />}
                            </TouchableOpacity>
                        </View>
                    </View>

                </View>
                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowButton}>

                    {/* <CancelButton
                        onPress={() => { }}
                        title="Cancel" />

                    <View style={styles.space} />
                    <View style={styles.space} /> */}

                    <SaveChangesButton
                        onPress={handleSaveChanges}
                        title="Save Changes" />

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