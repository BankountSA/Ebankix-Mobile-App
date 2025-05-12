import { View, Text, StatusBar, SafeAreaView, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';

import { useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../utils/loader';
import SearchBar from '../../utils/search';
import Dropdown from '../../utils/dropdown';
import CustomDatePicker from '../../utils/datePicker';
import { CancelButton, ResetButton, SearchButton, SubmitButton } from '../../styles/button';
import { handleSwapHistory, handleSwapHistoryFilter } from './historyController';
import NoRecordIcon from '../../styles/commonSVG/support/noRecord';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import ToastNotification from '../../utils/toast/toastNotification';
import LightMenuIcon from '../../styles/commonSVG/light/lightMenu';
import DarkMenuIcon from '../../styles/commonSVG/dark/darkMenu';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import Drawer from '../../utils/drawerAfterLogin';


const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;



const ListItem = ({ item, isVisible }) => {

    const { theme, isLightTheme } = useTheme();


    const navigation = useNavigation();

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));
    const date = new Date(item.createdAt);
    const formattedDate = date.toLocaleString();
    const maxLength = 20;

    return (
        <>
            <Animated.View style={[styles.horizontalCardcontainer, {
                backgroundColor: theme.contentBox,
            }, rStyle]}>
                <View style={styles.rowStyle}>
                    <View>
                        <Text style={TextStyle(theme).startText}>Date/Time</Text>
                        <View style={styles.space} />
                        <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                    </View>

                    <View style={styles.endRow}>
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Type</Text>
                            <View style={styles.space} />

                            <Text style={TextStyle(theme).endboldText}>{item.swapType}</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>
                    <View>
                        <Text style={TextStyle(theme).startText}>Txn ID</Text>
                        <View style={styles.space} />
                        <Text style={[TextStyle(theme).endboldText]}>
                            {item.txnId.length > maxLength ? item.txnId.substring(0, maxLength) + "..." : item.txnId}
                        </Text>
                    </View>

                </View>
                <View style={styles.spaceVerticalSmall} />
                <View style={styles.rowStyle}>
                    <View>
                        <Text style={TextStyle(theme).startText}>Send</Text>
                        <View style={styles.space} />
                        <Text style={[TextStyle(theme).endboldText]}>{item.sendAmt}</Text>
                    </View>

                    <View style={styles.endRow}>
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Receive</Text>
                            <View style={styles.space} />

                            <Text style={TextStyle(theme).endboldText}>{item.receiveAmt}</Text>
                        </View>
                    </View>

                </View>
                <View style={styles.spaceVerticalSmall} />
                <View style={styles.rowStyle}>
                    <View>
                        <Text style={TextStyle(theme).startText}>Destination Address</Text>
                        <View style={styles.space} />
                        <Text style={[TextStyle(theme).endboldText]}>
                            {item.destinationAddress
                                ? (item.destinationAddress.length > maxLength
                                    ? item.destinationAddress.substring(0, maxLength) + "..."
                                    : item.destinationAddress)
                                : "---"}
                        </Text>
                    </View>

                    <View style={styles.endRow}>
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Refund Address</Text>
                            <View style={styles.space} />

                            <Text style={TextStyle(theme).endboldText}>

                                {item.refundAddress
                                    ? (item.refundAddress.length > maxLength
                                        ? item.refundAddress.substring(0, maxLength) + "..."
                                        : item.refundAddress)
                                    : "---"}
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={styles.spaceVerticalSmall} />
                <View style={styles.rowStyle}>


                    <View style={styles.endRow}>
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Status</Text>
                            <View style={styles.space} />

                            {item.status == 1 ? (
                                <View style={styles.statusBg}>
                                    <Text style={TextStyle(theme).greenStatus}>Confirm</Text>
                                </View>
                            ) : (
                                <View style={styles.statusBgPending}>
                                    <Text style={TextStyle(theme).statusText}>Pending</Text>
                                </View>
                            )}
                        </View>
                    </View>
                </View>







            </Animated.View>
            <View style={styles.spaceVerticalHalf} />

        </>
    );
};


