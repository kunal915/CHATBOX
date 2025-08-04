import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import React, {
  useState,
  useContext,
  useEffect,
  useRef,
  useLayoutEffect,
} from 'react';
import Entypo from 'react-native-vector-icons/Entypo';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import EmojiSelector from 'react-native-emoji-selector';
import {UserContext} from '../../../UserContext';
import {useRoute} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {Colors} from '../../helper/helper';

const ChatsMessage = () => {
  const ScrollViewRef = useRef(null);
  const {userId, setUserId} = useContext(UserContext);
  const [selectedMessages, setSelectedMessages] = useState([]);
  const [recepientData, setRecepientData] = useState({});
  const navigation = useNavigation();
  const [selectesImage, setSelectedImage] = useState('');
  const [messages, setMessages] = useState([]);
  const route = useRoute();
  const {recepientId} = route.params;
  const [showEmojiSelector, setShowEmojiSelector] = useState(false);
  const [message, setMessage] = useState('');
  const handelEmojiPress = () => {
    setShowEmojiSelector(!showEmojiSelector);
  };

  useEffect(() => {
    scrollToBottom();
  }, []);

  const scrollToBottom = () => {
    if (ScrollViewRef.current) {
      ScrollViewRef.current.scrollToEnd({animated: false});
    }
  };
  const handelContentSize = () => {
    scrollToBottom();
  };
  const fetchMessages = async () => {
    try {
      const response = await fetch(
        `http://10.0.2.2:8000/messages/${userId}/${recepientId}`,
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

  useEffect(() => {
    const fetchRecipientData = async () => {
      try {
        const response = await fetch(
          `http://10.0.2.2:8000/api/users/user/${recepientId}`,
        );

        if (response.ok) {
          const data = await response.json(); // Correctly parse the JSON response
          setRecepientData(data);
        } else {
          console.log('Error retrieving recipient details:', response.status);
        }
      } catch (error) {
        console.log('Error retrieving recipient details:', error);
      }
    };
    fetchRecipientData();
  }, []);

  const handelSend = async (messageType, imageUri) => {
    try {
      const formData = new FormData();
      formData.append('senderId', userId);
      formData.append('recepientId', recepientId);
      // if a message type is image or a normal text
      if (messageType == 'image') {
        formData.append('messageType', 'image');
        formData.append('imageFile', {
          uri: imageUri,
          name: 'image.jpg',
          type: 'image/jpeg',
        });
      } else {
        formData.append('messageType', 'text');
        formData.append('messageText', message);
      }
      const response = await fetch('http://10.0.2.2:8000/messages', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setMessage('');
        setSelectedImage('');
        fetchMessages();
      }
    } catch (error) {
      console.log('error in sending the message', error);
    }
  };
  console.log('messages', selectedMessages);

  useLayoutEffect(() => {
    navigation.setOptions({
      backgroundColor: Colors.BACKGROUND,
      headerTitle: '',
      headerLeft: () => (
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
          <Ionicons
            onPress={() => navigation.goBack()}
            name="arrow-back"
            size={24}
            color="white"
          />

          {selectedMessages.length > 0 ? (
            <View>
              <Text
                style={{fontSize: 16, fontWeight: '500', color: Colors.WHITE}}>
                {selectedMessages.length}
              </Text>
            </View>
          ) : (
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 15,
                  resizeMode: 'cover',
                }}
                source={{uri: recepientData?.image}}
              />
              <Text
                style={{
                  marginLeft: 10,
                  fontWeight: '900',
                  fontSize: 18,
                  color: Colors.WHITE,
                }}>
                {recepientData?.username}
              </Text>
            </View>
          )}
        </View>
      ),
      headerRight: () =>
        selectedMessages.length > 0 ? (
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
            <Ionicons name="arrow-redo" size={24} color="white" />
            <Ionicons name="arrow-undo" size={24} color="white" />
            <FontAwesome name="star" size={24} color="white" />
            <MaterialIcons
              onPress={() => deleteMessage(selectedMessages)}
              name="delete"
              size={24}
              color="white"
            />
          </View>
        ) : null,
      headerStyle: {
        backgroundColor: Colors.BACKGROUND,
      },
      headerTintColor: Colors.WHITE,
    });
  }, [recepientData]);
  const deleteMessage = async messageIds => {
    try {
      const response = await fetch('http://10.0.2.2:8000/deleteMessages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({messages: messageIds}),
      });
      if (response.ok) {
        setSelectedMessages(previousMessages =>
          previousMessages.filter(id => !messageIds.includes(id)),
        );
        fetchMessages();
      } else {
        console.log('error deleting messages', response.status);
      }
    } catch (error) {
      console.log('error deleting messages', error);
    }
  };
  const formatTime = time => {
    const options = {hour: 'numeric', minute: 'numeric'};
    return new Date(time).toLocaleString('en-US', options);
  };
  const ImagePicker = () => {
    let options = {
      storageOptions: {
        path: 'image',
      },
    };
    launchImageLibrary(options, result => {
      console.log('hello', result.assets[0].uri);
      if (!result.canceled) {
        handelSend('image', result.assets[0].uri);
      }
    });
  };

  const handelSelectMessage = message => {
    // check if the message is already selected

    const isSelected = selectedMessages.includes(message._id);

    if (isSelected) {
      setSelectedMessages(previousMessages =>
        previousMessages.filter(id => id !== message._id),
      );
    } else {
      setSelectedMessages(previousMessages => [
        ...previousMessages,
        message._id,
      ]);
    }
  };

  return (
    <KeyboardAvoidingView style={{flex: 1, backgroundColor: Colors.BACKGROUND}}>
      <ScrollView
        ref={ScrollViewRef}
        contentContainerStyle={{flexGrow: 1}}
        onContentSizeChange={handelContentSize}>
        {messages.map((item, index) => {
          if (item.messageType === 'text') {
            const isSelected = selectedMessages.includes(item._id);
            return (
              <TouchableOpacity
                onLongPress={() => handelSelectMessage(item)}
                key={index}
                style={[
                  item?.senderId?._id === userId
                    ? {
                        alignSelf: 'flex-end',
                        backgroundColor: '#DCF8C6',
                        padding: 8,
                        maxWidth: '60%',
                        borderRadius: 7,
                        margin: 10,
                      }
                    : {
                        alignSelf: 'flex-start',
                        backgroundColor: 'white',
                        fontWeight: '900',
                        padding: 8,
                        margin: 10,
                        maxWidth: '60%',
                        borderRadius: 7,
                      },

                  isSelected && {width: '100%', backgroundColor: 'white'},
                ]}>
                <Text
                  style={{
                    fontSize: 13,
                    color: 'black',
                    textAlign: isSelected ? 'left' : 'right',
                  }}>
                  {item?.message}
                </Text>
                <Text
                  style={{
                    textAlign: 'right',
                    fontSize: 10,
                    color: 'gray',
                    marginTop: 5,
                  }}>
                  {formatTime(item.timeStamp)}
                </Text>
              </TouchableOpacity>
            );
          }
          if (item.messageType === 'image') {
            const baseUrl = 'Users/kr497/Desktop/chatboxbackend/files';
            const imageUrl = item.imageUrl.replace(/\\/g, '/');
            console.log('imageURL', imageUrl);
            const source = {uri: baseUrl + imageUrl};

            return (
              <TouchableOpacity
                key={index}
                style={[
                  item?.senderId?._id === userId
                    ? {
                        alignSelf: 'flex-end',
                        backgroundColor: '#DCF8C6',
                        padding: 8,
                        maxWidth: '60%',
                        borderRadius: 7,
                        margin: 10,
                      }
                    : {
                        alignSelf: 'flex-start',
                        backgroundColor: 'black',
                        padding: 8,
                        margin: 10,
                        maxWidth: '60%',
                        borderRadius: 7,
                      },
                ]}>
                <View>
                  <Image
                    source={source}
                    style={{width: 200, height: 200, borderRadius: 7}}
                  />
                  <Text
                    style={{
                      textAlign: 'right',
                      fontSize: 9,
                      position: 'absolute',
                      right: 19,
                      color: 'gray',
                      margin: 5,
                    }}>
                    {formatTime(item.timeStamp)}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }
        })}
      </ScrollView>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 10,
          paddingVertical: 10,
          borderTopWidth: 1,
          borderColor: '#dddddd',
          gap: 5,
          marginBottom: showEmojiSelector ? 0 : 1,
        }}>
        <TouchableOpacity onPress={handelEmojiPress}>
          <Entypo
            style={{marginRight: 5}}
            name="emoji-happy"
            size={25}
            color="white"
          />
        </TouchableOpacity>
        <TextInput
          value={message}
          onChangeText={text => setMessage(text)}
          style={{
            flex: 1,
            height: 40,
            borderWidth: 1,
            borderColor: '#dddddd',
            borderRadius: 20,
            paddingHorizontal: 10,
          }}
          placeholder="Type your message here...."
          placeholderTextColor={Colors.WHITE}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 5,
          }}>
          <Entypo
            onPress={ImagePicker}
            name="camera"
            size={25}
            color="white"
            style={{marginLeft: 10}}
          />
          <Feather
            style={{marginLeft: 10}}
            name="mic"
            size={25}
            color="white"
          />
        </View>
        <TouchableOpacity
          onPress={() => handelSend('text')}
          style={{
            backgroundColor: '#007bff',
            paddingVertical: 8,
            paddingHorizontal: 12,
            borderRadius: 20,
            marginLeft: 10,
          }}>
          <Text style={{color: 'white'}}>Send</Text>
        </TouchableOpacity>
      </View>
      {showEmojiSelector && (
        <EmojiSelector
          onEmojiSelected={emoji => {
            setMessage(prevMessage => prevMessage + emoji);
          }}
          style={{height: 250}}
        />
      )}
    </KeyboardAvoidingView>
  );
};

export default ChatsMessage;

const styles = StyleSheet.create({});
