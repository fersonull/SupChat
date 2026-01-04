import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { Settings, Archive, MessageCircleMore, Users } from 'lucide-react-native';

export default function DrawerNav({ navigation }) {

    return (
        <View className="flex-1 bg-[#1C1C1E] p-4">
            <View className="flex-row items-center mb-6 mt-4">
                <Image
                    source={require('../assets/pictures/image.jpg')}
                    className="w-14 h-14 rounded-full mr-3"
                />
                <View>
                    <Text className="text-white text-lg font-bold">Fieal Lawig</Text>
                </View>
            </View>

            <View className="mt-2">
                <View className='mb-2'>
                    <TouchableOpacity
                        className="flex-row items-center h-12 px-4 mb-5  rounded-xl "
                        activeOpacity={0.7}
                        onPress={() => console.log('Settings Pressed')}
                    >
                        <View className="w-10 items-center bg-[#2C2C2E] rounded-xl h-10 justify-center">

                            <Settings size={22} color="#ffff" />
                        </View>
                        <Text className="text-white font-semibold text-base ml-2">Settings</Text>
                    </TouchableOpacity>
                </View>

                <View className='mb-4'>
                    <Text className="text-xs text-gray-400  mb-5 px-1">
                        CHATS
                    </Text>

                    <TouchableOpacity
                        className="flex-row items-center h-12 px-4 mb-5 rounded-xl"
                        activeOpacity={0.7}
                        onPress={() => navigation.navigate('Requests', { screen: 'MessageRequest'})}
                    >
                        <View className="w-10 items-center bg-[#2C2C2E] rounded-xl h-10 justify-center">
                            <MessageCircleMore size={22} color="#ffff" />
                        </View>
                        <Text className="text-white text-base ml-2 font-semibold">
                            Message Requests
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        className="flex-row items-center h-12 px-4 mb-2 rounded-xl"
                        activeOpacity={0.7}
                        onPress={() => navigation.navigate('Archive')}
                    >
                        <View className="w-10 items-center bg-[#2C2C2E] rounded-xl h-10 justify-center">
                            <Archive size={22} color="#ffff" />
                        </View>
                        <Text className="text-white text-base ml-2 font-semibold ">Archive</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View className="mb-3">
                <Text className="text-xs text-gray-400 mb-5 px-1">
                    MORE
                </Text>

                <TouchableOpacity
                    className="flex-row items-center h-12 px-4 mb-2 rounded-xl"
                    activeOpacity={0.7}
                   onPress={() => navigation.navigate('Requests', { screen: 'FriendRequest'})}
                >
                    <View className="w-10 items-center bg-[#2C2C2E] rounded-xl h-10 justify-center">
                        <Users size={22} color="#ffff" />
                    </View>
                    <Text className="text-white text-base ml-2 font-semibold ">Friend Request</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
}
