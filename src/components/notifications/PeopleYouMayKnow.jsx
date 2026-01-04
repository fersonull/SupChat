import { View, Text, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import React from 'react';
import { peopleYouMayKnowData } from '../../data/peopleYouMayKnowData';

export default function PeopleYouMayKnow() {
  return (
    <View className="mt-4 flex-1">
      {/* Section Title */}
      <Text className="text-gray-400 px-3 mb-2 font-bold text-sm">
        People You May Know
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="px-3"
      >
        {peopleYouMayKnowData.map((person) => (
          <View
            key={person.id}
            className="flex-row items-center rounded-xl" 
          >
            <View className="relative mr-5 p-3">
              <Image
                source={person.image}
                className="w-14 h-14 rounded-full"
              />
              {person.isOnline && (
                <View className="absolute bottom-0 right-0 w-4 h-4 bg-green-900 rounded-full border border-black" />
              )}
            </View>

            <View className="flex-1 justify-center">
              <Text className="text-white font-semibold text-sm">
                {person.name}
              </Text>
              <Text className="text-gray-400 text-xs mt-1">
                {person.mutualFriends} mutual friends
              </Text>
            </View>

            <TouchableOpacity className="bg-blue-500 px-4 py-2 rounded-full" onPress={() => Alert.alert('Friend Request Sent', `You have sent a friend request to ${person.name}.`)}>
              <Text className="text-white text-xs font-bold text-center">
                Add Friend
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
