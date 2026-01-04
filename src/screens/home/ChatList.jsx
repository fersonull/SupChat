import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import StoryBar from '../../components/chats/StoryBar';
import Header from '../../components/Header';
import ChatListComponent from '../../components/chats/ChatListComponent';
import { chatListData } from '../../data/chatListData';

export default function ChatList() {
  const navigation = useNavigation();

  const [searchText, setSearchText] = useState('');
  const [filteredChats, setFilteredChats] = useState(chatListData);

  const handleSearch = (text) => {
    setSearchText(text);

    const filtered = chatListData.filter((chat) =>
      chat.name.toLowerCase().includes(text.toLowerCase())
    );

    setFilteredChats(filtered);
  };

  return (
    <View className="flex-1 bg-black">
      <Header title="Chats" />

      <View className="p-3">
        <TextInput
          style={{
            height: 40,
            backgroundColor: '#2C2C2E',
            borderRadius: 999,
            borderWidth: 1,
            borderColor: '#9CA3AF',
            color: 'white',
            paddingHorizontal: 16,
          }}
          placeholder="Search"
          placeholderTextColor="#9CA3AF"
          value={searchText}
          onChangeText={handleSearch}
        />
      </View>

      <StoryBar />

      <View className="flex-1 px-3">
        <ChatListComponent data={filteredChats} />
      </View>
    </View>
  );
}
