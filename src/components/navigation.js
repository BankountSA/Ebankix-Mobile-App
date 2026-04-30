// Navigation.js
import React, { useState, useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import IntroSlider from './introSlider';
import Login from './login/loginView';
import Register from './register/registerView';
import PasswordReset from './passwordReset/passwordReset';
import MainPage from './MainPage';
import Security from './security/securityView';
import Dashboard from './dashboard/dashboard';
import EmailTwoFA from './email2FA/email2faView';
import GoogleAuth2FA from './googleAuth2FA/googleAuth2FAView';
import Deposit from './deposit/depositView';
import Withdraw from './withdraw/withdrawView';
import Profile from './myAccount/myAccount';
import Kyc from './KYC/kycView';
import SecurityQuestion from './securityQuestion/securityQuestionView';
import WalletOverview from './wallet/walletOverview';
import Support from './support/supportView';
import ActivityLog from './activityLog/activityLogView';
import OutChatView from './support/outgoing/outgoingChat';
import Reports from './reports/reports';
import InChatView from './support/incoming/incomingChat';
import ViewTransaction from './reports/viewTransaction/ViewTransaction';
import Summary from './myAccount/summary/summary';
import TransferView from './transfer/transferView';
import TBAView from './transfer/TBA/transferBA';
import TBUView from './transfer/TBU/transferBU';
import OWTView from './transfer/OWT/transferOW';
import SEPAView from './transfer/SEPA/transferSEPA';
import CFTView from './transfer/CFT/transferCF';
import IWTView from './transfer/IWT/transferIW';
import IwtDetails from './transfer/IWT/iwtDetails';
import News from './news/newsView';
import NewsDetail from './news/newsDetailsView';
import { Easing } from 'react-native';
import CardDetails from './card/cardDetails';
import ReqNewAcc from './account/reqNewAcc';
import AccountView from './account/accountView';
import Exchange from './transfer/BuySellCrypto/buySellCryptoView';
import PDFViewer from '../utils/pdfViewer';
import KycOndato from './KYC/kycOndato';
import RequestNewWallet from './reqWallet/reqWallet';
import RequestCard from './card/reqCard';
import ViewPendingTransaction from './reports/viewPendingTransaction/ViewPendingTransaction';
import ViewAllTransaction from './dashboardRecentTransaction/viewTransaction/recentTransaction';
import { getUserData } from '../utils/storage';
import DeleteUser from './deleteUser/deleteUserView';
import TransferRequest from './transferRequest/transferRequestView';
import TransferViewTransaction from './transferRequest/transferViewTransaction';
import AllTransactionsScreen from './account/transactionList';
import MainTabNavigator from './mainPageNav';

const Stack = createStackNavigator();

const NewsStack = createStackNavigator();

const NewsNavigator = () => (
  <NewsStack.Navigator screenOptions={{ headerShown: false }}>
    <NewsStack.Screen name="News" component={News} />
    <NewsStack.Screen
      name="NewsDetail"
      component={NewsDetail}
      options={{
        transitionSpec: {
          open: { animation: 'spring', config: { damping: 25, stiffness: 100 } },
          close: { animation: 'timing', config: { duration: 200, easing: Easing.linear } },
        },
        cardStyleInterpolator: ({ current: { progress } }) => ({
          cardStyle: {
            transform: [
              {
                scale: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.8, 1],
                }),
              },
            ],
            opacity: progress,
          },
        }),
      }}
    />

  </NewsStack.Navigator>
);

