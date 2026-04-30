import { View, Text, StatusBar, Animated, Easing, Modal, Image, TouchableOpacity, StyleSheet, ImageBackground, Dimensions, ScrollView, TextInput, BackHandler, Platform, ToastAndroid, Alert } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import Dropdown from '../../../utils/dropdown';
import CustomDatePicker from '../../../utils/datePicker';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { FlatList } from 'react-native-gesture-handler';
import CreateTicketIcon from '../../../styles/commonSVG/support/createIcon';
import { Formik } from 'formik';
import { createTicketValidationSchema } from '../../../utils/validate';
import { CancelButton, SubmitButton } from '../../../styles/button';
import ToastNotification from '../../../utils/toast/toastNotification';
import NoRecordIcon from '../../../styles/commonSVG/support/noRecord';
import { handleGetAccountNum, handleGetUserTransaction, handleGetUserTransactionReport, handleGetUserTransactionwithFilter, handleGetUserTransactionwithFilterReport } from './specificController';
import DropdownIcon from '../../../styles/commonSVG/dropdown/dropdownIcon';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { ScaledSheet, scale, moderateScale, verticalScale } from 'react-native-size-matters';
import DownloadIcon from '../../../styles/commonSVG/download/download';
import * as Print from 'expo-print';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { debounce } from "lodash";
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const ListItem = ({ item, isVisible }) => {

    const { theme, isLightTheme } = useTheme();
    const date = new Date(item.createdAt);
    const formattedDate = date.toLocaleString();

    const navigation = useNavigation();

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    const maxLength = 20;

    const formatAmount = (amount) => {
        return Number(amount).toFixed(2);
    };

    return (<>
        {/* <Animated.View style={[styles.horizontalCardContainer, rStyle, { backgroundColor: theme.contentBox }]}> */}
        <Animated.View style={[styles.horizontalCardContainer, { backgroundColor: theme.contentBox }]}>

            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Date/Time</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                </View>
                <View style={styles.spaceBwText} />
            </View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Description</Text>
                    <Text style={TextStyle(theme).endboldText}>{item.description}</Text>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />

            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Ticket ID</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={[TextStyle(theme).endboldText]}>
                        {item.txnId.length > maxLength ? item.txnId.substring(0, maxLength) + "..." : item.txnId}
                    </Text>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Current Balance</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{formatAmount(item.balance)}</Text>
                </View>
                <View style={styles.spaceBwText} />

                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Debit/Credit</Text>
                        <Text style={TextStyle(theme).endboldText}>{formatAmount(item.debitCreditAmt)}</Text>
                    </View>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>

                    <View>
                        <Text style={TextStyle(theme).startText}>Status</Text>
                        <View style={styles.spaceBwText} />

                        {item.status == 1 ? (
                            <View style={styles.statusBg}>
                                <Text style={TextStyle(theme).greenStatus}>Executed</Text>
                            </View>
                        ) : (
                            <View style={styles.statusBgPending}>
                                <Text style={TextStyle(theme).statusText}>Pending</Text>
                            </View>
                        )}
                    </View>

                </View>
                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Action</Text>
                        <View style={styles.spaceBwText} />
                        <TouchableOpacity onPress={() => {
                            navigation.navigate('ViewTransaction', {
                                requestId: item.requestId,
                                subject: item.subject
                            });

                        }}>
                            <View style={styles.actionBg}><Text style={TextStyle(theme).viewButtonText}> View </Text></View>

                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Animated.View>
        <View style={{ width: 10 }} />

    </>

    );
};

