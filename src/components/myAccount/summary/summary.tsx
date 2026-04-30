import { View, Text, StatusBar, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import { activityLog, handleUserDetails } from './summaryController';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import ToastNotification from '../../../utils/toast/toastNotification';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const ListItem = ({ item, isVisible, isLoading, isAssignedProfile }) => {

    const { theme, isLightTheme } = useTheme();

    const date = new Date(item.createdAt);

    const formattedDate = date.toLocaleString();

    const navigation = useNavigation(); // Initialize navigation

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    return (
        <>
            <View style={[
                styles.horizontalCardContainerLog,
                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' }
            ]}>
                <View style={styles.sideMenuRowStyle}>
                    <View style={styles.spaceVerticalSmall} />
                    <View>
                        <Text style={TextStyle(theme).SideHeadingText}>Last Login</Text>
                    </View>
                </View>

                <View style={isLightTheme ? styles.hrLight : styles.hrDark} />
                <View style={styles.rowStyle}>
                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View>
                            <Text style={TextStyle(theme).startText}>Date & Time</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                        </View>)}
                    <View style={styles.spaceBwText} />
                    <View style={styles.endRow}>
                        {isLoading ? (
                            <ShimmerPlaceholder style={styles.shimmerBox} />
                        ) : (
                            <View style={styles.endColumn}>
                                <Text style={TextStyle(theme).startText}></Text>
                                <Text style={TextStyle(theme).endboldText}></Text>
                            </View>)}
                    </View>
                </View>
                <View style={styles.spaceVerticalSmall} />
                <View style={styles.rowStyle}>
                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View>
                            <Text style={TextStyle(theme).startText}>IP Address</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{item.ip}</Text>
                        </View>)}
                    <View style={styles.spaceBwText} />
                    <View style={styles.endRow}>
                        {isLoading ? (
                            <ShimmerPlaceholder style={styles.shimmerBox} />
                        ) : (
                            <View style={styles.endColumn}>
                                <Text style={TextStyle(theme).startText}></Text>
                                <Text style={TextStyle(theme).endboldText}></Text>
                            </View>)}
                    </View>
                </View>
                <View style={styles.spaceVerticalSmall} />
                <View style={styles.rowStyle}>
                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View>
                            <Text style={TextStyle(theme).startText}>Assigned Company Profiles</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{isAssignedProfile === 'no' ? 'No' : 'Yes'}</Text>
                        </View>)}
                    <View style={styles.spaceBwText} />
                    <View style={styles.endRow}>
                        {isLoading ? (
                            <ShimmerPlaceholder style={styles.shimmerBox} />
                        ) : (
                            <View style={styles.endColumn}>
                                <Text style={TextStyle(theme).startText}></Text>
                                <Text style={TextStyle(theme).endboldText}></Text>
                            </View>)}
                    </View>
                </View>
            </View>
            <View style={{ width: 10 }} />

        </>

    );
};

