import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Send } from 'lucide-react-native';

export default function ChatInput({ inputText, setInputText, sendMessage }) {
  return (
    <View className="flex-row items-center p-3 mb-6 border-t border-gray-800">
      <TextInput
        className="flex-1 bg-gray-800 text-white rounded-full px-4 py-3 mr-2"
        placeholder="Type a message"
        placeholderTextColor="#9CA3AF"
        value={inputText}
        onChangeText={setInputText}
      />
      <TouchableOpacity onPress={sendMessage}>
        <Send size={25} color="#1D4ED8" />
      </TouchableOpacity>
    </View>
  );
}
