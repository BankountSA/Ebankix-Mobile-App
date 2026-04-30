import { View, Text, StatusBar, Animated, Easing, Modal, Image, TouchableOpacity, StyleSheet, ImageBackground, Dimensions, ScrollView, TextInput, BackHandler, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation, useFocusEffect } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import Dropdown from '../../../utils/dropdown';
import SearchBar from '../../../utils/search';
import CustomDatePicker from '../../../utils/datePicker';
import { handleTicketList } from '../supportController';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { FlatList } from 'react-native-gesture-handler';
import CreateTicketIcon from '../../../styles/commonSVG/support/createIcon';
import { handleCreateTicket } from './outgoingController';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Formik } from 'formik';
import { createTicketValidationSchema } from '../../../utils/validate';
import { CancelButton, SubmitButton } from '../../../styles/button';
import ToastNotification from '../../../utils/toast/toastNotification';
import NoRecordIcon from '../../../styles/commonSVG/support/noRecord';
import { handleTicketListWithFilter } from './outgoingController';
import moment from 'moment';
import * as Animatable from 'react-native-animatable'

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const ListItem = ({ item, index, isVisible }) => {

    const { theme, isLightTheme } = useTheme();

    const navigation = useNavigation(); // Initialize navigation

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    return (
        <Animatable.View
            animation="fadeInRight"
            duration={500}
            delay={index * 150}
            style={[styles.horizontalCardContainer, { backgroundColor: theme.contentBox }]}
        >
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Date/Time</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{item.createdAt}</Text>
                </View>
                <View style={styles.spaceBwText} />

                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>To</Text>
                        <Text style={TextStyle(theme).endboldText}>Administrator</Text>
                    </View>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />

            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Ticket ID</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={[TextStyle(theme).endboldText]}>{item.ticketId}</Text>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Subject</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={[TextStyle(theme).endboldText]}>{item.subject}</Text>
                </View>

                <View style={styles.endRow}>
                    <View style={styles.endColumn}>
                        <Text style={TextStyle(theme).startText}>Action</Text>
                        <View style={styles.spaceBwText} />
                        <TouchableOpacity onPress={() => navigation.navigate('OutChatView', { itemId: item.ticketId })}>
                            <View style={styles.actionBgTwo}><Text style={TextStyle(theme).viewButtonText}> Chat </Text></View>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <View style={styles.spaceVerticalSmall} />

        </Animatable.View>
    );
};

