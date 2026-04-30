import { View, Text, StatusBar, Image, TouchableOpacity, Animated, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput, BackHandler } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useTheme } from '../../context/ThemeProvider';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useFocusEffect, useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../utils/loader';
import SearchBar from '../../utils/search';
import Dropdown from '../../utils/dropdown';
import CustomDatePicker from '../../utils/datePicker';
import { ResetButton, SearchButton } from '../../styles/button';
import NoRecordIcon from '../../styles/commonSVG/support/noRecord';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import ToastNotification from '../../utils/toast/toastNotification';

import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import withDrawer from '../../utils/withDrawer';
import { handleCoinList } from '../reqWallet/reqWalletController';
import { handleTransferDetails, handleTransferFilter } from './transferReqController';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const ListItem = ({ item, isVisible }) => {

    const { theme, isLightTheme } = useTheme();

    const navigation = useNavigation();

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    const utcDate = new Date(item.createdAt);

    const day = utcDate.getUTCDate().toString().padStart(2, '0');
    const month = (utcDate.getUTCMonth() + 1).toString().padStart(2, '0');
    const year = utcDate.getUTCFullYear();
    const hour = utcDate.getUTCHours(); // no leading zero
    const minute = utcDate.getUTCMinutes().toString().padStart(2, '0');

    const formattedDate = `${day}-${month}-${year} ${hour}.${minute}`;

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
                            <Text style={TextStyle(theme).startText}></Text>
                            <View style={styles.space} />

                            <Text style={TextStyle(theme).endboldText}></Text>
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
                        <Text style={TextStyle(theme).startText}>Company Name</Text>
                        <View style={styles.space} />
                        <Text style={[TextStyle(theme).endboldText]}>{item.companyName}</Text>
                    </View>

                    <View style={styles.endRow}>
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Username</Text>
                            <View style={styles.space} />

                            <Text style={TextStyle(theme).endboldText}>{item.name}</Text>
                        </View>
                    </View>

                </View>
                <View style={styles.spaceVerticalSmall} />
                <View style={styles.rowStyle}>
                    <View>
                        <Text style={TextStyle(theme).startText}>Currency</Text>
                        <View style={styles.space} />
                        <Text style={TextStyle(theme).endboldText}>{item.currencyOne}</Text>

                    </View>

                    <View style={styles.endRow}>
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Amount</Text>
                            <View style={styles.space} />
                            <Text style={TextStyle(theme).endboldText}>{item.debitCreditAmt}</Text>

                        </View>
                    </View>
                </View>
                <View style={styles.spaceVerticalSmall} />

                <View style={styles.rowStyle}>
                    <View>
                        <Text style={TextStyle(theme).startText}>Subject</Text>
                        <View style={styles.space} />
                        <Text style={TextStyle(theme).endboldText}>{item.subject}</Text>

                    </View>

                    <View style={styles.endRow}>
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}></Text>
                            <View style={styles.space} />

                            <Text style={TextStyle(theme).endboldText}>
                            </Text>
                        </View>
                    </View>
                </View>
                <View style={styles.spaceVerticalSmall} />
                <View style={styles.rowStyle}>
                    <View>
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

                    <View style={styles.endRow}>
                        <View style={styles.endColumn}>
                            <Text style={TextStyle(theme).startText}>Action</Text>
                            <View style={styles.space} />
                            <TouchableOpacity onPress={() => {
                                navigation.navigate('Transfer View Transaction', {
                                    txnId: item.txnId,
                                    companyName: item.companyName
                                });

                            }}>
                                <View style={styles.actionBg}><Text style={TextStyle(theme).viewButtonText}> View </Text></View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

            </Animated.View>
            <View style={styles.spaceVerticalHalf} />

        </>
    );
};

