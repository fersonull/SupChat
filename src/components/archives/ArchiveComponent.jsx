import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import archiveDataJson from '../../data/archiveData.json';
import { imageMap } from '../../data/imageMap';

export default function ArchiveComponent() {
  const archiveData = archiveDataJson.map(item => ({
    ...item,
    picture: imageMap[item.picture]
  }));

  const filterByType = (type) => archiveData.filter(item => item.type === type);

  return (
    <ScrollView showsVerticalScrollIndicator={false} className="mt-3">

      <View className="mb-6">
        <Text className="text-gray-400 font-bold mb-2 px-2">Old Chats / Muted Chats</Text>
        {filterByType('oldChat').concat(filterByType('mutedChat')).map((item) => (
          <TouchableOpacity
            key={item.id}
            className="flex-row items-center  p-3 rounded-xl mb-2"
            activeOpacity={0.7}
          >
            <Image
              source={item.picture}
              className="w-12 h-12 rounded-full mr-4"
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="text-white font-semibold">{item.title}</Text>
              <Text className="text-gray-400 text-sm mt-1" numberOfLines={1}>
                {item.preview}
              </Text>
            </View>
            <Text className="text-gray-400 text-xs ml-2">{item.date}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View className="mb-6">
        <Text className="text-gray-400 font-bold mb-2 px-2">People You May Know (Dismissed)</Text>
        {filterByType('dismissedPerson').map((item) => (
          <TouchableOpacity
            key={item.id}
            className="flex-row items-center  p-3 rounded-xl mb-2"
            activeOpacity={0.7}
          >
            <Image
              source={item.picture}
              className="w-12 h-12 rounded-full mr-4"
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="text-white font-semibold">{item.title}</Text>
              <Text className="text-gray-400 text-sm mt-1" numberOfLines={1}>
                {item.preview}
              </Text>
            </View>
            <Text className="text-gray-400 text-xs ml-2">{item.date}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View className="mb-6">
        <Text className="text-gray-400 font-bold mb-2 px-2">Friend Requests (Archived)</Text>
        {filterByType('archivedRequest').map((item) => (
          <TouchableOpacity
            key={item.id}
            className="flex-row items-center p-3 rounded-xl mb-2"
            activeOpacity={0.7}
          >
            <Image
              source={item.picture}
              className="w-12 h-12 rounded-full mr-4"
              resizeMode="cover"
            />
            <View className="flex-1">
              <Text className="text-white font-semibold">{item.title}</Text>
              <Text className="text-gray-400 text-sm mt-1" numberOfLines={1}>
                {item.preview}
              </Text>
            </View>
            <Text className="text-gray-400 text-xs ml-2">{item.date}</Text>
          </TouchableOpacity>
        ))}
      </View>

    </ScrollView>
  );
}
