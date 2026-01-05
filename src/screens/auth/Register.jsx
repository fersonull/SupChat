import { View, Text, TouchableOpacity, TextInput, Image } from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const logo = require("../../assets/pictures/logo.png");

export default function Register() {
    const navigation = useNavigation();

    const [name, setName] = useState('');
    const [emailOrPhone, setEmailOrPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    return (
        <View className="flex-1 bg-black/95 justify-center px-6">

            <View className="p-8 rounded-2xl">
                <View className="items-center mb-4">
                    <Image
                        source={logo}
                        className="w-48 h-48"
                        resizeMode="contain"
                    />
                </View>

                <Text className="text-white text-center mb-10 text-xl font-bold">
                    Create your account
                </Text>

                <View className="mb-5">
                    <TextInput
                        className="border border-gray-400 p-4 rounded-xl text-white"
                        placeholder="Full Name"
                        placeholderTextColor="#9CA3AF"
                        value={name}
                        onChangeText={setName}
                    />
                </View>

                <View className="mb-5">
                    <TextInput
                        className="border border-gray-400 p-4 rounded-xl text-white"
                        placeholder="Phone number or email"
                        placeholderTextColor="#9CA3AF"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        value={emailOrPhone}
                        onChangeText={setEmailOrPhone}
                    />
                </View>

                <View className="mb-5">
                    <TextInput
                        className="border border-gray-400 p-4 rounded-xl text-white"
                        placeholder="Password"
                        placeholderTextColor="#9CA3AF"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                </View>

                <View className="mb-6">
                    <TextInput
                        className="border border-gray-400 p-4 rounded-xl text-black"
                        placeholder="Confirm Password"
                        placeholderTextColor="#9CA3AF"
                        secureTextEntry
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                    />
                </View>

                <TouchableOpacity
                    className="bg-[#00B2FF] p-4 rounded-xl mt-2"
                    onPress={() => navigation.navigate('MainApp')}
                >
                    <Text className="text-white font-bold text-center text-lg">Register</Text>
                </TouchableOpacity>

            </View>

            <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                className="mt-4"
            >
                <Text className="text-white text-center">
                    Already have an account? Login
                </Text>
            </TouchableOpacity>
        </View>
    );
}
