import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../screen/LoginScreen/LoginScreen';
import HomeScreen from '../screen/HomeScreen/HomeScreen';
import SplashScreen from '../screen/Splashscreen/SplashScreen';
import OnboardingScreen from '../screen/OnboardingScreen/OnboardingScreen';
import FriendScreen from '../screen/FriendScreen/FriendScreen';
import MessageScreen from '../screen/MessageScreen/MessageScreen';
import ChatsMessage from '../screen/ChatsMessage/ChatsMessage';
const Stack = createNativeStackNavigator();

const MyStack = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="OnboardingScreen">
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="OnboardingScreen"
          component={OnboardingScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{headerShown: true}}
        />
        <Stack.Screen
          name="Friend"
          component={FriendScreen}
          options={{headerShown: true}}
        />
        <Stack.Screen
          name="MessageScreen"
          component={MessageScreen}
          options={{headerShown: true}}
        />
        <Stack.Screen
          name="Messages"
          component={ChatsMessage}
          options={{headerShown: true}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default MyStack;
