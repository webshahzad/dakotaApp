import {ImageBackground, StyleSheet} from 'react-native';
import React from 'react';
import LaunchSplash from '../../assets/splashScreen/splash-screen.png';

interface ISplashScreen {
  navigation: any;
}

function SplashScreen(props: ISplashScreen) {
  const {navigation} = props;

  setTimeout(() => {
    navigation.navigate('Login');
  }, 2000);
  return (
    <>
      <ImageBackground style={styles.splash} source={LaunchSplash} />
    </>
  );
}

const styles = StyleSheet.create({
  splash: {height: '100%', width: '100%'},
});

export default SplashScreen;