const Navigation = ({ isPickingMedia }) => {

  const [initialRoute, setInitialRoute] = useState(null);


  useEffect(() => {
    const decideInitialRoute = async () => {
      try {
        const data = await getUserData();

        if (data?.token) {
          setInitialRoute('Login');
        } else {
          setInitialRoute('IntroSlider');
        }
      } catch (error) {
        setInitialRoute('IntroSlider');
      }
    };

    decideInitialRoute();
  }, []);

  if (!initialRoute) {
    return null; // or a loading spinner while deciding the route
  }
  return (

    <Stack.Navigator initialRouteName={initialRoute}>
      {/* <Stack.Screen name="MainPageNav" component={MainTabNavigator} options={{ headerShown: false }} /> */}

      <Stack.Screen name="IntroSlider" component={IntroSlider} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
      <Stack.Screen name="PasswordReset" component={PasswordReset} options={{ headerShown: false }} />
      <Stack.Screen name="Register" component={Register} options={{ headerShown: false }} />
      <Stack.Screen name="MainPage" component={MainPage} options={{ headerShown: false }} />
      <Stack.Screen name="Dashboard" component={Dashboard} options={{ headerShown: false }} />
      <Stack.Screen name="WalletOverview" component={WalletOverview} options={{ headerShown: false }} />
      <Stack.Screen name="Security" component={Security} options={{ headerShown: false }} />
      <Stack.Screen name="EmailTwoFA" component={EmailTwoFA} options={{ headerShown: false }} />
      <Stack.Screen name="GoogleAuth2FA" component={GoogleAuth2FA} options={{ headerShown: false }} />
      <Stack.Screen name="Deposit" component={Deposit} options={{ headerShown: false }} />
      <Stack.Screen name="Withdraw" component={Withdraw} options={{ headerShown: false }} />
      <Stack.Screen name="My Account" component={Profile} options={{ headerShown: false }} />
      {/* <Stack.Screen name="KYC" component={Kyc} options={{ headerShown: false }} initialParams={{ isPickingMedia }} /> */}
      <Stack.Screen name="Cards" component={CardDetails} options={{ headerShown: false }} />
      <Stack.Screen name="Request New Wallet" component={RequestNewWallet} options={{ headerShown: false }} />
      <Stack.Screen name="KYC" component={KycOndato} options={{ headerShown: false }} />
      <Stack.Screen name="SecurityQuestion" component={SecurityQuestion} options={{ headerShown: false }} />
      <Stack.Screen name="DeleteUser" component={DeleteUser} options={{ headerShown: false }} />



      <Stack.Screen name="Support" component={Support} options={{ headerShown: false }} />
      <Stack.Screen name="ActivityLog" component={ActivityLog} options={{ headerShown: false }} />
      <Stack.Screen name="OutChatView" component={OutChatView} options={{ headerShown: false }} />
      <Stack.Screen name="InChatView" component={InChatView} options={{ headerShown: false }} />
      <Stack.Screen name="Reports" component={Reports} options={{ headerShown: false }} />
      <Stack.Screen name="Transfers" component={TransferView} options={{ headerShown: false }} />
      <Stack.Screen name="Accounts" component={AccountView} options={{ headerShown: false }} />
      <Stack.Screen name="PDFViewer" component={PDFViewer} options={{ headerShown: false }} />
      <Stack.Screen name="Transfer Between Accounts" component={TBAView} options={{ headerShown: false }} />
      <Stack.Screen name="Transfer Between Users" component={TBUView} options={{ headerShown: false }} initialParams={{ isPickingMedia }} />
      <Stack.Screen name="Outgoing Wire Transfer" component={OWTView} options={{ headerShown: false }} initialParams={{ isPickingMedia }} />
      <Stack.Screen name="Outgoing SEPA Transfer" component={SEPAView} options={{ headerShown: false }} />
      <Stack.Screen name="Card Funding Transfer" component={CFTView} options={{ headerShown: false }} />
      <Stack.Screen name="Incoming Wire Transfer" component={IWTView} options={{ headerShown: false }} />
      <Stack.Screen name="Incoming Wire Transfer Details" component={IwtDetails} options={{ headerShown: false }} />
      <Stack.Screen name="Request New Account" component={ReqNewAcc} options={{ headerShown: false }} />
      <Stack.Screen name="Request New Card" component={RequestCard} options={{ headerShown: false }} />


      <Stack.Screen name="Buy/Sell Crypto" component={Exchange} options={{ headerShown: false }} />
      <Stack.Screen name="NewsStack" component={NewsNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="ViewTransaction" component={ViewTransaction} options={{ headerShown: false }} />
      <Stack.Screen name="ViewPendingTransaction" component={ViewPendingTransaction} options={{ headerShown: false }} />
      <Stack.Screen name="ViewAllTransaction" component={ViewAllTransaction} options={{ headerShown: false }} />
      <Stack.Screen name="Transfer Request" component={TransferRequest} options={{ headerShown: false }} />
      <Stack.Screen name="Transfer View Transaction" component={TransferViewTransaction} options={{ headerShown: false }} />


      <Stack.Screen name="AllTransactionsScreen" component={AllTransactionsScreen} options={{ headerShown: false }} />


    </Stack.Navigator>
  );
};

export default Navigation;
