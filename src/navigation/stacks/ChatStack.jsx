import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ChatList from '../../screens/home/ChatList';
import ChatRoom from '../../screens/home/ChatRoom'

const Stack = createNativeStackNavigator();

export default function ChatStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ChatList" component={ChatList} />
      <Stack.Screen name="ChatRoom" component={ChatRoom}
       
      />
    </Stack.Navigator>
  );
}
