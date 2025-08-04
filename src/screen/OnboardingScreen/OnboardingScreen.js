import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import {screenSize, Colors} from '../../helper/helper';
import AntDesign from 'react-native-vector-icons/AntDesign';
const OnboardingScreen = ({navigation}) => {
  const [username, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [image, setImage] = useState('');

  sendCred = () => {
    fetch('http://10.0.2.2:8000/api/users/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username,
        email: email,
        password: password,
        image: image,
      }),
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        console.log('register succesfull');
        Alert.alert('Register Succesfull');
        navigation.navigate('LoginScreen');
      });
  };
  return (
    <View
      style={{
        backgroundColor: Colors.BACKGROUND,
        flex: 1,
      }}>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Image
          style={{
            marginTop: 20,
            height: screenSize.height * 0.039,
            width: screenSize.width * 0.33,
          }}
          source={require('../../assests/image/Logo2.png')}
        />
      </View>
      <View style={{marginTop: 10, marginLeft: 28}}>
        <Text style={{color: Colors.WHITE, fontSize: 40}}>Create your</Text>
        <Text style={{color: Colors.WHITE, fontSize: 40}}>Account</Text>
      </View>
      <View style={{alignItems: 'center', marginTop: 10}}>
        <TextInput
          value={username}
          onChangeText={text => setName(text)}
          style={{
            alignSelf: 'center',
            backgroundColor: Colors.TEXTINPUTBACKGROUND,
            height: screenSize.height * 0.076,
            width: screenSize.width * 0.85,
            marginTop: 20,
            borderRadius: 10,
            flexDirection: 'row',
            alignItems: 'center',
            fontSize: 18,
            paddingLeft: 15,
          }}
          placeholder="Full Name"
          placeholderTextColor="white"
        />
      </View>

      <View style={{alignItems: 'center'}}>
        <TextInput
          value={email}
          onChangeText={text => setEmail(text)}
          style={{
            alignSelf: 'center',
            backgroundColor: Colors.TEXTINPUTBACKGROUND,
            height: screenSize.height * 0.076,
            width: screenSize.width * 0.85,
            marginTop: 15,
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
            backgroundColor: Colors.TEXTINPUTBACKGROUND,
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

      <View style={{alignItems: 'center'}}>
        <TextInput
          value={image}
          onChangeText={text => setImage(text)}
          style={{
            alignSelf: 'center',
            backgroundColor: Colors.TEXTINPUTBACKGROUND,
            height: screenSize.height * 0.076,
            width: screenSize.width * 0.85,
            marginTop: 15,
            borderRadius: 10,
            flexDirection: 'row',
            alignItems: 'center',
            fontSize: 18,
            paddingLeft: 15,
          }}
          placeholder="Enter Image URL"
          placeholderTextColor="white"
        />
      </View>
      <TouchableOpacity
        onPress={() => sendCred()}
        style={{
          alignSelf: 'center',
          backgroundColor: Colors.BUTTON,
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
          Register
        </Text>
      </TouchableOpacity>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          marginTop: 15,
        }}>
        <Text style={{color: Colors.WHITE, fontSize: 15}}>
          Already have an Account?
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
          <Text style={{color: Colors.SMALLLOGIN, marginLeft: 3, fontSize: 15}}>
            Login
          </Text>
        </TouchableOpacity>
      </View>
      <View
        style={{
          backgroundColor: Colors.WHITE,
          width: screenSize.width * 1,
          height: screenSize.height * 0.001,
          marginTop: 20,
        }}></View>
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          color: Colors.WHITE,
          marginTop: 20,
        }}>
        <Text style={{color: Colors.WHITE, fontSize: 15}}>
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
            backgroundColor: Colors.BLURBLUE,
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
            backgroundColor: Colors.BLURBLUE,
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
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({});
