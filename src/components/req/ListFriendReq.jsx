import { View, Text, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import React, { useState } from 'react';
import listFriendReqDataJson from '../../data/listFriendReqData.json';
import { imageMap } from '../../data/imageMap';

export default function ListFriendReq() {
    const listFriendReqData = listFriendReqDataJson.map(friend => ({
        ...friend,
        avatar: imageMap[friend.avatar]
    }));

    const [requests, setRequests] = useState(listFriendReqData);

    const handleRespond = (id, name) => {
        Alert.alert(
            'Friend Request',
            `You have accepted ${name}'s friend request.`,
            [
                {
                    text: 'OK',
                    onPress: () => {
                        setRequests(prev =>
                            prev.filter(friend => friend.id !== id)
                        );
                    }
                }
            ]
        );
    };

    return (
        <ScrollView className="bg-black px-3 pt-5">
            <Text className="text-gray-400 text-sm mb-4 text-center">
                Here are people who have sent you friend requests.
            </Text>

            <View className="mb-16">
                {requests.map((friend, index) => (
                    <View key={friend.id}>
                        <View className="flex-row items-center p-3">
                            <Image
                                source={friend.avatar}
                                className="w-12 h-12 rounded-full mr-4"
                            />

                            <View className="flex-1">
                                <Text className="text-white font-semibold">
                                    {friend.name}
                                </Text>
                                <Text className="text-gray-400 text-sm">
                                    {friend.mutualFriends} mutual friends
                                </Text>
                            </View>

                            <TouchableOpacity
                                className="bg-blue-500 px-4 py-2 rounded-full"
                                onPress={() =>
                                    handleRespond(friend.id, friend.name)
                                }
                            >
                                <Text className="text-white text-xs font-bold">
                                    Respond
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {index !== requests.length - 1 && (
                            <View className="border-b border-gray-700 mx-3" />
                        )}
                    </View>
                ))}

                {requests.length === 0 && (
                    <Text className="text-gray-500 text-center mt-10">
                        No friend requests 
                    </Text>
                )}
            </View>
        </ScrollView>
    );
}
