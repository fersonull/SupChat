import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Archive from '../../screens/archive/Archive';


const Stack = createNativeStackNavigator();

export default function ArchiveStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Archive" component={Archive} />
    </Stack.Navigator>
  );
}
