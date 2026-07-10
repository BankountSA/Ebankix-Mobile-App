import {
  View,
  Text,
  StatusBar,
  Image,
  Platform,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Easing,
  ImageBackground,
  Dimensions,
  FlatList,
  ScrollView,
  TextInput,
  BackHandler,
  Modal,
  ToastAndroid,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect, useRef, useCallback, useMemo} from 'react';
import TextStyle from '../../styles/TextStyle/textStyle';
import {useTheme} from '../../context/ThemeProvider';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import {
  useNavigation,
  useFocusEffect,
  getFocusedRouteNameFromRoute,
} from '@react-navigation/native'; // Import navigation
import {
  ScaledSheet,
  scale,
  moderateScale,
  verticalScale,
} from 'react-native-size-matters';
import ToastNotification from '../../utils/toast/toastNotification';
import CustomDatePicker from '../../utils/datePicker';
import {handleGetAccountNum} from '../reports/specificAcc/specificController';
import DropdownIcon from '../../styles/commonSVG/dropdown/dropdownIcon';
import NoRecordIcon from '../../styles/commonSVG/support/noRecord';
import CreateTicketIcon from '../../styles/commonSVG/support/createIcon';
import PrintIcon from '../../styles/commonSVG/print/print';
import DownloadIcon from '../../styles/commonSVG/download/download';
import {debounce} from 'lodash';
import {generatePdfFromHtml} from '../../utils/pdf';
import Dropdown from '../../utils/dropdown';
import SearchBar from '../../utils/search';
import DropdownDarkIcon from '../../styles/commonSVG/dropdown/DropdownDarkIcon';
import {
  handleGetUserTransaction,
  handleGetUserTransactionwithFilter,
} from './accountController';
import LightMenuIcon from '../../styles/commonSVG/light/lightMenu';
import DarkMenuIcon from '../../styles/commonSVG/dark/darkMenu';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {SafeAreaView} from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;
const itemsPerPage = 10;
const ITEM_WIDTH = Dimensions.get('window').width / 2.5;
const PAGE_WIDTH = ITEM_WIDTH * itemsPerPage;

const useCardAnimation = isVisible => {
  const opacity = useRef(new Animated.Value(isVisible ? 1 : 0.5)).current;
  const scale = useRef(new Animated.Value(isVisible ? 1 : 0.95)).current;

  useEffect(() => {
    const nextOpacity = isVisible ? 1 : 0.5;
    const nextScale = isVisible ? 1 : 0.95;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: nextOpacity,
        duration: 240,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: nextScale,
        damping: 20,
        stiffness: 180,
        mass: 0.8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isVisible, opacity, scale]);

  return {
    opacity,
    transform: [{scale}],
  };
};

const ListItem = ({item, isVisible}) => {
  const {theme, isLightTheme} = useTheme();
  const date = new Date(item.createdAt);
  const formattedDate = date.toLocaleString();

  const navigation = useNavigation(); // Initialize navigation

  const animatedStyle = useCardAnimation(isVisible);
  const maxLength = 20;
  const formatAmount = amount => {
    return Number(amount).toFixed(2);
  };

  return (
    <>
      {/* <Animated.View style={[styles.horizontalCardContainer, rStyle, { backgroundColor: theme.contentBox }]}> */}
      <Animated.View
        style={[
          styles.horizontalCardContainer,
          animatedStyle,
          {backgroundColor: theme.contentBox},
        ]}>
        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Date/Time</Text>
            <View style={styles.spaceBwText} />
            <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
          </View>
          <View style={styles.spaceBwText} />

          <View style={styles.endRow}>
            <View style={styles.endColumn}>
              <Text style={TextStyle(theme).startText}></Text>
              <Text style={TextStyle(theme).endboldText}></Text>
            </View>
          </View>
        </View>
        <View style={styles.spaceVerticalSmall} />

        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Description</Text>
            <View style={styles.spaceBwText} />
            <Text style={[TextStyle(theme).endboldText]}>
              {item.description}
            </Text>
          </View>
        </View>
        <View style={styles.spaceVerticalSmall} />

        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Ticket ID</Text>
            <View style={styles.spaceBwText} />
            <Text style={[TextStyle(theme).endboldText]}>
              {item?.txnId && item.txnId.length > maxLength
                ? item.txnId.substring(0, maxLength) + '...'
                : item?.txnId || ''}
            </Text>
          </View>
        </View>
        <View style={styles.spaceVerticalSmall} />
        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Current Balance</Text>
            <View style={styles.spaceBwText} />
            <Text style={TextStyle(theme).endboldText}>
              {formatAmount(item.balance)}
            </Text>
          </View>
          <View style={styles.spaceBwText} />

          <View style={styles.endRow}>
            <View style={styles.endColumn}>
              <Text style={TextStyle(theme).startText}>Debit/Credit</Text>
              <Text style={TextStyle(theme).endboldText}>
                {formatAmount(item.debitCreditAmt)}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.spaceVerticalSmall} />
        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Status</Text>
            <View style={styles.spaceBwText} />
            <View style={styles.statusBg}>
              <Text style={TextStyle(theme).greenStatus}>
                {item.status === 1 ? 'Executed' : 'Pending'}
              </Text>
            </View>
          </View>
          <View style={styles.endRow}>
            <View style={styles.endColumn}>
              <Text style={TextStyle(theme).startText}>Action</Text>
              <View style={styles.spaceBwText} />
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('ViewTransaction', {
                    requestId: item.requestId,
                    subject: item.subject,
                  });
                }}>
                <View style={styles.actionBg}>
                  <Text style={TextStyle(theme).viewButtonText}> View </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Animated.View>
      <View style={{width: 10}} />
      {/* <View style={{ height: 10 }} /> */}
    </>
  );
};

