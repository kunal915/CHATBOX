import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  Image,
  ScrollView,
} from 'react-native';
import React, {useState, useContext, useEffect, useLayoutEffect} from 'react';
import {screenSize, Colors} from '../../helper/helper';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {UserContext} from '../../../UserContext';
import {useNavigation} from '@react-navigation/native';
import UserChat from '../../components/UserChat';

const MessageScreen = () => {
  const [acceptedFriends, setAcceptedFriends] = useState([]);
  const {userId} = useContext(UserContext);
  const navigation = useNavigation();
  useEffect(() => {
    const acceptedFriendsList = async () => {
      try {
        const response = await fetch(
          `http://10.0.2.2:8000/api/users/accepted-friends/${userId}`,
        );
        const data = await response.json();
        if (response.ok) {
          setAcceptedFriends(data);
        }
      } catch (error) {
        console.log('error showing the accpeted friends', error);
      }
    };
    acceptedFriendsList();
  }, []);
  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: Colors.BACKGROUND,
      },
      headerTintColor: Colors.WHITE,
    });
  }, []);
  console.log('friends', acceptedFriends);
  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      style={{backgroundColor: Colors.BACKGROUND}}>
      <View style={{backgroundColor: Colors.BACKGROUND, flex: 1}}>
        <TouchableOpacity style={{backgroundColor: Colors.BACKGROUND}}>
          {acceptedFriends.map((item, index) => (
            <UserChat key={index} item={item} />
          ))}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default MessageScreen;

const styles = StyleSheet.create({});
