import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import StoryBar from '../../components/chats/StoryBar';
import Header from '../../components/Header';
import ChatListComponent from '../../components/chats/ChatListComponent';
import chatListDataJson from '../../data/chatListData.json';
import { imageMap } from '../../data/imageMap';

export default function ChatList() {
  const chatListData = chatListDataJson.map(chat => ({
    ...chat,
    avatar: imageMap[chat.avatar]
  }));

  const [chats, setChats] = useState(chatListData);
  const [searchText, setSearchText] = useState('');

  const handleSearch = (text) => setSearchText(text);

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleArchive = (chat) => {
    setChats(prev => prev.filter(item => item.id !== chat.id));
  };

  const handleDelete = (chatId) => {
    setChats(prev => prev.filter(item => item.id !== chatId));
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
        <ChatListComponent
          data={filteredChats}
          onArchive={handleArchive}
          onDelete={handleDelete}
        />
      </View>
    </View>
  );
}
