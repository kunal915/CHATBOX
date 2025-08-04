import {StyleSheet, StatusBar} from 'react-native';
import React from 'react';

import MyStack from './src/navigation/Navigation';
import {UserProvider} from './UserContext';

const App = () => {
  return (
    <UserProvider>
      <MyStack />
    </UserProvider>
  );
};

export default App;

const styles = StyleSheet.create({});
