import { View, Text, ScrollView, TouchableOpacity, Image, Alert, Pressable } from 'react-native';
import React from 'react';
import { listFriendReqData } from '../../data/listFriendReqData';

export default function ListFriendReq({ navigation }) {
    return (
        <ScrollView className="h-screen bg-black px-3 pt-5">

            <Text className="text-gray-400 text-sm mb-4 text-center">
                Here are people who have sent you friend requests. Tap to view their profile or accept.
            </Text>

            <View className="mb-16"> 
                {listFriendReqData.map((friend, index) => (
                    <View key={friend.id}>
                        <TouchableOpacity
                            className="flex-row items-center p-3"
                            activeOpacity={0.7}
                            onPress={() => console.log(`Open profile of ${friend.name}`)}
                        >
                            <Image
                                source={friend.avatar}
                                className="w-12 h-12 rounded-full mr-4"
                            />
                            <View className="flex-1">
                                <Text className="text-white font-semibold">{friend.name}</Text>  
                                <Text className="text-gray-400 text-sm">
                                    {friend.mutualFriends} mutual friends
                                </Text>
                            </View>

                            <Pressable
                                className="bg-blue-500 px-4 py-2 rounded-full"
                                onPress={() => Alert.alert('Friend Request', `You have accepted ${friend.name}'s friend request.`)}
                            >
                                <Text className="text-white text-xs font-bold">Respond</Text>
                            </Pressable>
                        </TouchableOpacity>

                        {index !== listFriendReqData.length - 1 && (
                            <View className="border-b border-gray-700 mx-3" />
                        )}
                    </View>
                ))}
            </View>
        </ScrollView>
    );
}
