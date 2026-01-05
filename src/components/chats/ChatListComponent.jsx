import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
  Platform,
  ActionSheetIOS
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function ChatListComponent({ data, onArchive, onDelete }) {
  const navigation = useNavigation();

  const handleLongPress = (item) => {
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          title: item.name,
          options: ['Cancel', 'Archive', 'Delete'],
          cancelButtonIndex: 0,
          destructiveButtonIndex: 2,
        },
        (buttonIndex) => {
          if (buttonIndex === 1) onArchive(item);
          if (buttonIndex === 2) onDelete(item.id);
        }
      );
    } else {
      Alert.alert(
        item.name,
        'Choose an action',
        [
          { text: 'Archive', onPress: () => onArchive(item) }, 
          { text: 'Delete', style: 'destructive', onPress: () => onDelete(item.id) },
          { text: 'Cancel', style: 'cancel' },
        ]
      );
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      className="flex-row items-center px-4 py-3"
      onPress={() =>
        navigation.navigate('ChatRoom', {
          userId: item.id,
          name: item.name,
          avatar: item.avatar,
           lastMessage: item.lastMessage,
        })
      }
      onLongPress={() => handleLongPress(item)}
    >
      <Image
        source={item.avatar}
        className="w-[52px] h-[52px] rounded-full mr-3"
        resizeMode="cover"
      />
      <View className="flex-1">
        <View className="flex-row justify-between items-center mb-1">
          <Text
            className={`text-[16px] ${item.unread ? 'text-white font-bold' : 'text-white font-semibold'}`}
          >
            {item.name}
          </Text>
          <Text className="text-gray-400 text-xs">{item.time}</Text>
        </View>

        <View className="flex-row items-center">
          <Text numberOfLines={1} className={`flex-1 text-sm ${item.unread ? 'text-white font-semibold' : 'text-gray-400'}`}>
            {item.lastMessage}
          </Text>
          {item.unread && <View className="w-2 h-2 bg-blue-500 rounded-full ml-2" />}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
    />
  );
}