const TransferRequest = ({ openDrawer = () => {} }) => {

    const toastRef = useRef(null);

    const [selectedType, setSelectedType] = useState("");

    const dropdownItems = [
        { label: "All Types", value: "" },
        { label: "Transfer Between Accounts", value: "Transfer Between Accounts" },
        { label: "Transfer Between Users", value: "Transfer Between Users" },
        { label: "Outgoing Wire Transfer", value: "Outgoing Wire Transfer" },
    ];

    const selectedItem = dropdownItems.find((item) => item.value === selectedType);

    const [currencyType, setCurrencyType] = useState("");

    const [statusType, setStatusType] = useState("");
    const [data, setData] = useState([]);
    const [transferData, setTransferData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const [viewableItems, setViewableItems] = useState([]);
    const [isVisible, setIsVisible] = useState("no");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    useFocusEffect(
        useCallback(() => {
            handleCoinList(setIsLoading, setData, toastRef);
            handleTransferDetails(setIsLoading, setTransferData, toastRef);
        }, [])
    );

    const coinOption = data.length
        ? [
            { id: 'all', label: 'All Currencies', value: 'all' },
            ...data.map((item) => ({
                id: item.id,
                label: item.symbol,
                value: item.symbol,
            })),
        ]
        : [{ id: '0', label: 'No symbol found', value: '' }];

    const selectedCurrencyItem = coinOption.find(item => item.value === currencyType);

    const handleBackToMainPage = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'MainPage', params: { tab: '0' } }],
        });
    };

    const statusOptions = [
        { label: "All Status", value: "" },
        { label: "Pending", value: "0" },
        { label: "Executed", value: "1" },
        { label: "Cancelled", value: "2" },
    ];

    const selectedStatusItem = statusOptions.find(item => item.value === statusType);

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

        const formattedDate = selectedDate.toISOString().split("T")[0]; // 👉 "2025-01-01"
        console.log("Selected Date:", formattedDate);

        if (type === "from") {
            if (toDate && selectedDate > toDate) {
                toastRef.current?.show("From Date cannot be greater than or equal to To Date", "error", 400);
                return;
            }
            setFromDate(formattedDate);
        } else {
            if (fromDate && selectedDate < fromDate) {
                toastRef.current?.show("To Date must be greater than From Date", "error", 400);
                return;
            }
            setToDate(formattedDate);
        }
    };

    const handleSearch = async () => {
        console.log("Search button clicked");
        console.log("From Date:", fromDate, "To Date:", toDate, "Selected Type:", selectedType, "currency Type:", currencyType, "status Type:", statusType

        );
        await handleTransferFilter(fromDate, toDate, selectedType, currencyType, statusType, setIsLoading, setTransferData, toastRef);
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
                    <TouchableOpacity onPress={() => handleBackToMainPage()} style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>Transfer Request</Text>
                    <TouchableOpacity onPress={openDrawer} style={styles.menuIcon}>
                        {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
                    </TouchableOpacity>
                </View>

                <View style={styles.spaceVerticalHalf}></View>

                <View style={{ flexDirection: 'column', }}>
                    <View style={{ flexDirection: 'row' }}>

                        <View style={{ flex: 1, justifyContent: "center", }}>
                            <Dropdown
                                label="Select Type"
                                items={dropdownItems}
                                selectedValue={selectedItem} // 👈 full object required by Dropdown
                                onSelect={(item) => setSelectedType(item.value)} // 👈 only store value
                            />
                        </View>
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>
                    <View style={{ flexDirection: 'row' }}>

                        <View style={{ flex: 1, justifyContent: "center", }}>

                            <Dropdown
                                label="Select Currencies"
                                items={coinOption}
                                selectedValue={selectedCurrencyItem} // 👈 must be object with label/value
                                onSelect={(item) => setCurrencyType(item.value)} // 👈 store only value
                            />

                        </View>
                        <View style={{ flex: 1, justifyContent: "center", }}>
                            <Dropdown
                                label="Select Type"
                                items={statusOptions}
                                selectedValue={selectedStatusItem}
                                onSelect={(item) => setStatusType(item.value)}e
                            />

                        </View>
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>
                    <View style={{ flexDirection: 'row' }}>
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
                    </View>
                </View>

                <View style={styles.spaceVerticalHalf}></View>

                <View style={{ flexDirection: 'column', }}>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: 8 }}>
                            <ResetButton
                                onPress={async () => {
                                    setFromDate("");
                                    setToDate("");
                                    setSelectedType("");
                                    setCurrencyType("");
                                    setStatusType("");

                                    console.log("Reset clicked: Reset filters to default values");

                                    await handleTransferDetails(setIsLoading, setTransferData, toastRef);

                                }}
                                title="Reset"
                            />
                        </View>
                        <View style={{ flex: 1, justifyContent: "center", paddingHorizontal: 8 }}>
                            <SearchButton onPress={handleSearch} title="Search" />

                        </View>
                    </View>
                </View>

                <View style={styles.spaceVertical}></View>

                {transferData.length > 0 ?
                    (
                        <View style={styles.flatListContainer}>
                            <FlatList
                                data={transferData}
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

            </View>
            {!isLoading && (
                <View></View>
            )}

        </SafeAreaView>
    );
};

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
    backIcon: {
        position: 'absolute',
        left: 6,
        zIndex: 100,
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

export default withDrawer(TransferRequest);
