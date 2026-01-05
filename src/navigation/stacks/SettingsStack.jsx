import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Settings from '../../screens/settings/Settings';

const Stack = createNativeStackNavigator();

export default function SettingsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Setting" component={Settings} />
    </Stack.Navigator>
  );
}
