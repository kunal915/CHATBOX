import {Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Colors} from '../../helper/helper';

const SplashScreen = () => {
  return (
    <View
      style={{
        backgroundColor: Colors.PrimaryColor,
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Image source={require('../../assests/image/Logo.png')} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({});