export default function History() {
    const toastRef = useRef(null);

    const [selectedHistory, setSelectedHistory] = useState(null);
    const [selectedType, setSelectedType] = useState(null);
    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const [viewableItems, setViewableItems] = useState([]);
    const [isVisible, setIsVisible] = useState("no");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [menuVisible, setMenuVisible] = useState(false);


    const handleSelection = async (selectedItem) => {
        console.log("Function triggered with:", selectedItem);



        switch (selectedItem) {
            case "swap":
                setIsVisible("yes");
                console.log("Calling handleSwapHistory...");
                try {
                    await handleSwapHistory(setIsLoading, setData, toastRef);
                    console.log("handleSwapHistory completed successfully.");
                } catch (error) {
                    console.log("Error in handleSwapHistory:", error);
                }
                break;

            case "deposit":
            case "withdraw":
                setIsVisible("no");
                break;

            default:
                console.warn("Unknown selection:", selectedItem.value);
        }
    };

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

    const onViewableItemsChanged = ({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    };



    const handleDateSelection = (selectedDate, type, toastRef) => {
        console.log("Selected Date:", selectedDate);

        if (type === "from") {
            if (toDate && selectedDate > toDate) {
                toastRef.current?.show("From Date cannot be greater than or equal to To Date", "error", 400);
                return;
            }
            setFromDate(selectedDate);
        } else {
            if (fromDate && selectedDate < fromDate) {
                toastRef.current?.show("To Date must be greater than From Date", "error", 400);
                return;
            }
            setToDate(selectedDate);
        }
    };


    const handleSearch = async () => {
        console.log("Search button clicked");
        console.log("From Date:", fromDate, "To Date:", toDate, "Selected Type:", selectedType);
        await handleSwapHistoryFilter(fromDate, toDate, selectedType, setIsLoading, setData, toastRef);
    };


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />
            <ToastNotification ref={toastRef} />
            <View style={styles.fullPadding}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => handleBackToMainPage()}   style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>History</Text>
                    <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuIcon}>
                        {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
                    </TouchableOpacity>
                </View>

                <View style={styles.spaceVerticalHalf}></View>

                <View style={{ flexDirection: 'column', }}>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ flex: 1, justifyContent: "center", }}>
                            <Dropdown
                                label="Select History"
                                items={[
                                    { label: "Swap History", value: "swap" },
                                    { label: "Deposit History", value: "deposit" },
                                    { label: "Withdraw History", value: "withdraw" },
                                ]}
                                selectedValue={selectedHistory}
                                onSelect={(item) => {
                                    setSelectedHistory(item);
                                    handleSelection(item.value);
                                }}
                            />
                        </View>
                        {isVisible === 'yes' ?
                            <View style={{ flex: 1, justifyContent: "center", }}>
                                <Dropdown
                                    label="Select Type"
                                    items={[
                                        { label: "All", value: "all" },
                                        { label: "Fixed", value: "fixed" },
                                        { label: "Float", value: "float" }
                                    ]}
                                    selectedValue={selectedType}
                                    onSelect={(item) => setSelectedType(item)}
                                />


                            </View> : <></>}
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>
                    {isVisible === 'yes' ? <View style={{ flexDirection: 'row' }}>
                        <View style={{ flex: 1, justifyContent: "center", }}>
                            <CustomDatePicker
                                label="From"
                                selectedDate={fromDate}
                                onSelectDate={(date) => handleDateSelection(date, "from", toastRef)}
                            />
                        </View>
                        <View style={{ flex: 1, justifyContent: "center", }}>

                            <CustomDatePicker
                                label="To"
                                selectedDate={toDate}
                                onSelectDate={(date) => handleDateSelection(date, "to", toastRef)}
                            />
                        </View>
                    </View> : <></>}
                </View>

                <View style={styles.spaceVerticalHalf}></View>
                {isVisible === 'yes' ?
                    <View style={{ flexDirection: 'column', }}>
                        <View style={{ flexDirection: 'row' }}>
                            <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: 8 }}>
                                <ResetButton
                                    onPress={async () => {
                                        setFromDate("");
                                        setToDate("");
                                        setSelectedType("");

                                        console.log("Reset clicked: Reset filters to default values");

                                        await handleSwapHistory(setIsLoading, setData, toastRef);
                                    }}
                                    title="Reset"
                                />





                            </View>
                            <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: 8 }}>
                                <SearchButton onPress={handleSearch} title="Search" />

                            </View>
                        </View>
                    </View> : <></>}

                {isVisible === 'yes' ?
                    <>
                        <View style={styles.spaceVertical}></View>

                        {data.length > 0 ?
                            (
                                <View style={styles.flatListContainer}>
                                    <FlatList
                                        data={data}
                                        renderItem={({ item }) => (
                                            <ListItem item={item} isVisible={viewableItems.includes(item.id)} />
                                        )}
                                        keyExtractor={(item) => item.id}
                                        onViewableItemsChanged={onViewableItemsChanged}
                                        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                                        nestedScrollEnabled={true}
                                        showsVerticalScrollIndicator={false}
                                    />
                                </View>

                            )
                            :
                            (
                                <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>
                                    <NoRecordIcon width={30} height={30} />
                                    <View style={styles.spaceVerticalSmall}></View>
                                    <Text style={TextStyle(theme).noRecord}>No Records Found</Text>
                                </View>

                            )
                        }
                    </>
                    : <></>

                }









                {/* <>
                            {data.length > 0 ? (
                                <View style={styles.flatListContainer}>
                                    <FlatList
                                        data={data}
                                        renderItem={({ item }) => (
                                            <ListItem item={item} isVisible={viewableItems.includes(item.id)} />
                                        )}
                                        keyExtractor={(item) => item.id}
                                        onViewableItemsChanged={onViewableItemsChanged}
                                        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                                        nestedScrollEnabled={true}
                                        showsVerticalScrollIndicator={false}
                                    />
                                </View>

                            ) : (
                                <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>

                                    <NoRecordIcon width={30} height={30} />
                                    <View style={styles.spaceVerticalSmall}></View>
                                    <Text style={[TextStyle(theme).subtitleOnboard, { color: theme.text.heading }]}>No Records Found</Text>
                                </View>
                            )}

                        </> */}

                {/* 
<View style={styles.flatListContainer}>
    <FlatList
        data={data}
        renderItem={({ item }) => (
            <ListItem item={item} isVisible={viewableItems.includes(item.id)} />
        )}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}
    />
</View> */}






            </View>
            {!isLoading && (
                <View></View>
            )}

            <Drawer visible={menuVisible} onClose={() => setMenuVisible(false)} />

        </SafeAreaView>
    );
}