export default function Summary() {

    const [data, setData] = useState([]);
    const [viewableItems, setViewableItems] = useState([]);

    const [logData, setLogData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const toastRef = useRef(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);

            try {
                await Promise.all([
                    handleUserDetails(setIsLoading, setData, toastRef),
                    activityLog(setIsLoading, setLogData, toastRef)
                ]);
            } catch (error) {
                // console.log("Error fetching data:", error);
            }

            setIsLoading(false);
        };

        fetchData();
    }, []);

    const onViewableItemsChanged = ({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    };

    useEffect(() => {
        console.log("Updated Data:", data);
    }, [data]);

    useEffect(() => {

        console.log("Activity Log Data:", logData);
    }, [logData]);

    // const handleBackToMainPage = () => {
    //     if (navigation.canGoBack()) {
    //       navigation.goBack();  // Only go back if there is a previous screen
    //     } else {
    //       navigation.reset({
    //         index: 0,
    //         routes: [{ name: 'MainPage', params: { tab: '0' } }],
    //       });
    //     }
    //   };

    //   useEffect(() => {
    //     const backAction = () => {
    //       if (navigation.canGoBack()) {
    //         navigation.goBack();
    //       } else {
    //         handleBackToMainPage();
    //       }
    //       return true; 
    //     };

    //     const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

    //     return () => backHandler.remove();
    //   }, [navigation]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />

            <ToastNotification ref={toastRef} />
            <View style={styles.spaceVerticalSmall}></View>

            <View style={[
                styles.horizontalCardcontainer,
                { backgroundColor: isLightTheme ? '#F5F5F5' : '#1D1D1D' },
            ]}>
                <View style={styles.sideMenuRowStyle}>
                    <View style={styles.spaceVerticalSmall} />

                    <View>
                        <Text style={TextStyle(theme).SideHeadingText}>User Information</Text>
                    </View>
                </View>

                <View style={isLightTheme ? styles.hrLight : styles.hrDark} />

                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>
                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>Profile Type</Text>
                            <View style={styles.spaceBwText} />

                            <Text style={TextStyle(theme).endboldText}>{data.profileType}</Text>
                        </View>

                    )}

                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (

                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Company Name</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{data.profileType === 'Corporate' ? data.companyName : '---'}</Text>
                        </View>
                    )}

                </View>

                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>
                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>Assigned Company Profiles</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{data.isassignCompanyProfile === 'no' ? 'No' : 'Yes'}</Text>
                        </View>
                    )}

                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Username</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{data.name}</Text>
                        </View>
                    )}

                </View>

                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>
                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>Corporate Accounts (Shared)</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{data.profileType === 'Corporate' ? 'Yes' : 'No'}</Text>
                        </View>
                    )}

                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Full Name</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{data.firstName} {data.lastName}</Text>
                        </View>
                    )}

                </View>

                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>
                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>E-Mail Address</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{data.email}</Text>
                        </View>
                    )}

                    {/* <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Status</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>Active</Text>
                        </View> */}
                </View>

                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>
                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View style={styles.column}>
                            <Text style={TextStyle(theme).startText}>Date of Birth</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{data.dateOfBirth ? data.dateOfBirth : 'N/A'}</Text>
                        </View>
                    )}

                    {isLoading ? (
                        <ShimmerPlaceholder style={styles.shimmerBox} />
                    ) : (
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Country of Residence</Text>
                            <View style={styles.spaceBwText} />
                            <Text style={TextStyle(theme).endboldText}>{data.countryResidence ? data.countryResidence : 'N/A'}</Text>
                        </View>
                    )}

                </View>

                <View style={styles.spaceVerticalSmall} />
                {isLoading ? (
                    <ShimmerPlaceholder style={styles.shimmerBox} />
                ) : (

                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Country of Citizenship</Text>
                        <View style={styles.spaceBwText} />
                        <Text style={TextStyle(theme).endboldText}>{data.countryCitizenship ? data.countryCitizenship : 'N/A'}</Text>
                    </View>
                )}
            </View>
            <View style={styles.spaceVertical}></View>

            <FlatList
                data={logData}
                renderItem={({ item }) => (
                    <ListItem
                        key={item.id}
                        item={item}
                        isVisible={viewableItems.includes(item.id)}
                        isLoading={isLoading}
                        isAssignedProfile={data.isassignCompanyProfile} // Pass the value here

                    />
                )}
                keyExtractor={(item) => item.id.toString()}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                horizontal
                showsHorizontalScrollIndicator={false}
                initialNumToRender={5}
                maxToRenderPerBatch={5}
                contentContainerStyle={{ paddingHorizontal: 10 }}

                scrollEventThrottle={16}
                onStartShouldSetResponderCapture={() => true}
            />
            {/* <View style={styles.spaceVerticalSmall} /> */}

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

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
    horizontalCardContainerLog: {
        width: screenWidth * 0.60,
        // height: screenHeight * 0.28,
        padding: 20,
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
    shimmerBox: {
        width: 120,
        height: 15,
        borderRadius: 5,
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