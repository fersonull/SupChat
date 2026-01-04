// src/navigation/DrawerNavigator.jsx
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import BottomTabNavigator from './BottomTabNavigator';
// import SettingsStack from './stacks/SettingsStack';
// import RequestsStack from './stacks/RequestsStack';
// import ArchiveStack from './stacks/ArchiveStack';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="Home" component={BottomTabNavigator} />

      {/* <Drawer.Screen name="Settings" component={SettingsStack} />
      <Drawer.Screen name="Message Requests" component={RequestsStack} />
      <Drawer.Screen name="Archive" component={ArchiveStack} />
      <Drawer.Screen name="Friend Requests" component={RequestsStack} /> */}

    </Drawer.Navigator>
  );
}
