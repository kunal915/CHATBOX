import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React, {useContext, useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {UserContext} from '../../UserContext';
import {Colors, screenSize} from '../helper/helper';

const UserChat = ({item}) => {
  const navigation = useNavigation();
  const {userId, setUserId} = useContext(UserContext);
  const [messages, setMessages] = useState([]);
  const fetchMessages = async () => {
    try {
      const response = await fetch(
        `http://10.0.2.2:8000/messages/${userId}/${item._id}`,
      );
      const data = await response.json();
      if (response.ok) {
        setMessages(data);
      } else {
        console.log(' error showing messages', response.status.message);
      }
    } catch (error) {
      console.log(' error fetching messages', error);
    }
  };
  useEffect(() => {
    fetchMessages();
  }, []);
  console.log(messages);
  const getLastMessages = () => {
    const userMessages = messages.filter(
      message => message.messageType === 'text',
    );

    const n = userMessages.length;

    return userMessages[n - 1];
  };
  const lastMessages = getLastMessages();
  console.log('hello', lastMessages);
  const formatTime = time => {
    const options = {hour: 'numeric', minute: 'numeric'};
    return new Date(time).toLocaleString('en-US', options);
  };
  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('Messages', {
          recepientId: item._id,
        })
      }
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        borderWidth: 0.7,
        borderColor: Colors.BORDER,
        borderTopWidth: 0,
        borderRightWidth: 0,
        borderLeftWidth: 0,
        padding: 10,
      }}>
      <Image
        style={{
          width: screenSize.width * 0.12,
          height: screenSize.height * 0.06,
          borderRadius: 25,
          resizeMode: 'cover',
        }}
        source={{uri: item?.image}}
      />
      <View style={{flex: 1}}>
        <Text style={{fontSize: 20, fontWeight: '800', color: Colors.WHITE}}>
          {item.username}
        </Text>
        {lastMessages && (
          <Text style={{marginTop: 3, color: Colors.WHITE, fontWeight: '600'}}>
            {lastMessages.message}
          </Text>
        )}
      </View>
      <View>
        <Text style={{fontSize: 11, fontWeight: '400', color: '#585858'}}>
          {lastMessages && formatTime(lastMessages?.timeStamp)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default UserChat;

const styles = StyleSheet.create({});
