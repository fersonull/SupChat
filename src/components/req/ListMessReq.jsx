import { View, Text, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import listMessageReqDataJson from '../../data/ListMessageReqData.json';
import { imageMap } from '../../data/imageMap';

export default function ListMessReq({ navigation }) {
  const listMessageReqData = listMessageReqDataJson.map(msg => ({
    ...msg,
    avatar: imageMap[msg.avatar]
  }));

  const [messages, setMessages] = useState(listMessageReqData);

  const handleLongPress = (itemId) => {
    Alert.alert(
      'Delete Message Request',
      'Do you want to delete this message request?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMessages(prev => prev.filter(item => item.id !== itemId));
          },
        },
      ]
    );
  };

  return (
    <ScrollView className="mt-4 px-3" contentContainerStyle={{ paddingBottom: 30 }}>
      {messages.map((item) => (
        <TouchableOpacity
          key={item.id}
          className="flex-row items-center p-3 rounded-xl mb-3"
          activeOpacity={0.7}
          onPress={() => console.log(`Open chat with ${item.name}`)}
          onLongPress={() => handleLongPress(item.id)} 
        >
          <Image
            source={item.avatar}
            className="w-12 h-12 rounded-full mr-4"
          />

          <View className="flex-1">
            <Text className="text-white font-semibold">{item.name}</Text>
            <Text
              className={`text-sm ${item.isRead ? 'text-gray-400' : 'text-white font-semibold'}`}
            >
              {item.message}
            </Text>
          </View>

          <Text className="text-gray-400 text-xs ml-2">{item.time}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
