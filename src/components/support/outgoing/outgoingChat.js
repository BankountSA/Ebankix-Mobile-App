import { View, Text, StatusBar, Image, TouchableWithoutFeedback, TouchableOpacity, Animated, KeyboardAvoidingView, Platform, Keyboard, StyleSheet, ImageBackground, Dimensions, FlatList, ScrollView, TextInput } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import TextStyle from '../../../styles/TextStyle/textStyle';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation } from '@react-navigation/native'; // Import navigation
import Loader from '../../../utils/loader';
import { useRoute } from '@react-navigation/native';
import { handleSendMessage, handleViewChat } from '../chatController';
import { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import AdminIconDark from '../../../styles/commonSVG/chat/dark/adminDark';
import AdminIconLight from '../../../styles/commonSVG/chat/light/adminLight';
import AttachIcon from '../../../styles/commonSVG/chat/attach';
import SendIcon from '../../../styles/commonSVG/chat/sendIcon';
import SmileyIconLight from '../../../styles/commonSVG/chat/light/smileyLight';
import SmileyIconDark from '../../../styles/commonSVG/chat/dark/smileyDark';
import LightBackIcon from '../../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../../styles/commonSVG/dark/darkBack';
import { getUserData } from '../../../utils/storage';
import { SafeAreaView } from 'react-native-safe-area-context';

const screenHeight = Dimensions.get('window').height;
const screenWidth = Dimensions.get('window').width;

const ListItem = ({ item, isVisible, userData }) => {

    const { theme, isLightTheme } = useTheme();

    const navigation = useNavigation(); // Initialize navigation

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    return (
        // <Animated.View style={rStyle}>
        <Animated.View>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text style={TextStyle(theme).dateChatText}>{item.createdAt.split(" ")[0]}</Text>
            </View>
            <View style={styles.spaceHeight} />
            {item.message && (
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                    <View style={{ flexDirection: 'column', marginTop: 5, paddingLeft: 20 }}>
                        <View style={styles.horizontalUserCardContainer}>
                            <Text style={TextStyle(theme).chatUserText}>{item.message}</Text>
                        </View>
                        <View style={styles.spaceHeight} />
                        <View style={{ justifyContent: 'flex-start', alignItems: 'flex-start', }}>
                            <Text style={TextStyle(theme).timeText}>{item.createdAt.split(" ").slice(1).join(" ")}</Text>
                        </View>
                    </View>
                    <View style={styles.spaceWidth} />
                    <Image
                        source={userData.profileImage ? { uri: userData.profileImage } : require('../../../../assets/mainpage/profileImage.png')}
                        style={styles.iconStyle}
                    />
                </View>

            )}
            <View style={styles.spaceHeight} />
        </Animated.View>
    );
};

export default function OutChatView() {

    const [userData, setUserData] = useState({ profileImage: '' });

    const route = useRoute();
    const inputRef = useRef(null); // Step 1: Create ref for TextInput
    const [message, setMessage] = useState('');
    const { itemId } = route.params;
    console.log("Received Item Ticker ID:", itemId);
    const [viewableItems, setViewableItems] = useState([]);
    const toastRef = useRef(null);
    const [data, setData] = useState([]);
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [isLoading, setIsLoading] = useState(false);
    const [keyboardVisible, setKeyboardVisible] = useState(false);

    useEffect(() => {
        handleViewChat({ ticketId: itemId }, setData, setIsLoading, toastRef);
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getUserData();
            if (data) {
                setUserData(data); // Update state with retrieved data
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        const showSubscription = Keyboard.addListener('keyboardDidShow', () => setKeyboardVisible(true));
        const hideSubscription = Keyboard.addListener('keyboardDidHide', () => setKeyboardVisible(false));

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);

    const onViewableItemsChanged = ({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    };

    const handleSendPress = async () => {
        if (!message.trim()) return;

        console.log('enter one');
        console.log('Sending Message:', { ticketId: itemId, message });

        if (!itemId) {
            return;
        }

        await handleSendMessage({ ticketId: itemId, message }, setData, setIsLoading);
        setMessage('');
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar backgroundColor={theme.background} barStyle={isLightTheme ? 'dark-content' : 'light-content'} />
            <Loader visible={isLoading} />
            <View style={{ paddingTop: 10 }}>
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backIcon}
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>Chat</Text>
                </View>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 30}
                style={{ flex: 1 }}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={{ flex: 1, padding: 10 }}>
                        {data.length > 0 ? (
                            <FlatList
                                data={data}
                                renderItem={({ item }) => (
                                    
                                    <ListItem item={item} isVisible={viewableItems.includes(item.id)} userData={userData} // Pass userData to ListItem
                                    />
                                )}
                                keyExtractor={(item) => item.id}
                                onViewableItemsChanged={onViewableItemsChanged}
                                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                                showsVerticalScrollIndicator={false}
                                contentContainerStyle={{
                                    paddingBottom: keyboardVisible ? 20 : 0,
                                    flexGrow: 1
                                }}
                                keyboardShouldPersistTaps="handled"
                            />
                        ) : (
                            <View>
                                <View style={styles.spaceVerticalSmall}></View>
                                <Text style={TextStyle(theme).subtitleOnboard}>No Chat Available</Text>
                            </View>
                        )}
                    </View>
                </TouchableWithoutFeedback>

                {/* Send Message Container */}
                <View style={[
                    styles.sendMessageContainer,
                    {
                        backgroundColor: theme.contentBox,
                        alignItems: 'center',
                        flexDirection: 'row',
                        paddingHorizontal: 10,
                        bottom: keyboardVisible ? 0 : 0, // Fix positioning when keyboard opens
                    }
                ]}>
                    {/* <TouchableOpacity onPress={() => { }}>
                        {isLightTheme ? <SmileyIconDark /> : <SmileyIconLight />}
                    </TouchableOpacity> */}

                    <View style={{ width: 10 }} />

                    <View style={{ flex: 1 }}>
                        <TextInput
                            placeholder="Reply ..."
                            style={[TextStyle(theme).innerDropdownText, { flex: 1, minHeight: 60 }]} // Prevents collapse
                            placeholderTextColor="#777"
                            value={message}
                            onChangeText={setMessage}
                            ref={inputRef}
                        />
                    </View>

                    {/* <AttachIcon /> */}
                    <View style={{ width: 10 }} />
                    <TouchableOpacity onPress={handleSendPress}>
                        <SendIcon />
                    </TouchableOpacity>
                    <View style={{ width: 10 }} />

                </View>
            </KeyboardAvoidingView>


        </SafeAreaView>

    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 40, // Set fixed height
        position: 'relative',
    },
    backIcon: {
        position: 'absolute',
        left: 15,
        zIndex: 100,
    },
    container: {
        padding: 15
    },
    spaceVerticalHalf: {
        height: 12
    },
    noRecordContainer: {
        flex: 1,
        marginTop: 210,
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
        height: 400,
    },
    horizontalCardContainer: {
        width: '100%',
        padding: 10,
        borderRadius: 15,
        borderTopLeftRadius: 0,
        backgroundColor: '#F5F5F5',
    },
    sendMessageContainer: {

        flexDirection: 'row',
        borderTopWidth: 2,
        borderColor: '#ddd',
        justifyContent: 'space-between',
        padding: 10,
        alignItems: 'center',
        minHeight: 60,
    },

    horizontalUserCardContainer: {
        width: '100%',
        padding: 10,
        borderRadius: 15,
        borderTopRightRadius: 0,
        backgroundColor: '#FD5',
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
        paddingHorizontal: 6,  // Slightly increased for better touch area
        paddingVertical: 5,
        borderWidth: 1,

        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: 0 },
        // shadowOpacity: 0.3,
        // shadowRadius: 4,
        // elevation:1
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
        width: 45,
        height: 45,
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
        justifyContent: 'space-between'

    },
    filterContainer: {
        paddingVertical: 7,
        borderWidth: 2,
        padding: 9,
        justifyContent: 'center'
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
        width: 5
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
    spaceHeight: {
        height: 8
    },

    spaceWidth: {
        width: 8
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
