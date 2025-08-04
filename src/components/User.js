import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState, useContext, useEffect, useId} from 'react';
import {UserContext} from '../../UserContext';
import {Colors} from '../helper/helper';

const User = ({item}) => {
  const {userId, setUserId} = useContext(UserContext);
  const [requestSent, setRequestSent] = useState(false);
  const [friendRequests, setFriendRequests] = useState([]);
  const [userFriends, setUserFriends] = useState([]);

  useEffect(() => {
    const fetchFriendRequests = async () => {
      try {
        const response = await fetch(
          `http://10.0.2.2:8000/friend-requests/sent/${userId}`,
        );
        const data = await response.json();
        if (response.ok) {
          setFriendRequests(data);
        } else {
          console.log('error', response.status);
        }
      } catch (error) {
        console.log('error', error);
      }
    };
    fetchFriendRequests();
  }, []);
  console.log(sendFriendRequest);
  useEffect(() => {
    const fetchUserFriends = async () => {
      try {
        const response = await fetch(`http://10.0.2.2:8000/friends/${userId}`);

        const data = await response.json();
        console.log('kunal', data);
        if (response.ok) {
          setUserFriends(data);
        } else {
          console.log('error retrieving user friends', response.status);
        }
      } catch (error) {
        console.log('error', error);
      }
    };
    fetchUserFriends();
  }, []);
  const sendFriendRequest = async (currentUserId, selectedUserId) => {
    try {
      const response = await fetch(
        'http://10.0.2.2:8000/api/users/friend-request',
        {
          method: 'POST',
          headers: {
            'content-Type': 'application/json',
          },
          body: JSON.stringify({currentUserId, selectedUserId}),
        },
      );
      if (response.ok) {
        setRequestSent(true);
      }
    } catch (error) {
      console.log('error message', error);
    }
  };
  console.log('friend request sent', friendRequests);
  console.log('user  friend ', userFriends);

  return (
    <TouchableOpacity
      style={{flexDirection: 'row', alignItems: 'center', marginVertical: 10}}>
      <View>
        <Image
          style={{
            width: 50,
            height: 50,
            borderRadius: 25,
            marginLeft: 5,
          }}
          source={{uri: item.image}}
        />
      </View>
      <View style={{marginLeft: 12, flex: 1}}>
        <Text style={{color: Colors.WHITE, fontSize: 20}}>
          {item?.username}
        </Text>
        <Text style={{color: Colors.WHITE, fontSize: 14}}>{item?.email}</Text>
      </View>
      {userFriends.includes(item._id) ? (
        <TouchableOpacity
          style={{
            backgroundColor: Colors.BUTTON,
            padding: 10,
            width: 100,
            borderRadius: 6,
            marginRight: 5,
          }}>
          <Text
            style={{
              textAlign: 'center',
              color: Colors.WHITE,
              fontSize: 15,
              fontWeight: 600,
            }}>
            Friends
          </Text>
        </TouchableOpacity>
      ) : requestSent ||
        friendRequests.some(friend => friend._id === item._id) ? (
        <TouchableOpacity
          style={{
            backgroundColor: 'gray',
            padding: 10,
            width: 100,
            borderRadius: 6,
            marginRight: 5,
          }}>
          <Text
            style={{
              textAlign: 'center',
              color: Colors.WHITE,
              fontSize: 12,
              fontWeight: 600,
            }}>
            RequestSent
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => sendFriendRequest(userId, item._id)}
          style={{
            backgroundColor: '#567189',
            padding: 10,
            width: 100,
            borderRadius: 6,
            marginRight: 5,
          }}>
          <Text
            style={{
              textAlign: 'center',
              color: Colors.WHITE,
              fontSize: 14,
              fontWeight: 600,
            }}>
            Add Friend
          </Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

export default User;

const styles = StyleSheet.create({});
