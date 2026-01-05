import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { ArrowLeft } from 'lucide-react-native';
import SettingsComponent from '../../components/settings/SettingsComponent'

export default function Settings({navigation}) {
  return (
    <ScrollView className="h-screen bg-black px-3 pt-5">

      <TouchableOpacity
        onPress={() => navigation.getParent()?.navigate('Home')}
        className="flex-row items-center mb-4"
        activeOpacity={0.7}
      >
        <ArrowLeft size={20} color="white" />
        <Text className="text-white text-base ml-2">Back</Text>
      </TouchableOpacity>

      <Text className="text-white text-xl font-bold mb-2 text-center">
        Settings
      </Text>

      <SettingsComponent />



    </ScrollView>
  )
}