const PendingListItem = ({item, isVisible}) => {
  const {theme, isLightTheme} = useTheme();
  const date = new Date(item.createdAt);
  const formattedDate = date.toLocaleString();

  const navigation = useNavigation();

  const animatedStyle = useCardAnimation(isVisible);
  const maxLength = 20;

  const formatAmount = amount => {
    return Number(amount).toFixed(2);
  };

  return (
    <>
      <Animated.View
        style={[
          styles.horizontalCardContainer,
          animatedStyle,
          {backgroundColor: theme.contentBox},
        ]}>
        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Date/Time</Text>
            <View style={styles.spaceBwText} />
            <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
          </View>
          <View style={styles.spaceBwText} />

          <View style={styles.endRow}>
            <View style={styles.endColumn}>
              <Text style={TextStyle(theme).startText}></Text>
              <Text style={TextStyle(theme).endboldText}></Text>
            </View>
          </View>
        </View>
        <View style={styles.spaceVerticalSmall} />

        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Description</Text>
            <View style={styles.spaceBwText} />
            <Text style={TextStyle(theme).endboldText}>{item.description}</Text>
          </View>
          <View style={styles.spaceBwText} />
          <View style={styles.endRow}>
            <View style={styles.endColumn}>
              <Text style={TextStyle(theme).startText}></Text>
              <Text style={TextStyle(theme).endboldText}></Text>
            </View>
          </View>
        </View>

        <View style={styles.spaceVerticalSmall} />

        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Ticket ID</Text>
            <View style={styles.spaceBwText} />
            <Text style={[TextStyle(theme).endboldText]}>
              {item?.txnId && item.txnId.length > maxLength
                ? item.txnId.substring(0, maxLength) + '...'
                : item?.txnId || ''}
            </Text>
          </View>
        </View>
        <View style={styles.spaceVerticalSmall} />
        <View style={styles.rowStyle}>
          <View>
            <Text style={TextStyle(theme).startText}>Debit/Credit</Text>
            <View style={styles.spaceBwText} />
            <Text style={TextStyle(theme).endboldText}>
              {formatAmount(item.debitCreditAmt)}
            </Text>
          </View>
          <View style={styles.spaceBwText} />

          <View style={styles.endRow}>
            <View style={styles.endColumn}>
              <Text style={TextStyle(theme).startText}></Text>
              <Text style={TextStyle(theme).endboldText}></Text>
            </View>
          </View>
        </View>
        <View style={styles.spaceVerticalSmall} />
        <View style={styles.rowStyle}>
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
          <View style={styles.endRow}>
            <View style={styles.endColumn}>
              <Text style={TextStyle(theme).startText}>Action</Text>
              <View style={styles.spaceBwText} />
              <TouchableOpacity
                onPress={() => {
                  navigation.navigate('ViewPendingTransaction', {
                    txnId: item.txnId,
                  });
                }}>
                <View style={styles.actionBg}>
                  <Text style={TextStyle(theme).viewButtonText}> View </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Animated.View>
      <View style={{width: 10}} />
    </>
  );
};

