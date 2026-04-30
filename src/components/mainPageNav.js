// MainTabNavigator.js

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, Text, View, StyleSheet } from 'react-native';



import Dashboard from './dashboard/dashboard';
import WalletOverview from './wallet/walletOverview';
import { useTheme } from '../context/ThemeProvider';
import TextStyle from '../styles/TextStyle/textStyle';
import TransferView from './transfer/transferView';
import AccountView from './account/accountView';
import Logout from './logout/logoutView';
import { handleLogoutCall } from './logout/logoutController';
import { useRoute } from '@react-navigation/native';
import History from './history/historyView';

const Tab = createBottomTabNavigator();

// Define your tab data here or import from another file
const TABS = [
  { name: 'Dashboard', component: Dashboard, icon: require('../../assets/mainpage/Union.png'), selected: require('../../assets/mainpage/dashboardSelected.png') },
  { name: 'Wallet', component: WalletOverview, icon: require('../../assets/mainpage/wallet.png'), selected: require('../../assets/mainpage/walletSelected.png') },
  { name: 'Accounts', component: AccountView, icon: require('../../assets/mainpage/account.png'), selected: require('../../assets/mainpage/accSelected.png') },
  { name: 'Transfers', component: TransferView, icon: require('../../assets/mainpage/transfer.png'), selected: require('../../assets/mainpage/transferSelected.png') },
  { name: 'Profile', component: History, icon: require('../../assets/mainpage/unselectedHistory.png'), selected: require('../../assets/mainpage/SelectedHistory.png') }, // Changed name to Profile for clarity, linked to History component
];


export default function MainTabNavigator() {
  const { theme, isLightTheme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // Hides the default header
        tabBarShowLabel: false, // We'll create our own label
        tabBarStyle: {
          position: 'absolute',
          bottom: 25,
          left: 20,
          right: 20,
          elevation: 5,
          backgroundColor: isLightTheme ? '#ffffff' : '#1e1e1e',
          borderRadius: 20,
          height: 70,
          ...styles.shadow
        },
      }}
    >
      {TABS.map((tabInfo) => (
        <Tab.Screen
          key={tabInfo.name}
          name={tabInfo.name}
          component={tabInfo.component}
          options={{
            tabBarIcon: ({ focused }) => (
              <View style={styles.tabIconContainer}>
                <Image
                  source={focused ? tabInfo.selected : tabInfo.icon}
                  resizeMode="contain"
                  style={[
                    styles.tabIcon,
                    { tintColor: focused ? (isLightTheme ? '#2F80ED' : '#4A90E2') : 'gray' }
                  ]}
                />
                <Text style={{ color: focused ? (isLightTheme ? '#2F80ED' : '#4A90E2') : 'gray', fontSize: 12, marginTop: 4 }}>
                  {tabInfo.name}
                </Text>
              </View>
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#7F5DF0',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    top: 10,
  },
  tabIcon: {
    width: 25,
    height: 25,
  },
});