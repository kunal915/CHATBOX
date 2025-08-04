import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useContext, useState} from 'react';
import {UserContext} from '../../../UserContext';
import axios from 'axios';
import FriendRequest from '../../components/FriendRequest';
const FriendScreen = () => {
  const {userId, setUserId} = useContext(UserContext);
  const [friendRequests, setFriendRequests] = useState([]);
  useEffect(() => {
    fetchFriendRequests();
  }, []);
  const fetchFriendRequests = async () => {
    try {
      const response = await axios.get(
        `http://10.0.2.2:8000/api/users/friend-request/${userId}`,
      );
      if (response.status === 200) {
        const friendRequestsData = response.data.map(friendRequest => ({
          _id: friendRequest._id,
          email: friendRequest.email,
          image: friendRequest.image,
          username: friendRequest.username,
        }));
        setFriendRequests(friendRequestsData);
      }
    } catch (error) {
      console.log('error message', error);
    }
  };
  console.log(friendRequests);
  return (
    <View style={{padding: 10, marginHorizontal: 12}}>
      {friendRequests.length > 0 && <Text> Your Friend Request!</Text>}
      {friendRequests.map((item, index) => (
        <FriendRequest
          key={index}
          item={item}
          friendRequests={friendRequests}
          setFriendRequests={setFriendRequests}
        />
      ))}
    </View>
  );
};

export default FriendScreen;

const styles = StyleSheet.create({});
