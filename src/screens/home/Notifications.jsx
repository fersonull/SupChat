import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import Header from '../../components/Header';
import { MessageCircleMore } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import PeopleYouMayKnow from '../../components/notifications/PeopleYouMayKnow';

export default function Notifications({navigation}) {
  // const navigation = useNavigation();

  return (
    <ScrollView className="flex-1 bg-black" showsVerticalScrollIndicator={true}>
      <Header title="Notifications" />

      <View className="flex-1 px-3 py-2">
        <Text className="text-gray-400 mb-2">Earlier</Text>

        <TouchableOpacity
          className="flex-row items-center bg-[#1C1C1E] p-3 rounded-xl mb-2"
          activeOpacity={0.7}
          onPress={() => navigation.navigate('Requests', { screen: 'MessageRequest' })}
        >
          <View className="w-14 h-14 rounded-full bg-[#1C1C1E] justify-center items-center mr-3 relative">
            <MessageCircleMore color="white" size={20} />

            <View className="absolute bottom-0 right-0 w-5 h-5 bg-[#FF5280] rounded-full justify-center items-center border ">
              <Text className="text-white text-[10px] font-bold">13</Text>
            </View>
          </View>

          <View className="flex-1">
            <Text className="text-white font-bold text-sm">
              New Message Request
            </Text>
            <Text className="text-gray-400 text-xs mt-1">
              You have 7 new message requests
            </Text>
          </View>

          <Text className="text-gray-400 text-xs">Nov 8</Text>
        </TouchableOpacity>

        <PeopleYouMayKnow />
        
      </View>

    </ScrollView>
  );
}