const styles = StyleSheet.create({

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
    statusBgPending: {
        backgroundColor: '#FFD7001A',  // Light transparent yellow  
        borderColor: '#FFC107',  // Bright yellow border  
        borderRadius: 5,
        paddingLeft: 10,
        paddingEnd: 10,
        paddingTop: 2,
        paddingBottom: 2,
        borderWidth: 1,

    },

    endColumn: {
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        alignContent: 'flex-end'
    },
    noRecordContainer: {
        height: 150,
        width: '95%',
        borderRadius: 15,
        position: 'relative',
        backgroundColor: '#F5F5F5', // Adjust based on theme
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5
    },
    changeRoute: {
        flexDirection: 'row',
        paddingBottom: 10,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    flatListContainer: {
        height: screenHeight * 0.60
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
    menuIcon: {
        position: 'absolute',
        right: 0,  // Ensures icon is always at the left
    },
    menuIconStyle: {
        width: 40,
        height: 40,
        alignContent: 'flex-end',
        alignItems: 'flex-end',
        alignSelf: 'flex-end'
    },
    space: {
        height: 5
    },
    spaceDouble: {
        width: 40
    },
    spaceVertical: {
        height: 25
    },
    spaceVerticalSmall: {
        height: 6
    },
    spaceVerticalHalf: {
        height: 12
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