const Details = ({ item }) => {
    const { theme } = useTheme();

    const dataZero = [
        { label: "Current Balance", value: item.initialBalance, currency: item.currency },

    ];
    const dataOne = [
        { label: "Account Type", value: item.corporateAccType ? item.corporateAccType : item.accountType },
        { label: "Status", value: item.status === 1 ? 'Active' : 'Inactive' },
        { label: "Currency", value: item.currency },
    ];

    const dataTwo = [
        { label: "Account Owner", value: item.name },
        { label: "Company Name", value: item.companyname },
    ];

    const formatValue = (value) => (value !== null && value !== undefined ? parseFloat(value).toFixed(2) : "0.00");

    return (

        <View style={styles.detailsContainer}>
            <View style={styles.rowContainer}>
                {dataZero.map((info, index) => (
                    <View key={index} style={styles.infoBox(theme)}>
                        <Text style={TextStyle(theme).startText}>{info.label}</Text>
                        <View style={styles.spaceBwText} />
                        <Text style={TextStyle(theme).endboldText}>
                            {info.currency || ''} {formatValue(info.value)} ({info.currency || ''} {formatValue(info.value)} available)
                        </Text>
                    </View>
                ))}
            </View>
            <View style={styles.rowContainer}>
                {dataOne.map((info, index) => (
                    <View key={index} style={styles.infoBox(theme)}>
                        <Text style={TextStyle(theme).startText}>{info.label}</Text>
                        <View style={styles.spaceBwText} />
                        <Text style={TextStyle(theme).endboldText}>{info.value || 'N/A'}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.rowContainer}>
                {dataTwo.map((info, index) => (
                    <View key={index} style={styles.infoBox(theme)}>
                        <Text style={TextStyle(theme).startText}>{info.label}</Text>
                        <View style={styles.spaceBwText} />
                        <Text style={TextStyle(theme).endboldText}>{info.value || 'N/A'}</Text>
                    </View>
                ))}
            </View>

        </View>

    );
};

const notify = (message, duration = ToastAndroid.SHORT) => {
    if (Platform.OS === 'android') {
        ToastAndroid.show(message, duration);
    } else {
        Alert.alert('Specific Account Statement', message);
    }
};

const handleDownloadPDF = async (accountDetails, completedTransacDetail) => {
    try {
        if (!accountDetails || accountDetails.length === 0) {
            notify('No data available to generate PDF.');
            return;
        }

        const timestamp = new Date().getTime();
        const fileName = `Specific_Account_Statement_report_${timestamp}.pdf`;
        const destination = `${FileSystem.documentDirectory}${fileName}`;

        const base64Image = "data:image/png;base64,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";

        const tableRowforAcc = accountDetails.map(item => `
            <tr>
                <td>${item.createdAt}</td>
                <td>${item.name}</td>
                <td>${item.companyname}</td>
                <td>${item.accountNumber}</td>  
                <td>${item.accountType}</td>
                <td>${item.currency}</td>

                <td>${item.status === 1 ? 'Active' : 'Inactive'}</td>
            </tr>
        `).join('');

        const tableRowforTransaction = completedTransacDetail.map(item => `
            <tr>
                <td>${item.createdAt}</td>
                <td>${item.txnId}</td>
                <td>${item.description}</td>
                <td>${item.debitCreditAmt}</td>  
                <td>${item.balance}</td>
            </tr>
        `).join('');

        const html = `
            <html>
            <head>
            <style>
            @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400&display=swap');
        
            /* Ensure padding & margin apply to all pages */
            @page {
                size: A4;  /* Adjust for different paper sizes */
                margin: 20px; /* Applies margin to all PDF pages */
            }
        
            body { 
                font-family: 'DM Sans', sans-serif; 
                padding: 20px; /* Padding for content */
                margin: 0 auto;  /* Centers the content */
                max-width: 800px; /* Restrict width for better readability */
                text-align: center; 
            }
        
            h2 { margin-bottom: 10px; }
            table { width: 100%; border-collapse: collapse; margin: 20px auto; }
            th, td { border: 1px solid black; padding: 8px; text-align: left; }
        
            .accounts-table th { background-color: #007bff; color: white; }
            .transactions-table th { background-color: #28a745; color: white; }
            .logo { width: 150px; height: auto; margin-bottom: 10px; }
        </style>
            </head>
            <body>
            <img src="${base64Image}" class="logo" alt="eBankix Logo"/>

                <h2>Specific Account Statement</h2>
                <table class="accounts-table">
                    <tr>
                        <th>Date</th>
                        <th>Accounts Owner</th>
                        <th>Company Name</th>
                        <th>Account Number</th>
                        <th>Account Type</th>
                        <th>Currency</th>
                        <th>Status</th>
                    </tr>
                    ${tableRowforAcc}
                </table>

                <table class="transactions-table">
                    <tr>
                        <th>Date</th>
                        <th>Transaction ID</th>
                        <th>Description</th>
                        <th>Debit/Credit</th>
                        <th>Current Balance</th>
                    </tr>
                    ${tableRowforTransaction}
                </table>
            </body>
            </html>
        `;

        const { uri } = await Print.printToFileAsync({ html, base64: false });

        await FileSystem.moveAsync({ from: uri, to: destination });

        if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(destination);
        } else {
            notify(`PDF saved at: ${destination}`);
        }
    } catch (error) {
        const message = error?.message ?? 'Unable to generate PDF.';
        notify(`Error: ${message}`, ToastAndroid.LONG);
    }
};

const useDebounce = (value, delay = 500) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
};

