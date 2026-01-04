import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import ListMessReq from '../../components/req/ListMessReq';
import { ArrowLeft } from 'lucide-react-native';

export default function MessageRequest({ navigation }) {
    return (
        <ScrollView className="h-screen bg-black px-3 pt-5" >
            
            <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="flex-row items-center mb-4"
                activeOpacity={0.7}
            >
                <ArrowLeft size={20} color="white" />
                <Text className="text-white text-base ml-2">Back</Text>
            </TouchableOpacity>

            {/* Page Title */}
            <Text className="text-white text-xl font-bold mb-2 text-center">
                Message Requests
            </Text>

            {/* Description */}
            <Text className="text-gray-400 text-sm mb-4 text-center">
                Open a chat to get more info about who's messaging you. They won't know you've seen it until you reply.
            </Text>

            {/* Messages */}
            <ListMessReq />
        </ScrollView>
    );
}
