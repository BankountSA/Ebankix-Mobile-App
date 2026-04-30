import React, { useEffect } from 'react';
import { View, FlatList, Text, StatusBar, StyleSheet, TouchableOpacity, BackHandler } from 'react-native';
import VerticalListItem from '../../utils/verticalScroll';
import { useTheme } from '../../context/ThemeProvider';
import LightMenuIcon from '../../styles/commonSVG/light/lightMenu';
import DarkMenuIcon from '../../styles/commonSVG/dark/darkMenu';
import LightBackIcon from '../../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../../styles/commonSVG/dark/darkBack';
import TextStyle from '../../styles/TextStyle/textStyle';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AllTransactionsScreen({ route }) {
    const { data } = route.params;
    const { theme, isLightTheme } = useTheme();
    const navigation = useNavigation();

    useEffect(() => {
        const backAction = () => {
            navigation.goBack();
            return true;
        };

        const backHandler = BackHandler.addEventListener("hardwareBackPress", backAction);

        return () => backHandler.remove();
    }, [navigation]);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
            <StatusBar backgroundColor={theme.background} />
            <View style={styles.fullPadding}>

                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backIcon}
                    
                    >
                        {isLightTheme ? <LightBackIcon /> : <DarkBackIcon />}
                    </TouchableOpacity>
                    <Text style={TextStyle(theme).title}>All Transactions</Text>
                    <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuIcon}>
                        {isLightTheme ? <LightMenuIcon /> : <DarkMenuIcon />}
                    </TouchableOpacity>
                </View>
            </View>
            <View style={styles.container}>

                <FlatList
                    data={data}
                    renderItem={({ item }) => <VerticalListItem item={item} />}
                    keyExtractor={(item, index) => item.id?.toString() || index.toString()}
                    contentContainerStyle={{ padding: 16 }}
                    showsVerticalScrollIndicator={false}
                />
            </View>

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

    fullPadding: {
        padding: 20,
        paddingBottom: 5
    },
    container: {
        paddingLeft: 10,
        paddingTop: 0,
        paddingRight: 10,
        paddingBottom: 70

    }
})