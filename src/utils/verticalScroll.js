// components/VerticalListItem.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeProvider';
import TextStyle from '../styles/TextStyle/textStyle';
import LightBackIcon from '../styles/commonSVG/light/lightBack';
import DarkBackIcon from '../styles/commonSVG/dark/darkBack';
import LightMenuIcon from '../styles/commonSVG/light/lightMenu';
import DarkMenuIcon from '../styles/commonSVG/dark/darkMenu';

const VerticalListItem = ({ item }) => {
    const navigation = useNavigation();

    const date = new Date(item.createdAt);
    const formattedDate = date.toLocaleString();
    const maxLength = 20;
    const { theme, isLightTheme } = useTheme();

    const formatAmount = (amount) => {
        return Number(amount).toFixed(2);
    };

    return (
        
        <View style={[{ backgroundColor: theme.contentBox, borderRadius: 10, marginBottom: 10, padding: 20 }]}>


            <Text style={TextStyle(theme).startText}>Date/Time</Text>
            <Text style={TextStyle(theme).endboldText}>{formattedDate}</Text>

            <View style={{ height: 8 }} />

            <Text style={TextStyle(theme).startText}>Description</Text>
            <Text style={TextStyle(theme).endboldText}>{item.description}</Text>

            <View style={{ height: 8 }} />

            <Text style={TextStyle(theme).startText}>Ticket ID</Text>
            <Text style={TextStyle(theme).endboldText}>
                {item?.txnId?.length > maxLength ? item.txnId.substring(0, maxLength) + "..." : item.txnId}
            </Text>

            <View style={{ height: 8 }} />

            <Text style={TextStyle(theme).startText}>Current Balance</Text>
            <Text style={TextStyle(theme).endboldText}>{formatAmount(item.balance)}</Text>

            <View style={{ height: 8 }} />

            <Text style={TextStyle(theme).startText}>Debit/Credit</Text>
            <Text style={TextStyle(theme).endboldText}>{formatAmount(item.debitCreditAmt)}</Text>

            <View style={{ height: 8 }} />

            <Text style={TextStyle(theme).startText}>Status</Text>
            <Text style={TextStyle(theme).greenStatus}>{item.status === 1 ? 'Executed' : 'Pending'}</Text>

            <View style={{ height: 8 }} />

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
    );
};

export default VerticalListItem;

const styles = StyleSheet.create({
    actionBg: {
        backgroundColor: '#FFDD55',
        borderColor: '#FFDD55',
        borderRadius: 5,
        paddingHorizontal: 6,  // Slightly increased for better touch area
        paddingVertical: 5,
        borderWidth: 1,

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
spaceBwText: {
    height: 5
},
});
