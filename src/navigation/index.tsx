/* eslint-disable @typescript-eslint/no-unused-vars */

/**
 * @format
 */
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// Screens

import SplashScreen from '../components/SplashScreen';
import Home from '../screens/Home';
import DrawerNav from './DrawerNav';
import Login from '../screens/Auth/Login';
import SignUp from '../screens/Auth/SignUp';
import ForgotPassword from '../screens/Auth/ForgotPassword';
import useInfo from '../hook/userInfo';
import BookDetails from '../screens/Home/components/BookDetails';
import Profile from '../screens/Profile';
import Payment from '../screens/Payment';
import Subscriptions from '../screens/Subscriptions';
import {useAuthStatus} from '../constants/useAuthStatus';
import BookMark from '../screens/BookMark';
import ChapterList from '../screens/Home/components/ChapterList';

export type RootStackParamList = {
  SplashScreen: undefined;
  DrawerNav: undefined;
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  Home: undefined;
  BookDetails: {item: any};
  Profile: undefined;
  Payment: undefined;
  Subscriptions: undefined;
  BookMark: undefined;
  ChapterList: {item: any};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function NavContainer() {
  const user = useAuthStatus();
  const {isLoggedIn} = useInfo();
  console.log('isLoggedIn', isLoggedIn);

  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="SplashScreen"
          screenOptions={{headerShown: true}}>
          {!isLoggedIn ? (
            <>
              <Stack.Screen
                component={SplashScreen}
                name="SplashScreen"
                options={{headerShown: false}}
              />
              <Stack.Screen component={Login} name="Login" />
              <Stack.Screen component={SignUp} name="SignUp" />
              <Stack.Screen component={ForgotPassword} name="ForgotPassword" />
            </>
          ) : (
            <>
              <Stack.Screen
                component={DrawerNav}
                name="DrawerNav"
                options={{headerShown: false}}
              />
              <Stack.Screen component={Home} name="Home" />
              <Stack.Screen component={BookDetails} name="BookDetails" />
              <Stack.Screen component={Profile} name="Profile" />
              <Stack.Screen component={Payment} name="Payment" />
              <Stack.Screen component={Subscriptions} name="Subscriptions" />
              <Stack.Screen component={BookMark} name="BookMark" />
              <Stack.Screen component={ChapterList} name="ChapterList" />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default NavContainer;
