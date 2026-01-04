import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabNavigator from './BottomTabNavigator';
import DrawerNav from '../components/DrawerNav';
import RequestsStack from './stacks/RequestStack';
import ArchiveStack from './stacks/ArchiveStack';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: '#1C1C1E',
          width: 250,
        },
        drawerActiveTintColor: '#FF5280', 
        drawerInactiveTintColor: '#ccc', 
      }}
      drawerContent={(props) => <DrawerNav {...props} />}
    >
      <Drawer.Screen name="Home" component={BottomTabNavigator} />

      {/* Uncomment these when you add other stacks */}
      {/*
      <Drawer.Screen name="Settings" component={SettingsStack} />
      */}
      {/* <Drawer.Screen name="Friend Requests" component={RequestsStack} /> */}
      <Drawer.Screen name="Archive" component={ArchiveStack} />
      <Drawer.Screen name="Requests" component={RequestsStack} />
    </Drawer.Navigator>
  );
}
