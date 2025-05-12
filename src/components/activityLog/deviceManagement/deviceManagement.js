import { View, Text, StatusBar, SafeAreaView, FlatList, BackHandler, StyleSheet, Dimensions } from 'react-native';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTheme } from '../../../context/ThemeProvider';
import { useNavigation } from '@react-navigation/native';
import Loader from '../../../utils/loader';
import TextStyle from '../../../styles/TextStyle/textStyle';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { activityLog } from '../activityLogController';
import ToastNotification from '../../../utils/toast/toastNotification';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;


const ListItem = ({ item, isVisible }) => {
    const { theme } = useTheme();
    const date = new Date(item.createdAt);
    const formattedDate = date.toLocaleString();

    const rStyle = useAnimatedStyle(() => ({
        opacity: withTiming(isVisible ? 1 : 0),
        transform: [{ scale: withTiming(isVisible ? 1 : 0.6) }],
    }));

    return (


        <Animated.View style={[styles.horizontalCardContainer, rStyle, {backgroundColor: theme.contentBox}]}>
            <View style={styles.rowStyle}>
                <View>
                    <Text style={TextStyle(theme).startText}>Device</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{item.browser}</Text>
                </View>
                <View style={styles.spaceVerticalSmall} />

                <View>
                    <Text style={TextStyle(theme).startText}>Date & Time</Text>
                    <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>
                </View>
                <View style={styles.spaceVerticalSmall} />
                <View>
                    <Text style={TextStyle(theme).startText}>Location</Text>
                    <View style={styles.spaceBwText} />
                    <Text style={TextStyle(theme).endboldText}>{item.location}</Text>
                </View>
                <View style={styles.spaceVerticalSmall} />

                <View>
                    <Text style={TextStyle(theme).startText}>IP</Text>
                    <Text style={TextStyle(theme).endboldText}>{item.ip}</Text>
                </View>
            </View>

        </Animated.View>

    );
};

export default function DeviceManagement() {
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [viewableItems, setViewableItems] = useState([]);
    const toastRef = useRef(null);

    useEffect(() => {
        setIsLoading(true);
        activityLog(setData, setIsLoading, toastRef);
    }, []);

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };
        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);
        return () => backHandler.remove();
    }, [navigation]);

    const onViewableItemsChanged = useCallback(({ viewableItems }) => {
        setViewableItems(viewableItems.map((item) => item.item.id));
    }, []);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar backgroundColor={theme.background} barStyle={isLightTheme ? 'dark-content' : 'light-content'} />
            <ToastNotification ref={toastRef} />

            <Loader visible={isLoading} />
            <View style={styles.container}>
                <View style={styles.fullPadding}>

                    <View style={styles.flatListContainer}>
                        <FlatList
                            data={data}
                            renderItem={({ item }) => <ListItem item={item} isVisible={viewableItems.includes(item.id)} />}
                            keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                            onViewableItemsChanged={onViewableItemsChanged}
                            viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                            nestedScrollEnabled={true}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    fullPadding: {
        padding: 5
    },

    container: { flex: 1 },

    flatListContainer: { height: screenHeight * 0.80},
    horizontalCardContainer: {
        width: '100%',
        padding: 15,
        borderRadius: 15,
        backgroundColor: '#F5F5F5', // Adjust based on theme
        alignSelf: 'center',
        marginTop: 20,
    },
    columnStyle: { flexDirection: 'column', justifyContent: 'flex-start' },
    endRow: { flexDirection: 'row', justifyContent: 'flex-end' },
    endColumn: { flexDirection: 'column', alignItems: 'flex-end' },
    spaceBwText: { height: 5 },
    spaceVerticalSmall: { height: 8 },
});