export default function Outgoing() {

    const [viewableItems, setViewableItems] = useState([]);
    const toastRef = useRef(null);
    const [data, setData] = useState([]);
    const [createTicket, setCreateTicket] = useState(false);
    const filters = ["Today", "Past 3 Days", "This Week"];
    const [slideAnim] = useState(new Animated.Value(-300));
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);

    const [fromDate, setFromDate] = useState(null);
    const [toDate, setToDate] = useState(null);

    const flatListRef = useRef(null);
    const debounceTimer = useRef(null);
    const [ticketIds, setTicketIds] = useState([]);

    const [searchText, setSearchText] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [selectedFilter, setSelectedFilter] = useState({ label: "All", value: "all" });

    useFocusEffect(
        useCallback(() => {
            setFromDate(null);
            setToDate(null);
            setSelectedFilter({ label: "All", value: "all" });
            setSearchText('');
            handleTicketList("outgoing", setData, setFilteredData, setIsLoading, toastRef, setTicketIds);
        }, [])
    );

    const onViewableItemsChanged = ({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    };

    const handleDateSelection = (date, type) => {
        console.log("Selected Date:", date);

        if (type === "from") {
            const formattedFromDate = moment(date).format("YYYY-MM-DD");
            setFromDate(formattedFromDate);

        } else {
            const formattedToDate = moment(date).format("YYYY-MM-DD");
            setToDate(formattedToDate);
        }
    };

    useEffect(() => {
        if (fromDate && toDate) {
            console.log("Both dates updated, calling API...", fromDate, toDate);
            handleTicketListWithFilter("incoming", fromDate, toDate, setData, setFilteredData, setIsLoading, toastRef);
        }
    }, [fromDate, toDate]);

    const handleSearch = (text) => {
        console.log("Search Input:", text);
        setSearchText(text);

        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            console.log("Filtering data after debounce...");
            filterData(text, selectedFilter);
        }, 300);
    };

    useEffect(() => {
        filterData(searchText, selectedFilter);
    }, [selectedFilter]);

    const handleSelection = (selected) => {
        setSelectedFilter(selected);
    };

    const filterData = (text, filter) => {
        if (!data.length) {
            console.log("No data available for filtering.");
            return;
        }

        const filterValue = filter?.value || "all";

        console.log("Filtering data with text:", text, "and filter:", filterValue);

        let filtered = data.filter((item) => {
            if (filterValue === "all") {
                return (
                    item.subject.toLowerCase().includes(text.toLowerCase()) ||
                    item.ticketId.toLowerCase().includes(text.toLowerCase())
                );
            } else if (filterValue === "subject") {
                return item.subject.toLowerCase().includes(text.toLowerCase());
            } else if (filterValue === "ticketId") {
                return item.ticketId.toLowerCase().includes(text.toLowerCase());
            }
            return true;
        });

        console.log("Filtered Data:", filtered);
        setFilteredData(filtered);
    };

    const handleFilterSelect = (filter) => {
        setSelectedFilter(filter);

        if (filter === "Today") {
            const today = moment().format("YYYY-MM-DD");
            handleTicketListWithFilter("outgoing", today, today, setData, setFilteredData, setIsLoading, toastRef);

        } else if (filter === "Past 3 Days") {
            const fromDateDays = moment().subtract(3, "days").format("YYYY-MM-DD");
            const toDateDays = moment().format("YYYY-MM-DD");
            handleTicketListWithFilter("outgoing", fromDateDays, toDateDays, setData, setFilteredData, setIsLoading, toastRef);

        } else if (filter === "This Week") {
            const startOfWeek = moment().startOf("week").format("YYYY-MM-DD");
            const endOfWeek = moment().endOf("week").format("YYYY-MM-DD");
            handleTicketListWithFilter("outgoing", startOfWeek, endOfWeek, setData, setFilteredData, setIsLoading, toastRef);

        } else if (filter === "Unread") {
            // const startOfWeek = moment().startOf("week").format("YYYY-MM-DD");
            // const endOfWeek = moment().endOf("week").format("YYYY-MM-DD");
            // fetchTickets(startOfWeek, endOfWeek);
            // handleTicketListWithFilter(ticketId, setData, setIsLoading);

        }

    };

    useEffect(() => {
        if (createTicket) {
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 300,
                easing: Easing.out(Easing.ease),
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnim, {
                toValue: 300,
                duration: 300,
                easing: Easing.in(Easing.ease),
                useNativeDriver: true,
            }).start();
        }
    }, [createTicket]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar
                backgroundColor={theme.background}
                barStyle={isLightTheme ? 'dark-content' : 'light-content'}
            />
            <Loader visible={isLoading} />
            <ToastNotification ref={toastRef} />

            <View style={styles.container}>

                {/* <View style={styles.spaceVerticalHalf}></View> */}
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                    <TouchableOpacity onPress={() => {
                        setCreateTicket(true);
                    }}>
                        <View style={styles.actionBg}>
                            <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                                <CreateTicketIcon />
                                <View style={styles.spaceWidth} />
                                <Text style={TextStyle(theme).viewButtonText}>New Message</Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                </View>
                <View style={styles.spaceVerticalHalf}></View>

                <View style={{ flexDirection: 'column', }}>
                    <View style={{ flexDirection: 'row' }}>
                        <View style={{ flex: 1, justifyContent: "center", }}>
                            <SearchBar label="Search" onSearch={handleSearch} />
                        </View>
                        <View style={styles.spaceBwText} />
                        <View style={{ flex: 1, justifyContent: "center", }}>
                            <Dropdown
                                label="Select"
                                items={[
                                    { label: "All", value: "all" },
                                    { label: "Subject", value: "subject" },
                                    { label: "Ticket ID", value: "ticketId" },
                                ]}
                                onSelect={handleSelection}

                                selectedValue={selectedFilter}
                            />
                        </View>
                    </View>
                    <View style={styles.spaceVerticalHalf}></View>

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
                </View>

                <View style={styles.filterMainContainer}>
                    {filters.map((filter, index) => (
                        <View key={index} >
                            <TouchableOpacity
                                style={[
                                    styles.filterContainer,
                                    {
                                        backgroundColor: theme.contentBox,
                                        borderColor: selectedFilter === filter ? "#FFDD55" : "transparent",
                                    },
                                ]}
                                onPress={() => handleFilterSelect(filter)}
                            >
                                <Text style={TextStyle(theme).filterText}>{filter}</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>
                <>
                    {data.length > 0 ? (
                        <View style={styles.flatListContainer}>
                            <FlatList
                                ref={flatListRef}
                                data={filteredData.length ? filteredData : data}
                                renderItem={({ item, index }) => (
                                    <ListItem item={item} index={index} isVisible={viewableItems.includes(item.id)} />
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
                            <Text style={TextStyle(theme).noRecord}>No Records Found</Text>
                        </View>
                    )}

                </>

                {/* <View style={styles.flatListContainer}>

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

            <Modal visible={createTicket} transparent={true} animationType="fade">
                <KeyboardAvoidingView 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={{ flex: 1 }}
                >
                    <View style={styles.overlay}>
                        <Animated.View
                            style={[
                                styles.bottomSheet,
                                { transform: [{ translateY: slideAnim }], backgroundColor: theme.background },
                            ]}
                        >
                            <Text style={TextStyle(theme).LogoutText}>Create Ticket</Text>

                            <View style={styles.form}>
                                <Formik
                                    initialValues={{ subject: '', message: '' }}
                                    validationSchema={createTicketValidationSchema}
                                    onSubmit={(values, { resetForm }) => {
                                        console.log('Formik onSubmit called with:', values);
                                        handleCreateTicket(values, resetForm, setIsLoading, navigation, toastRef, setCreateTicket, setData, setTicketIds);
                                    }
                                    }
                                >
                                    {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                                        <View style={styles.form}>
                                            <Text style={TextStyle(theme).startText}>Subject</Text>
                                            <View style={styles.spaceVerticalSmall} />
                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('subject')}
                                                onBlur={handleBlur('subject')}
                                                value={values.subject}
                                                selectionColor="#ffdd55"
                                            />
                                            {touched.subject && errors.subject && (
                                                <Text style={TextStyle(theme).error}>{errors.subject}</Text>
                                            )}
                                            <Text style={TextStyle(theme).startText}>Message</Text>

                                            <TextInput
                                                style={TextStyle(theme).input}
                                                onChangeText={handleChange('message')}
                                                onBlur={handleBlur('message')}
                                                value={values.message}
                                                selectionColor="#ffdd55"
                                            />
                                            {touched.message && errors.message && (
                                                <Text style={TextStyle(theme).error}>{errors.message}</Text>
                                            )}

                                            <View style={styles.rowButton}>
                                                <CancelButton
                                                    onPress={() => setCreateTicket(false)}
                                                    title="Close"
                                                />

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
                </KeyboardAvoidingView>
            </Modal>

            {
                !isLoading && (
                    <View></View>
                )
            }
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    spaceVerticalHalf: {
        height: 12
    },
    noRecordContainer: {
        flex: 1,
        marginTop: 260,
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
        height: screenHeight * 0.50
    },
    horizontalCardContainer: {
        width: '100%',
        padding: 15,
        borderRadius: 15,
        backgroundColor: '#F5F5F5', // Adjust based on theme
        alignSelf: 'center',
        marginTop: 10,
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

    startText: {
        color: '#000',
        fontWeight: '300',
        fontSize: 11,

        fontFamily: 'DMSans-Regular',
        textAlign: 'left'
    },

    statusBg: {
        backgroundColor: '#40BF6A1A',
        borderColor: '#40BF6A',
        borderRadius: 5,
        paddingLeft: 10,
        paddingEnd: 10,
        paddingTop: 2,
        paddingBottom: 2,
        borderWidth: 1
    },

    // actionBg: {
    //     backgroundColor: '#FFDD55',
    //     borderColor: '#FFDD55',
    //     borderRadius: 5,
    //     paddingHorizontal: 6,
    //     paddingVertical: 5,
    //     borderWidth: 1, 
    // },

    actionBg: {
        backgroundColor: '#FFDD55',
        borderColor: '#FFDD55',
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingVertical: 8,
        borderWidth: 1
    },
    actionBgTwo: {
        backgroundColor: '#FFDD55',
        borderColor: '#FFDD55',
        borderRadius: 5,
        paddingHorizontal: 5,
        paddingVertical: 6,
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
        width: screenWidth * 0.92,
        flexDirection: 'row',
        flexWrap: 'wrap',  // ✅ Allow filters to wrap on smaller screens
        padding: 10,
        justifyContent: 'center', // ✅ Center items when wrapped
        alignItems: 'center',
        gap: 5, // ✅ Add spacing between filter items (RN 0.71+)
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
});
