import React from 'react';
import { View, Text } from 'react-native';

export default function MessageItem({ message }) {
  const isMe = message.sender === 'me';
  
  return (
    <View
      className={`px-3 py-2 my-1 max-w-[75%] rounded-lg ${
        isMe ? 'bg-blue-500 self-end' : 'bg-gray-700 self-start'
      }`}
    >
      <Text className={`text-sm ${isMe ? 'text-white' : 'text-gray-200'}`}>
        {message.text}
      </Text>
    </View>
  );
}