const Details = ({item}) => {
  const {theme} = useTheme();

  const dataZero = [
    {
      label: 'Current Balance',
      value: item.initialBalance,
      currency: item.currency,
    },
  ];
  const dataOne = [
    {
      label: 'Account Type',
      value: item.corporateAccType ? item.corporateAccType : item.accountType,
    },
    {label: 'Status', value: item.status === 1 ? 'Active' : 'Inactive'},
    {label: 'Currency', value: item.currency},
  ];

  const dataTwo = [
    {label: 'Account Owner', value: item.accountOwner},
    {label: 'Company Name', value: item.companyName},
  ];

  const formatValue = value =>
    value !== null && value !== undefined
      ? parseFloat(value).toFixed(2)
      : '0.00';

  return (
    <View style={styles.detailsContainer}>
      <View style={styles.rowContainer}>
        {dataZero.map((info, index) => (
          <View key={index} style={styles.infoBox(theme)}>
            <Text style={TextStyle(theme).startText}>{info.label}</Text>
            <View style={styles.spaceBwText} />
            <Text style={TextStyle(theme).endboldText}>
              {info.currency || ''} {formatValue(info.value)} (
              {info.currency || ''} {formatValue(info.value)} available)
            </Text>
          </View>
        ))}
      </View>
      <View style={styles.rowContainer}>
        {dataOne.map((info, index) => (
          <View key={index} style={styles.infoBox(theme)}>
            <Text style={TextStyle(theme).startText}>{info.label}</Text>
            <View style={styles.spaceBwText} />
            <Text style={TextStyle(theme).endboldText}>
              {info.value || 'N/A'}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const handleDownloadPDF = async (accOptions, completedTransactionDetails) => {
  try {
    if (!accOptions || accOptions.length === 0) {
      ToastAndroid.show(
        'No data available to generate PDF.',
        ToastAndroid.SHORT,
      );
      return;
    }

    const timestamp = new Date().getTime();
    const base64Image =
      'data:image/png;base64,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';

    const tableRowforAcc = accOptions
      .map(
        item => `
            <tr>
                <td>${item.label}</td>
                <td>${item.accType}</td>
                <td>${item.currency}</td>
                <td>${item.initialBalance}</td>  
                <td>${item.initialBalance}</td>
                <td>${item.status === 1 ? 'Active' : 'Inactive'}</td>
            </tr>
        `,
      )
      .join('');

    const tableRowforTransaction = completedTransactionDetails
      .map(
        item => `
            <tr>
                <td>${item.createdAt}</td>
                <td>${item.txnId}</td>
                <td>${item.description}</td>
                <td>${item.debitCreditAmt}</td>  
                <td>${item.balance}</td>
                <td>${item.status === 1 ? 'Active' : 'Inactive'}</td>
            </tr>
        `,
      )
      .join('');

    const html = `
            <html>
            <head>
            <style>
            @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400&display=swap');
            @page {
                size: A4;
                margin: 20px;
            }
            body { 
                font-family: 'DM Sans', sans-serif; 
                padding: 20px;
                margin: 0 auto;
                max-width: 800px;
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
            <h2>Accounts</h2>
                <table class="accounts-table">
                    <tr>
                        <th>Account Number</th>
                        <th>Account Type</th>
                        <th>Currency</th>
                        <th>Current Balance</th>
                        <th>Available Balance</th>
                        <th>Status</th>
                    </tr>
                    ${tableRowforAcc}
                </table>

                <h2>Transactions</h2>
                <table class="transactions-table">
                    <tr>
                        <th>Date</th>
                        <th>Transaction ID</th>
                        <th>Description</th>
                        <th>Debit/Credit</th>
                        <th>Current Balance</th>
                        <th>Status</th>
                    </tr>
                    ${tableRowforTransaction}
                </table>
            </body>
            </html>
        `;

    await generatePdfFromHtml({
      html,
      fileName: `User_Accounts_Transaction_Report_${timestamp}`,
    });
  } catch (error) {
    ToastAndroid.show(`Error: ${error.message}`, ToastAndroid.LONG);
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

const AccountView = ({openDrawer = () => {}}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [containerHeight, setContainerHeight] = useState(0);

  const [viewableItems, setViewableItems] = useState([]);

  const [viewablePendingItems, setViewablePendingItems] = useState([]);
  const [viewableCompletedItems, setViewableCompletedItems] = useState([]);

  const toastRef = useRef(null);
  const [data, setData] = useState([]);
  const [userAccounts, setUserAccounts] = useState([]);
  const [completedTransactions, setCompletedTransactions] = useState([]);
  const [pendingTransactions, setPendingTransactions] = useState([]);

  const {theme, isLightTheme} = useTheme();
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);

  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [selectedBalance, setSelectedBalance] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState(null);
  const [showAllTransactions, setShowAllTransactions] = useState(false);

  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const userAccount = userAccounts || [];
  const completedTransaction = completedTransactions || [];
  const pendingTransaction = pendingTransactions || [];
  const [showPending, setShowPending] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filteredTransactionList, setFilteredTransactionList] =
    useState(completedTransaction);
  const [filteredPendingTransactionList, setFilteredPendingTransactionList] =
    useState(pendingTransaction);

  const debouncedFromDate = useDebounce(fromDate, 500);
  const debouncedToDate = useDebounce(toDate, 500);

  // const onViewableItemsChanged = ({ viewableItems }) => {
  //     setViewableItems(viewableItems.map((item) => item.item.id));
  // };

  const onViewablePendingItemsChanged = useCallback(({viewableItems}) => {
    if (Array.isArray(viewableItems)) {
      setViewablePendingItems(viewableItems.map(v => v.item.id));
    }
  }, []);

  const onViewableCompletedItemsChanged = useCallback(({viewableItems}) => {
    if (Array.isArray(viewableItems)) {
      setViewableCompletedItems(viewableItems.map(v => v.item.id));
    }
  }, []);

  const renderPendingItem = useCallback(
    ({item}) => (
      <PendingListItem
        item={item}
        isVisible={viewablePendingItems.includes(item.id)}
      />
    ),
    [viewablePendingItems],
  );

  // const renderCompletedItem = useCallback(
  //     ({ item }) => (
  //         <ListItem
  //             item={item}
  //             isVisible={viewableCompletedItems.includes(item.id)}
  //         />
  //     ),
  //     [viewableCompletedItems]
  // );

  const renderCompletedItem = ({item}) => {
    if (item.isViewAll) {
      return (
        <TouchableOpacity
          style={[styles.viewAllCard, {backgroundColor: theme.background}]}
          onPress={() =>
            navigation.navigate('AllTransactionsScreen', {
              data: completedTransaction,
            })
          }>
          <Text style={[styles.viewAllText, {color: theme.text.heading}]}>
            View All →
          </Text>
        </TouchableOpacity>
      );
    }

    return (
      <ListItem
        item={item}
        isVisible={viewableCompletedItems.includes(item.id)}
        layoutMode="horizontal"
      />
      // <View style={{ backgroundColor: theme.background, padding: 10, margin: 5, borderRadius: 10 }}> <Text>hellow</Text> </View>
    );
  };

  const handleBackToMainPage = () => {
    navigation.reset({
      index: 0,
      routes: [{name: 'MainPage', params: {tab: '0'}}],
    });
  };

  useEffect(() => {
    const backAction = () => {
      handleBackToMainPage();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const handleDateSelection = (selectedDate, type) => {
    console.log('Selected Date:', selectedDate);

    if (type === 'from') {
      if (toDate && selectedDate > toDate) {
        toastRef.current?.show(
          'From Date cannot be greater than To Date',
          'error',
          400,
        );
        return;
      }
      setFromDate(selectedDate);
    } else {
      if (fromDate && selectedDate < fromDate) {
        toastRef.current?.show(
          'To Date must be greater than From Date',
          'error',
          400,
        );
        return;
      }
      setToDate(selectedDate);
    }
  };

  useEffect(() => {
    if (debouncedFromDate && !debouncedToDate) {
      console.log('Calling API with From Date:', debouncedFromDate);
      handleGetUserTransactionwithFilter(
        selectedAccount,
        debouncedFromDate,
        null,
        setIsLoading,
        setUserAccounts,
        setCompletedTransactions,
        setPendingTransactions,
        toastRef,
      );
    } else if (!debouncedFromDate && debouncedToDate) {
      console.log('Calling API with To Date:', debouncedToDate);
      handleGetUserTransactionwithFilter(
        selectedAccount,
        null,
        debouncedToDate,
        setIsLoading,
        setUserAccounts,
        setCompletedTransactions,
        setPendingTransactions,
        toastRef,
      );
    } else if (debouncedFromDate && debouncedToDate) {
      console.log(
        'Calling API with Both Dates:',
        debouncedFromDate,
        debouncedToDate,
      );
      handleGetUserTransactionwithFilter(
        selectedAccount,
        debouncedFromDate,
        debouncedToDate,
        setIsLoading,
        setUserAccounts,
        setCompletedTransactions,
        setPendingTransactions,
        toastRef,
      );
    }
  }, [debouncedFromDate, debouncedToDate]);

  useEffect(() => {
    setFilteredTransactionList(completedTransaction);
  }, [completedTransaction]);

  useFocusEffect(
    useCallback(() => {
      handleGetAccountNum(setIsLoading, setData, toastRef);
    }, []),
  );

  const accOptions = data.length
    ? data.map(item => ({
        id: item.id,
        initialBalance: parseFloat(item.initialBalance) || 0,
        balance: `${item.currency} ${
          parseFloat(item.initialBalance).toFixed(2) || '0.00'
        }`,
        label: item.accountNumber,
        currency: item.currency,
        accType: item.corporateAccType
          ? item.corporateAccType
          : item.accountType,
        status: item.status,
        value: item.accountNumber,
      }))
    : [
        {
          id: '0',
          label: 'No accounts found',
          balance: '',
          accType: '',
          value: '',
          initialBalance: '',
          currency: '',
          status: '',
        },
      ];

  const completedTransactionDetails = completedTransactions.length
    ? completedTransactions.map(item => ({
        id: item.id,
        createdAt: item.createdAt
          ? new Date(item.createdAt.replace('Z', '')).toLocaleString('en-US', {
              year: 'numeric',
              month: 'short',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: true,
            })
          : 'Invalid Date',
        txnId: item.txnId,
        description: item.description,
        debitCreditAmt: item.debitCreditAmt,
        balance: item.balance,
        status: item.status,
      }))
    : [
        {
          id: '0',
          createdAt: '',
          txnId: '',
          description: '',
          debitCreditAmt: '',
          balance: '',
          status: '',
        },
      ];

  useEffect(() => {
    if (data.length > 0 && !selectedAccount) {
      const firstAccount = data[0];

      setSelectedAccount(firstAccount.accountNumber);
      setSelectedBalance(firstAccount.initialBalance);
      setSelectedCurrency(firstAccount.currency);

      console.log('Initial account selected:', firstAccount.accountNumber);

      handleGetUserTransaction(
        firstAccount.accountNumber,
        setIsLoading,
        setUserAccounts,
        setCompletedTransactions,
        setPendingTransactions,
        toastRef,
      );
    }
  }, [data]);

  const handleSelectAccount = accountNumber => {
    const selected = data.find(acc => acc.accountNumber === accountNumber);

    if (selected) {
      setSelectedAccount(selected.accountNumber);
      setSelectedBalance(selected.initialBalance);
      setSelectedCurrency(selected.currency);
    }

    console.log('User selected account:', accountNumber);
    handleGetUserTransaction(
      accountNumber,
      setIsLoading,
      setUserAccounts,
      setCompletedTransactions,
      setPendingTransactions,
      toastRef,
    );
  };

  // const renderPendingItem = useCallback(({ item }) => (
  //     <PendingListItem item={item} isVisible={viewableItems.includes(item.id)} />
  // ), [viewableItems]);

  const handleSearch = text => {
    setSearchText(text);
    if (!text.trim()) {
      setFilteredTransactionList(completedTransaction);
      setFilteredPendingTransactionList(pendingTransaction);
      return;
    }

    if (showPending) {
      const filteredData = pendingTransaction.filter(item =>
        item.txnId?.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredPendingTransactionList(filteredData);
    } else {
      const filteredData = completedTransaction.filter(item =>
        item.txnId?.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredTransactionList(filteredData);
    }
  };

  useEffect(() => {
    setFilteredPendingTransactionList(pendingTransaction);
  }, [pendingTransaction]);

  const ITEMS_PER_PAGE = 10;
  const [page, setPage] = useState(1);
  const [visibleData, setVisibleData] = useState([]);
  const [displayedList, setDisplayedList] = useState([]);

  const previewLimit = 5;

  const previewItems = completedTransaction.slice(0, previewLimit);
  //   const displayedList = [...completedTransaction.slice(0, previewLimit), { isViewAll: true }];

  useEffect(() => {
    const limitedList = filteredTransactionList.slice(0, 5);
    const withViewAll = [...limitedList, {id: 'view-all', isViewAll: true}];
    setDisplayedList(withViewAll);
  }, [filteredTransactionList]);

  useEffect(() => {
    const initial = filteredTransactionList.slice(0, ITEMS_PER_PAGE);
    setVisibleData(initial);
  }, [filteredTransactionList]);

  const handleLoadMore = () => {
    const start = page * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const nextItems = filteredTransactionList.slice(start, end);

    if (nextItems.length > 0) {
      setVisibleData(prev => [...prev, ...nextItems]);
      setPage(prev => prev + 1);
    }
  };

  const viewAllItem = {isViewAll: true};

  // const displayedList = useMemo(() => {
  //     if (!Array.isArray(visibleData)) return [];

  //     const list = [...visibleData];
  //     if (visibleData.length >= filteredTransactionList.length) {
  //         list.push({ isViewAll: true });
  //     }
  //     return list;
  // }, [visibleData, filteredTransactionList]);

  const showShimmer = isLoading || (data.length > 0 && !selectedAccount);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: theme.background}}>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={isLightTheme ? 'dark-content' : 'light-content'}
      />
      {/* <Loader visible={isLoading} /> */}
      <ToastNotification ref={toastRef} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}>
        <ScrollView
          style={{height: screenHeight * 0.9}}
          contentContainerStyle={{flexGrow: 1}}>
          <View style={styles.fullPadding}>
            <View style={styles.header}>
              <TouchableOpacity
                onPress={() => handleBackToMainPage()}
                style={styles.backIcon}>
                {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
              </TouchableOpacity>
              <Text style={TextStyle(theme).title}>Accounts</Text>
              <TouchableOpacity onPress={openDrawer} style={styles.menuIcon}>
                {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
              </TouchableOpacity>
            </View>

            <View style={styles.spaceVerticalHalf}></View>
            {showShimmer ? (
              <>
                <Animated.View
                  style={[
                    styles.horizontalCardcontainer,
                    {backgroundColor: theme.contentBox},
                  ]}>
                  <View style={styles.rowStyle}>
                    <ShimmerPlaceholder style={styles.shimmerBox} />
                  </View>
                </Animated.View>
                <View style={styles.spaceVerticalHalf}></View>
                <Animated.View
                  style={[
                    styles.horizontalCardcontainer,
                    {backgroundColor: theme.contentBox},
                  ]}>
                  <View style={styles.rowStyle}>
                    <ShimmerPlaceholder style={styles.shimmerBox} />
                  </View>
                </Animated.View>
                <View style={styles.spaceVerticalHalf}></View>

                <View style={styles.rowStyle}>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerSmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                  <View style={styles.minorSpace}></View>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerSmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                  <View style={styles.minorSpace}></View>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerSmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                </View>
                <View style={styles.spaceVerticalHalf}></View>

                <View style={styles.rowStyle}>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerVerySmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                  <View style={styles.minorSpace}></View>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerVerySmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                </View>
                <View style={styles.spaceVerticalHalf}></View>

                <View style={styles.rowStyle}>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerVerySmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                  <View style={styles.minorSpace}></View>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerVerySmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                </View>
                <View style={styles.spaceVerticalHalf}></View>

                <View style={styles.rowStyle}>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerVerySmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                  <View style={styles.minorSpace}></View>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerVerySmall,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                  </Animated.View>
                </View>
                <View style={styles.spaceVerticalHalf}></View>
                <View style={styles.rowStyle}>
                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerHeight,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>
                  </Animated.View>
                  <View style={styles.minorSpace}></View>
                  <View style={styles.minorSpace}></View>

                  <Animated.View
                    style={[
                      styles.horizontalCardcontainerHeight,
                      {backgroundColor: theme.contentBox},
                    ]}>
                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxHeight} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

                    <View style={styles.rowStyle}>
                      <ShimmerPlaceholder style={styles.shimmerBoxSmall} />
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>
                  </Animated.View>
                </View>
              </>
            ) : (
              <>
                <View style={{flexDirection: 'column'}}>
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                    }}>
                    <TouchableOpacity
                      style={styles.dropdown(theme)}
                      onPress={() => {
                        if (data.length) setIsDropdownVisible(true);
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          width: '100%',
                          paddingRight: 5,
                        }}>
                        <View style={{flexDirection: 'column'}}>
                          <Text style={TextStyle(theme).editProfileText}>
                            Account
                          </Text>
                          <Text style={TextStyle(theme).dropdownText}>
                            {selectedAccount
                              ? `${selectedAccount} (${selectedCurrency} ${parseFloat(
                                  selectedBalance,
                                ).toFixed(2)})`
                              : 'No Account'}
                          </Text>
                        </View>

                        <DropdownIcon />
                      </View>
                    </TouchableOpacity>

                    <Modal
                      visible={isDropdownVisible}
                      transparent
                      animationType="fade">
                      <TouchableOpacity
                        style={styles.modalOverlay}
                        onPress={() => setIsDropdownVisible(false)}>
                        <View style={styles.modalContent}>
                          <FlatList
                            data={accOptions}
                            keyExtractor={item => item.id.toString()}
                            renderItem={({item}) => (
                              <TouchableOpacity
                                style={styles.modalItem}
                                onPress={() => {
                                  if (item.id !== '0')
                                    handleSelectAccount(item.label);
                                  setIsDropdownVisible(false);
                                }}>
                                <View style={{flexDirection: 'column'}}>
                                  <Text style={styles.modalText}>
                                    {item.label}
                                  </Text>
                                  <View style={{flexDirection: 'row'}}>
                                    <Text style={styles.modalTextSmall}>
                                      {item.balance}
                                    </Text>
                                  </View>
                                  <Text style={styles.modalTextSmall}>
                                    {item.corporateAccType
                                      ? item.corporateAccType
                                      : item.accType}
                                  </Text>
                                </View>
                              </TouchableOpacity>
                            )}
                          />
                        </View>
                      </TouchableOpacity>
                    </Modal>
                  </View>
                </View>
                <View style={styles.spaceVerticalSmall} />

                {userAccount.length > 0 ? (
                  <View style={styles.flatListContainer}>
                    {userAccount.map(item => (
                      <Details key={item.id} item={item} isVisible={true} />
                    ))}
                  </View>
                ) : (
                  <>
                    <View style={styles.spaceVerticalSmall} />

                    <View
                      style={[
                        styles.noRecordContainer,
                        {backgroundColor: theme.contentBox},
                      ]}>
                      <NoRecordIcon width={30} height={30} />
                      <View style={styles.spaceVerticalSmall}></View>
                      <Text style={TextStyle(theme).noRecord}>
                        No Records Found
                      </Text>
                    </View>
                    <View style={styles.spaceVerticalSmall} />
                  </>
                )}

                <View style={styles.spaceVerticalSmall} />

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                  }}>
                  <View style={{justifyContent: 'center'}}>
                    <TouchableOpacity
                      onPress={() => {
                        handleDownloadPDF(
                          accOptions,
                          completedTransactionDetails,
                        );
                      }}>
                      <View style={styles.button}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                          }}>
                          <DownloadIcon />
                          <View style={styles.spaceWidth} />
                          <Text style={TextStyle(theme).viewButtonText}>
                            Download
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </View>
                  <View style={{justifyContent: 'center'}}>
                    <TouchableOpacity
                      onPress={() => {
                        navigation.navigate('Request New Account');
                      }}>
                      <View style={styles.button}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                          }}>
                          <CreateTicketIcon />
                          <View style={styles.spaceWidth} />
                          <Text style={TextStyle(theme).viewButtonText}>
                            New Account
                          </Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.spaceVerticalHalf} />

                {userAccount.length > 0 ? (
                  <View style={{flexDirection: 'column'}}>
                    <View style={{flexDirection: 'row'}}>
                      <View style={{flex: 1, justifyContent: 'center'}}>
                        <View style={{paddingHorizontal: 8}}>
                          <TouchableOpacity
                            onPress={() => setShowPending(!showPending)}
                            style={[
                              styles.pendingListContainer,
                              {
                                backgroundColor: theme.contentBox,
                                borderColor: showPending ? '#FD5' : '#F5F5F5',
                                borderWidth: 1,
                              },
                            ]}>
                            <Text style={TextStyle(theme).pendingText}>
                              Pending items
                            </Text>

                            {isLightTheme ? (
                              <DropdownIcon />
                            ) : (
                              <DropdownDarkIcon />
                            )}
                          </TouchableOpacity>
                        </View>
                      </View>
                      <View style={{flex: 1, justifyContent: 'center'}}>
                        <KeyboardAvoidingView
                          style={{flex: 1}}
                          behavior={
                            Platform.OS === 'ios' ? 'padding' : undefined
                          }>
                          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                            <SearchBar
                              label="Search by ID"
                              onSearch={handleSearch}
                            />
                          </TouchableWithoutFeedback>
                        </KeyboardAvoidingView>
                      </View>
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>
                    <View style={{flexDirection: 'row'}}>
                      <View style={{flex: 1, justifyContent: 'center'}}>
                        <CustomDatePicker
                          label="From"
                          selectedDate={fromDate}
                          onSelectDate={date =>
                            handleDateSelection(date, 'from')
                          }
                        />
                      </View>
                      <View style={styles.spaceBwText} />
                      <View style={{flex: 1, justifyContent: 'center'}}>
                        <CustomDatePicker
                          label="To"
                          selectedDate={toDate}
                          onSelectDate={date => handleDateSelection(date, 'to')}
                        />
                      </View>
                    </View>
                  </View>
                ) : null}

                {showPending &&
                  (pendingTransaction.length > 0 ? (
                    <>
                      <View style={styles.spaceVerticalHalf} />

                      <View style={styles.flatListContainerTwo}>
                        <FlatList
                          data={filteredPendingTransactionList}
                          nestedScrollEnabled={true}
                          renderItem={renderPendingItem}
                          keyboardShouldPersistTaps="handled"
                          keyExtractor={(item, index) =>
                            item.id ? item.id.toString() : `txn-${index}`
                          }
                          onViewableItemsChanged={onViewablePendingItemsChanged}
                          viewabilityConfig={{itemVisiblePercentThreshold: 50}}
                          horizontal
                          showsHorizontalScrollIndicator={false}
                          initialNumToRender={5}
                          maxToRenderPerBatch={5}
                          contentContainerStyle={{paddingHorizontal: 10}}
                          scrollEventThrottle={16}
                          onStartShouldSetResponderCapture={() => true}
                        />
                      </View>
                    </>
                  ) : (
                    <>
                      <View style={styles.spaceVerticalHalf} />
                      <View
                        style={[
                          styles.noRecordContainer,
                          {backgroundColor: theme.contentBox},
                        ]}>
                        <NoRecordIcon width={30} height={30} />
                        <View style={styles.spaceVerticalSmall}></View>
                        <Text style={TextStyle(theme).noRecord}>
                          No Records Found
                        </Text>
                      </View>
                    </>
                  ))}

                <View style={styles.spaceVerticalHalf} />

                {!showPending &&
                  (completedTransaction.length > 0 ? (
                    <View
                      style={[
                        styles.flatListContainerTwo,
                        {height: containerHeight},
                      ]}
                      onLayout={event =>
                        setContainerHeight(event.nativeEvent.layout.height)
                      }>
                      <FlatList
                        data={displayedList}
                        horizontal
                        nestedScrollEnabled={true}
                        renderItem={renderCompletedItem}
                        keyExtractor={(item, index) =>
                          item.id ? item.id.toString() : `viewall-${index}`
                        }
                        onViewableItemsChanged={onViewableCompletedItemsChanged}
                        viewabilityConfig={{itemVisiblePercentThreshold: 50}}
                        showsHorizontalScrollIndicator={false}
                        initialNumToRender={6}
                        maxToRenderPerBatch={6}
                        contentContainerStyle={{paddingHorizontal: 10}}
                        scrollEventThrottle={16}
                        keyboardShouldPersistTaps="handled"
                        onStartShouldSetResponderCapture={() => true}
                      />
                    </View>
                  ) : (
                    <View
                      style={[
                        styles.noRecordContainer,
                        {backgroundColor: theme.contentBox},
                      ]}>
                      <NoRecordIcon width={30} height={30} />
                      <View style={styles.spaceVerticalSmall} />
                      <Text style={TextStyle(theme).noRecord}>
                        No Records Found
                      </Text>
                    </View>
                  ))}
              </>
            )}

            <View style={styles.spaceVertical} />
            <View style={styles.spaceVertical} />
            <View style={styles.spaceVertical} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {!isLoading && <View></View>}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  horizontalCardcontainer: {
    width: screenWidth * 0.92,
    padding: 20,
    borderRadius: 10,
  },
  horizontalCardcontainerSmall: {
    width: screenWidth * 0.28,
    height: 75,
    padding: 20,
    borderRadius: 10,
  },
  horizontalCardcontainerVerySmall: {
    width: screenWidth * 0.45,
    height: 50,
    padding: 20,
    borderRadius: 10,
  },
  horizontalCardcontainerHeight: {
    width: screenWidth * 0.55,
    height: 250,
    padding: 20,
    borderRadius: 10,
  },
  pendingListContainer: {
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    position: 'relative',
    height: 45,
    width: screenWidth * 0.425,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  shimmerBox: {
    width: '100%',
    height: 15,
    borderRadius: 5,
  },
  shimmerBoxSmall: {
    width: '90%',
    height: 15,
    borderRadius: 5,
  },

  shimmerBoxHeight: {
    width: '50%',
    height: 15,
    borderRadius: 5,
  },

  backIcon: {
    position: 'absolute',
    left: 6,
    zIndex: 100,
  },

  menuIcon: {
    position: 'absolute',
    right: 10, // Ensures icon is always at the left
  },
  button: {
    backgroundColor: '#FFDD55',
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    width: screenWidth * 0.43,
    height: screenHeight * 0.05,
    borderRadius: 5,
  },
  detailsContainer: {
    borderRadius: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40, // Set fixed height
    position: 'relative',
  },
  infoBox: theme => ({
    flex: 1,
    minWidth: '30%', // Ensures spacing across different screen sizes
    padding: 10,
    backgroundColor: theme.contentBox,
    borderColor: '#FFDD55',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5, // Spacing between boxes
  }),
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 2,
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
    fontSize: 15,
    color: '#000',
    fontFamily: 'DMSans-Regular',
  },
  modalTextSmall: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'DMSans-Regular',
  },

  dropdown: theme => ({
    height: screenWidth * 0.18,
    width: screenWidth * 0.9,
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
    justifyContent: 'space-around',
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 30,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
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

  filterContainer: {
    minWidth: 65,
    paddingVertical: 7,
    borderWidth: 2,
    paddingHorizontal: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  horizontalCardContainer: {
    width: screenWidth * 0.62,
    height: screenHeight * 0.34,
    padding: 20,
    borderRadius: 15,
  },
  fullPadding: {
    padding: 15,
  },
  endRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
  },
  endColumn: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
  },
  startRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
  },
  absoluteBg: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    alignContent: 'flex-end',
  },
  elipseStyle: {
    position: 'absolute',
    height: 250,
    width: 500,
  },
  noRecordContainer: {
    width: '100%', // Ensure it spans the full width
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    padding: moderateScale(30), // Adjust padding
    borderRadius: moderateScale(15),
    backgroundColor: '#F5F5F5',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },

  startText: {
    color: '#000',
    fontWeight: '300',
    fontSize: 11,

    fontFamily: 'DMSans-Regular',
    textAlign: 'left',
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
    backgroundColor: '#FFD7001A', // Light transparent yellow
    borderColor: '#FFC107', // Bright yellow border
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
    paddingHorizontal: 6, // Slightly increased for better touch area
    paddingVertical: 5,
    borderWidth: 1,
  },

  subTitleBg: {
    width: screenWidth * 0.45,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 8,
  },

  rowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    borderRadius: 50,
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
    paddingTop: 50,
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
    justifyContent: 'center',
    elevation: 3,
    borderColor: '#FFDD55',
  },
  selectedIconStyle: {
    width: 25,
    height: 25,
  },

  space: {
    width: 10,
  },
  minorSpace: {
    width: 5,
  },
  spaceVertical: {
    height: 25,
  },
  spaceVerticalSmall: {
    height: 5,
  },
  spaceVerticalHalf: {
    height: 12,
  },
  box: {
    flex: 1,
    justifyContent: 'center',
    resizeMode: 'cover',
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
  spaceBwText: {
    height: 5,
  },
  spaceWidth: {
    width: 5,
  },
  profileImgBg: {
    height: 50,
    width: 50,
    borderRadius: 50,
  },
  svgBackground: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0, // Ensures the background is behind the content
  },
  subBgBackground: {
    ...StyleSheet.absoluteFillObject, // Makes the SVG cover the entire container
    zIndex: 0,
  },
  cardContainer: {
    aspectRatio: 1,
    position: 'relative',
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
});

export default AccountView;
