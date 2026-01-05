import React, { useState, useLayoutEffect, useRef } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft } from 'lucide-react-native';
import MessageItem from '../../components/chats/MessageItem'
import ChatInput from '../../components/chats/ChatInput'

export default function ChatRoom({ route }) {
    const navigation = useNavigation();
    const { name, avatar, userId, lastMessage } = route.params;

    useLayoutEffect(() => {
        const parent = navigation.getParent();
        parent?.setOptions({ tabBarStyle: { display: 'none' } });

        return () => parent?.setOptions({
            tabBarStyle: { backgroundColor: '#000', borderTopColor: '#1F1F1F' }
        });
    }, [navigation]);


    const [messages, setMessages] = useState([
        { id: '1', text: lastMessage, sender: 'them' },
    ]);
    const [inputText, setInputText] = useState('');
    const flatListRef = useRef();

    const sendMessage = () => {
        if (!inputText.trim()) return;
        const newMessage = { id: Date.now().toString(), text: inputText, sender: 'me' };
        setMessages(prev => [...prev, newMessage]);
        setInputText('');
        setTimeout(() => flatListRef.current.scrollToEnd({ animated: true }), 100);
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: '#000' }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
        >
            <View className="flex-row items-center p-4 border-b border-gray-800">
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color="white" />
                </TouchableOpacity>
                <Image source={avatar} className="w-10 h-10 rounded-full ml-3 mr-3" />
                <Text className="text-white text-lg font-bold">{name}</Text>
            </View>

            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={item => item.id}
                renderItem={({ item }) => <MessageItem message={item} />}
                contentContainerStyle={{ padding: 10 }}
            />

            <ChatInput inputText={inputText} setInputText={setInputText} sendMessage={sendMessage} />
        </KeyboardAvoidingView>
    );
}
