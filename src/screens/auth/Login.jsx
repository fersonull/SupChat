import { View, Text, TouchableOpacity, TextInput, Image } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import ChatList from '../home/ChatList';

const logo = require("../../assets/pictures/logo.png");

export default function Login() {
    const navigation = useNavigation();

    return (
        <View className="flex-1 bg-black/95 justify-center px-6">

            <View className=" p-8 rounded-2xl">
                <View className="items-center mb-4 ">
                    <Image
                        source={logo}
                        className="w-48 h-48"
                        resizeMode="contain"
                    />
                </View>
                <Text className="text-white text-center mb-10 text-xl font-bold">Login in with your phone number or email</Text>
                <View className="mb-5">
                    {/* <Text className="font-outfitBold text-white mb-2">Email</Text> */}
                    <TextInput
                        className="border border-gray-400 p-4 rounded-xl text-black"
                        placeholder="Phone number or email"
                        placeholderTextColor="#9CA3AF"
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                </View>

                <View className="mb-4">
                    {/* <Text className="font-outfitBold text-white mb-2">Password</Text> */}
                    <TextInput
                        className="border border-gray-400 p-4 rounded-xl text-black"
                        placeholder="Password"
                        placeholderTextColor="#9CA3AF"
                        secureTextEntry
                    />
                </View>

                <View className="items-end mb-6">
                    <TouchableOpacity
                        activeOpacity={0.8}
                    >
                        <Text className="font-outfitBold text-white">
                            Forgot Password?
                        </Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity className="bg-[#00B2FF] p-4 rounded-xl mt-2"
                onPress ={() => navigation.navigate('ChatList')}>
                    <Text className="text-white font-bold text-center text-lg">Login</Text>
                </TouchableOpacity> 

                {/* <TouchableOpacity className="bg-[#00B2FF] p-4 rounded-xl mt-2"
                onPress ={() => navigation.navigate('Home')}>
                    <Text className="text-white font-bold text-center text-lg">Register</Text>
                </TouchableOpacity> */}
            </View>
        </View>
    );
}
