import { View, Text, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import peopleYouMayKnowDataJson from '../../data/peopleYouMayKnowData.json';
import { imageMap } from '../../data/imageMap';

export default function PeopleYouMayKnow() {
  const peopleYouMayKnowData = peopleYouMayKnowDataJson.map(person => ({
    ...person,
    image: imageMap[person.image]
  }));

  const [people, setPeople] = useState(peopleYouMayKnowData);

  const handleAddFriend = (id, name) => {
    Alert.alert(
      'Friend Request Sent',
      `You have sent a friend request to ${name}.`,
      [
        {
          text: 'OK',
          onPress: () => {
            setPeople(prev =>
              prev.filter(person => person.id !== id)
            );
          }
        }
      ]
    );
  };

  return (
    <View className="mt-4 flex-1">
      <Text className="text-gray-400 px-3 mb-2 font-bold text-sm">
        People You May Know
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="px-3"
      >
        {people.map((person) => (
          <View
            key={person.id}
            className="flex-row items-center rounded-xl mb-3"
          >
            <View className="relative mr-5 p-3">
              <Image
                source={person.image}
                className="w-14 h-14 rounded-full"
              />

              {person.isOnline && (
                <View className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border border-black" />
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

            <TouchableOpacity
              className="bg-blue-500 px-4 py-2 rounded-full"
              onPress={() => handleAddFriend(person.id, person.name)}
            >
              <Text className="text-white text-xs font-bold text-center">
                Add Friend
              </Text>
            </TouchableOpacity>
          </View>
        ))}

        {people.length === 0 && (
          <Text className="text-gray-500 text-center mt-6">
            No more suggestions 👀
          </Text>
        )}
      </ScrollView>
    </View>
  );
}
