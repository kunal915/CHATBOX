import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import React, {useContext} from 'react';
import {UserContext} from '../../UserContext';
import {useNavigation} from '@react-navigation/native';

const FriendRequest = ({item, friendRequests, setFriendRequests}) => {
  const navigation = useNavigation();
  const {userId, setUserId} = useContext(UserContext);
  const acceptRequest = async friendRequestId => {
    try {
      const response = await fetch(
        'http://10.0.2.2:8000/api/users/friend-request/accept',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            senderId: friendRequestId,
            recepientId: userId,
          }),
        },
      );
      if (response.ok) {
        setFriendRequests(
          friendRequests.filter(request => request._id !== friendRequestId),
        );
        navigation.navigate('MessageScreen');
      }
    } catch (error) {
      console.log('error accepting the friend request', error);
    }
  };
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginVertical: 10,
      }}>
      <Image
        style={{width: 50, height: 50, borderRadius: 25}}
        source={{uri: item.image}}
      />

      <Text style={{fontSize: 15, fontWeight: '900'}}>
        {item?.username} sent you a friend request
      </Text>
      <TouchableOpacity
        onPress={() => acceptRequest(item._id)}
        style={{backgroundColor: '#0066b2', padding: 10, borderRadius: 6}}>
        <Text style={{textAlign: 'center', color: 'white'}}>Accept</Text>
      </TouchableOpacity>
    </View>
  );
};

export default FriendRequest;

const styles = StyleSheet.create({});
