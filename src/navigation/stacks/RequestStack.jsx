import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MessageRequest from '../../screens/requests/MessageRequest';
import FriendRequests from '../../screens/requests/FriendRequest';
const Stack = createNativeStackNavigator();

export default function RequestsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MessageRequest" component={MessageRequest} />
      <Stack.Screen name="FriendRequest" component={FriendRequests} />
    </Stack.Navigator>
  );
}