export default function SpecificAccountTransaction() {

    const [viewableItems, setViewableItems] = useState([]);
    const toastRef = useRef(null);
    const [data, setData] = useState([]);
    const [userAccounts, setUserAccounts] = useState([]);
    const [completedTransactions, setCompletedTransactions] = useState([]);
    const [selectedFilter, setSelectedFilter] = useState(null);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const [dropdownItems, setDropdownItems] = useState([]);
    const [isDropdownVisible, setIsDropdownVisible] = useState(false);
    const [selectedAccount, setSelectedAccount] = useState(null);
    const userAccount = userAccounts || [];
    const completedTransaction = completedTransactions || [];
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const debouncedFromDate = useDebounce(fromDate, 500);
    const debouncedToDate = useDebounce(toDate, 500);

    const [displayedList, setDisplayedList] = useState([]);

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };
        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove();
    }, [navigation]);

    const onViewableItemsChanged = ({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    };

    useFocusEffect(
        useCallback(() => {
            setFromDate("");
            setToDate("");
            handleGetAccountNum(setIsLoading, setData, toastRef);
        }, [])

    )

    // const renderCompletedItem = useCallback(
    //     ({ item }) => (
    //         <ListItem
    //             item={item}
    //             isVisible={viewableCompletedItems.includes(item.id)}
    //         />
    //     ),
    //     [viewableCompletedItems]
    // );

    const renderCompletedItem = ({ item }) => {
        if (item.isViewAll) {
            return (
                <TouchableOpacity
                    style={[styles.viewAllCard, { backgroundColor: theme.background }]}
                    onPress={() => navigation.navigate('AllTransactionsScreen', { data: completedTransaction })}
                >
                    <Text style={[styles.viewAllText, { color: theme.text.heading }]}>View All →</Text>
                </TouchableOpacity>
            );
        }

        return (
            <ListItem
                item={item}
                isVisible={viewableItems.includes(item.id)}
                layoutMode="horizontal"
            />
        );
    };

    useEffect(() => {
        const previewLimit = 5;
        const limitedList = completedTransaction.slice(0, previewLimit);
        const withViewAll = [
            ...limitedList,
            { id: 'view-all', isViewAll: true },
        ];
        setDisplayedList(withViewAll);
    }, [completedTransaction]);


    const handleDateSelection = (selectedDate, type) => {
        console.log("Selected Date:", selectedDate);

        if (type === "from") {
            if (toDate && selectedDate > toDate) {
                toastRef.current?.show("From Date cannot be greater than To Date", "error", 400);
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

    useEffect(() => {
        if (debouncedFromDate && !debouncedToDate) {
            console.log("Calling API with From Date:", debouncedFromDate);
            handleGetUserTransactionwithFilterReport(selectedAccount, debouncedFromDate, null, setIsLoading, setUserAccounts, setCompletedTransactions, toastRef);
        } else if (!debouncedFromDate && debouncedToDate) {
            console.log("Calling API with To Date:", debouncedToDate);
            handleGetUserTransactionwithFilterReport(selectedAccount, null, debouncedToDate, setIsLoading, setUserAccounts, setCompletedTransactions, toastRef);
        } else if (debouncedFromDate && debouncedToDate) {
            console.log("Calling API with Both Dates:", debouncedFromDate, debouncedToDate);
            handleGetUserTransactionwithFilterReport(selectedAccount, debouncedFromDate, debouncedToDate, setIsLoading, setUserAccounts, setCompletedTransactions, toastRef);
        }
    }, [debouncedFromDate, debouncedToDate]);

    const accOptions = data.length
        ? data.map((item) => ({
            id: item.id,
            label: item.accountNumber,
        }))
        : [{ id: '0', label: 'No accounts found' }];

    useEffect(() => {
        if (data.length > 0 && !selectedAccount) {
            const firstAccountNumber = data[0].accountNumber;
            setSelectedAccount(firstAccountNumber);
            console.log("Initial account selected:", firstAccountNumber);

            handleGetUserTransactionReport(firstAccountNumber, setIsLoading, setUserAccounts, setCompletedTransactions, toastRef);
        }
    }, [data]);

    const handleSelectAccount = (accountNumber) => {
        setSelectedAccount(accountNumber);
        console.log("User selected account:", accountNumber);

        handleGetUserTransactionReport(accountNumber, setIsLoading, setUserAccounts, setCompletedTransactions, toastRef);
    };

    const accountDetails = data.length
        ? data.map((item) => ({
            id: item.id,
            createdAt: item.createdAt,
            name: item.name,
            companyname: item.companyname,
            accountNumber: item.accountNumber,
            accountType: item.corporateAccType ? item.corporateAccType : item.accountType,
            currency: item.currency,
            status: item.status,

        }))
        : [{ id: '0', createdAt: '', name: '', companyname: '', accountNumber: '', accountType: '', currency: '', status: '' }];

    const completedTransacDetail = completedTransactions.length
        ? completedTransactions.map((item) => ({
            id: item.id,
            createdAt: item.createdAt
                ? new Date(item.createdAt.replace("Z", "")).toLocaleString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: true,
                })
                : "Invalid Date",
            txnId: item.txnId,
            description: item.description,
            debitCreditAmt: item.debitCreditAmt,
            balance: item.balance,
        }))
        : [{ id: '0', createdAt: '', txnId: '', description: '', debitCreditAmt: '', balance: '' }];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />
            <ToastNotification ref={toastRef} />
            <ScrollView
                style={{ height: screenHeight * 0.90 }}
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.container}>

                    <View style={styles.spaceVerticalSmall} />
                    <View style={styles.fullPadding}>

                        <View style={styles.spaceVerticalSmall} />

                        {
                            completedTransaction.length > 0 ?

                                (
                                    <View style={{ justifyContent: "flex-end", alignItems: 'flex-end', paddingHorizontal: 8 }}>
                                        <TouchableOpacity onPress={() => {
                                            handleDownloadPDF(accountDetails, completedTransacDetail)
                                        }}>
                                            <View style={styles.button}>
                                                <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                                                    <DownloadIcon />
                                                    <View style={styles.spaceWidth} />
                                                    <Text style={TextStyle(theme).viewButtonText}>Download</Text>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                ) : null
                        }

                        <View style={styles.spaceVerticalHalf}></View>

                        {userAccount.length > 0 ? (

                            <View style={{ flexDirection: 'column' }}>
                                <View style={{ flexDirection: 'row' }}>

                                    <View style={{ flex: 1, justifyContent: "center", }}>
                                        <CustomDatePicker
                                            label="Date From"
                                            selectedDate={fromDate}
                                            onSelectDate={(date) => handleDateSelection(date, "from")} />
                                    </View>
                                    <View style={styles.spaceBwText} />
                                    <View style={{ flex: 1, justifyContent: "center", }}>
                                        <CustomDatePicker
                                            label="Date To"
                                            selectedDate={toDate}
                                            onSelectDate={(date) => handleDateSelection(date, "to")} />
                                    </View>
                                </View>
                                <View style={styles.spaceVerticalHalf}></View>
                                <View style={{ justifyContent: "center", padding: 2, alignItems: 'center' }}>
                                    <TouchableOpacity
                                        style={styles.dropdown(theme)}
                                        onPress={() => {
                                            if (data.length) setIsDropdownVisible(true);
                                        }}
                                    >
                                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                            <Text style={TextStyle(theme).dropdownText}>
                                                {selectedAccount || 'No Account'}
                                            </Text>
                                            <DropdownIcon />
                                        </View>
                                    </TouchableOpacity>

                                    <Modal visible={isDropdownVisible} transparent animationType="fade">
                                        <TouchableOpacity style={styles.modalOverlay} onPress={() => setIsDropdownVisible(false)}>
                                            <View style={styles.modalContent}>
                                                <FlatList
                                                    data={accOptions}
                                                    keyExtractor={(item) => item.id.toString()}
                                                    renderItem={({ item }) => (
                                                        <TouchableOpacity
                                                            style={styles.modalItem}
                                                            onPress={() => {
                                                                if (item.id !== '0') handleSelectAccount(item.label);
                                                                setIsDropdownVisible(false);
                                                            }}
                                                        >
                                                            <Text style={styles.modalText}>{item.label}</Text>
                                                        </TouchableOpacity>
                                                    )}
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    </Modal>
                                </View>
                            </View>) : null}

                        <View style={styles.spaceVerticalSmall} />

                        {userAccount.length > 0 ? (
                            <View style={styles.flatListContainer}>
                                {userAccount.map((item) => (
                                    <Details key={item.id} item={item} isVisible={true} />
                                ))}
                            </View>
                        ) : (
                            <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>
                                <NoRecordIcon width={30} height={30} />
                                <View style={styles.spaceVerticalSmall}></View>
                                <Text style={TextStyle(theme).noRecord}>No Records Found</Text>
                            </View>
                        )}

                        <View style={styles.spaceVerticalSmall} />

                        {completedTransaction.length > 0 ? (

                            <View style={[styles.flatListContainerTwo]}>
                                <FlatList
                                    data={displayedList}
                                    horizontal
                                    nestedScrollEnabled={true}
                                    renderItem={renderCompletedItem}
                                    keyExtractor={(item, index) =>
                                        item.id ? item.id.toString() : `viewall-${index}`
                                    }
                                    onViewableItemsChanged={onViewableItemsChanged}
                                    viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{ paddingHorizontal: 10 }}
                                    scrollEventThrottle={16}
                                    keyboardShouldPersistTaps="handled"
                                    onStartShouldSetResponderCapture={() => true}
                                    initialNumToRender={5}
                                    maxToRenderPerBatch={5}
                                />
                            </View>
                        ) : (
                            <View style={[styles.noRecordContainer, { backgroundColor: theme.contentBox }]}>
                                <NoRecordIcon width={30} height={30} />
                                <View style={styles.spaceVerticalSmall}></View>
                                <Text style={TextStyle(theme).noRecord}>No Records Found</Text>
                            </View>
                        )}

                        <View style={styles.spaceVerticalHalf}></View>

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
    detailsContainer: {
        borderRadius: 10,
    },

    button: {
        backgroundColor: '#FFDD55',
        borderColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
        width: screenWidth * 0.29,
        height: screenHeight * 0.05,
        paddingHorizontal: 15,
        borderRadius: 5,
    },
    infoBox: (theme) => ({
        flex: 1,
        minWidth: '30%',
        padding: 10,
        backgroundColor: theme.contentBox,
        borderColor: "#FFDD55",
        borderWidth: 1,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        margin: 2, // Spacing between boxes
    }),
    rowContainer: {
        flexDirection: "row",
        justifyContent: "center",
        marginBottom: 5,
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
        width: wp('80%'),
        padding: 10,
    },
    modalItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    modalText: {
        fontSize: wp('3.5%'), color: '#000', fontFamily: 'DMSans-Regular',
    },

    dropdown: (theme) => ({
        height: screenWidth * 0.12,
        width: screenWidth * 0.85,
        borderColor: theme.contentBox,
        backgroundColor: theme.inputBox,
        borderWidth: 1,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 10,
        fontFamily: 'DMSans-Regular',

    }),

    rowButton: {
        flexDirection: 'row',
        justifyContent: 'space-around'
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
    flatListContainer: {
        flex: 1,

    },
    flatListContainerTwo: {
        flex: 1,
        minWidth: 100,
        minHeight: 300,
        maxHeight: '50%',
    },

    horizontalCardContainer: {
        width: screenWidth * 0.62,
        height: screenHeight * 0.34,
        padding: 20,
        borderRadius: 15,
    },

    container: {
        flex: 1,
        //   padding:15
    },
    fullPadding: {
        padding: 6
    },

    endRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'flex-end',
        alignContent: 'flex-end'
    },
    endColumn: {
        flexDirection: 'column',
        alignItems: 'flex-end',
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
    noRecordContainer: {
        flex: 1,
        marginTop: 300,
        height: 150,
        width: '95%',
        borderRadius: 15,
        zIndex: 0,
        position: 'absolute',
        backgroundColor: '#F5F5F5', // Adjust based on theme
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5
    },

    startText: {
        color: '#000',
        fontWeight: '300',
        fontSize: 11,

        fontFamily: 'DMSans-Regular',
        textAlign: 'left'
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

    actionBg: {
        backgroundColor: '#FFDD55',
        borderColor: '#FFDD55',
        borderRadius: 5,
        paddingHorizontal: 6,
        paddingVertical: 5,
        borderWidth: 1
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

    rowStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'

    },

    redirectRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginLeft: 10,
        marginRight: 10,
    },
    redirectRowOne: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginLeft: 15,
        marginRight: 40,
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
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingLeft: 30,
        paddingTop: 50
    },
    filterMainContainer: {
        flexDirection: 'row',
        padding: 10,
        height: 75,
        justifyContent: 'space-between',

    },
    filterContainer: {
        paddingVertical: 7,
        borderWidth: 1,
        borderRadius: 10,
        padding: 9,
        justifyContent: 'center', elevation: 3,
        borderColor: "#FFDD55"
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
    minorSpace: {
        width: 5
    },
    spaceVertical: {
        height: 25
    },
    spaceVerticalSmall: {
        height: 5
    },
    spaceVerticalHalf: {
        height: 12
    },
    box: {
        flex: 1,
        justifyContent: 'center',
        resizeMode: 'cover',
    },
    spaceBwText: {
        height: 5
    },
    spaceWidth: {
        width: 5
    },
    profileImgBg: {
        height: 50,
        width: 50,
        borderRadius: 50
    },
    svgBackground: {
        flex: 1,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,  // Ensures the background is behind the content
    },
    subBgBackground: {
        ...StyleSheet.absoluteFillObject, // Makes the SVG cover the entire container
        zIndex: 0,
    },
    cardContainer: {

        aspectRatio: 1, // Ensures a square layout for the card
        position: 'relative', // Enables layering for background and content
    },
    content: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        marginHorizontal: 20,
        zIndex: 1, // Ensures content is above the background
        paddingVertical: 20,
    },

    background: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    viewAllCard: {
        width: 100,
        height: 100,
        marginHorizontal: 8,
        alignContent: 'center',
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },
    viewAllText: {
        fontWeight: 'bold',
        justifyContent: 'center',
        alignContent: 'center',
        fontSize: 16,
        color: '#000',
    },
});
