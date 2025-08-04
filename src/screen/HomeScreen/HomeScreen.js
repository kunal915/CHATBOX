import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  FlatList,
  ScrollView,
} from 'react-native';
import {screenSize, Colors} from '../../helper/helper';
import React, {useState, useContext, useEffect, useLayoutEffect} from 'react';
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {UserContext} from '../../../UserContext';
import jwt_decode from 'jwt-decode';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import User from '../../components/User';
const HomeScreen = () => {
  const navigation = useNavigation();
  const {userId, setUserId} = useContext(UserContext);
  const [users, setUsers] = useState([]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: '',
      headerRight: () => (
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
          <AntDesign
            onPress={() => navigation.navigate('MessageScreen')}
            style={{margin: 10}}
            name="message1"
            size={23}
            color="white"
          />
          <AntDesign
            onPress={() => navigation.navigate('Friend')}
            style={{margin: 10}}
            name="user"
            size={23}
            color="white"
          />
        </View>
      ),
      headerStyle: {
        backgroundColor: Colors.BACKGROUND,
      },
      headerTintColor: Colors.WHITE,
    });
  }, []);
  const fetchUsers = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      const decodedToken = jwt_decode(token);
      console.log(decodedToken);
      const userId = decodedToken.user.id;
      console.log(userId);
      setUserId(userId);

      const response = await axios.get(
        `http://10.0.2.2:8000/api/users/currentuser/${userId}`,
      );
      setUsers(response.data);
    } catch (error) {
      console.log('Error', error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);
  console.log('users', users);

  return (
    <View style={{backgroundColor: Colors.BACKGROUND, flex: 1}}>
      <View style={{backgroundColor: Colors.BACKGROUND}}>
        {users.map((item, index) => (
          <User key={index} item={item} />
        ))}
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
