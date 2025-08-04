import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {screenSize, Colors} from '../../helper/helper';
import AntDesign from 'react-native-vector-icons/AntDesign';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const LoginScreen = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // const handelLogin = () => {
  //   const user = {
  //     email: email,
  //     password: password,
  //   };

  //   axios
  //     .post('http://localhost:8000/api/users/login', user)
  //     .then(response => {
  //       console.log(response);
  //       const token = response.data.token;
  //       AsyncStorage.setItem('authToken', token);
  //       navigation.navigate('HomeScreen');
  //     })
  //     .catch(error => {
  //       Alert.alert('Invalid email or password');

  //     });
  // };
  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = await AsyncStorage.getItem('authToken');
        if (token) {
          navigation.navigate('HomeScreen');
        } else {
          // token  not found, show the login screen itself
        }
      } catch (error) {
        console.log('error', error);
      }
    };
    checkLoginStatus();
  }, []);

  const sendCred = () => {
    fetch('http://10.0.2.2:8000/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    })
      .then(res => res.json())
      .then(data => {
        console.log('API Response:', data);
        const token = data.accessToken;
        console.log(token, 'hello');
        // Store user data in AsyncStorage
        AsyncStorage.setItem('authToken', token);

        // Alert the user
        Alert.alert('Login Successful');

        // Navigate to the home screen or any other screen
        navigation.replace('HomeScreen');
      })
      .catch(error => {
        console.error('Error:', error);
        // Handle other errors here
      });
  };
  console.log(email, password);
  return (
    <View
      style={{
        backgroundColor: '#1a1a1a',
        flex: 1,
      }}>
      <View
        style={{
          alignItems: 'center',

          justifyContent: 'center',
        }}>
        <Image
          style={{
            marginTop: 30,
            height: 36,
            width: 140,
          }}
          source={require('../../assests/image/Logo2.png')}
        />
      </View>

      <View style={{marginTop: 50, marginLeft: 28}}>
        <Text style={{color: 'white', fontSize: 40}}>Login to your </Text>
        <Text style={{color: 'white', fontSize: 40}}>Account</Text>
      </View>

      <View style={{alignItems: 'center'}}>
        <TextInput
          value={email}
          onChangeText={text => setEmail(text)}
          style={{
            alignSelf: 'center',
            backgroundColor: '#292c35',
            height: screenSize.height * 0.076,
            width: screenSize.width * 0.85,
            marginTop: 55,
            borderRadius: 10,
            flexDirection: 'row',
            alignItems: 'center',
            fontSize: 18,
            paddingLeft: 15,
          }}
          placeholder="Enter Email"
          placeholderTextColor="white"
        />
      </View>
      <View style={{alignItems: 'center'}}>
        <TextInput
          value={password}
          onChangeText={text => setPassword(text)}
          style={{
            alignSelf: 'center',
            backgroundColor: '#292c35',
            height: screenSize.height * 0.076,
            width: screenSize.width * 0.85,
            marginTop: 15,
            borderRadius: 10,
            flexDirection: 'row',
            alignItems: 'center',
            fontSize: 18,
            paddingLeft: 15,
          }}
          placeholder="Enter Password"
          placeholderTextColor="white"
        />
      </View>
      <TouchableOpacity
        onPress={() => sendCred()}
        style={{
          alignSelf: 'center',
          backgroundColor: '#0677e8',
          height: screenSize.height * 0.078,
          width: screenSize.width * 0.82,
          marginTop: 30,
          borderRadius: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text
          style={{
            color: Colors.WHITE,
            fontSize: 20,
            marginLeft: 8,
          }}>
          Log in
        </Text>
      </TouchableOpacity>
      <View
        style={{
          backgroundColor: 'white',
          width: screenSize.width * 1,
          height: screenSize.height * 0.001,
          marginTop: 40,
        }}></View>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          marginTop: 40,
        }}>
        <Text style={{color: 'white', fontSize: 15}}>
          Continue with Accounts
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-evenly',
          marginTop: 20,
        }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#0f2e53',
            height: screenSize.height * 0.07,
            width: screenSize.width * 0.38,

            borderRadius: 10,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: Colors.WHITE,
              fontSize: 20,
              marginLeft: 8,
            }}>
            <AntDesign
              style={{margin: 15}}
              name="google"
              size={25}
              color="#0677e8"
            />
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            backgroundColor: '#0f2e53',
            height: screenSize.height * 0.07,
            width: screenSize.width * 0.38,

            borderRadius: 10,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Text
            style={{
              color: Colors.WHITE,
              fontSize: 20,
              marginLeft: 8,
            }}>
            <AntDesign
              style={{margin: 15}}
              name="apple1"
              size={25}
              color="#0677e8"
            />
          </Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          marginTop: 15,
        }}>
        <TouchableOpacity>
          <Text style={{color: '#0c4786', marginLeft: 3, fontSize: 15}}>
            Forgot password?
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({});
