import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ChatStack from './stacks/ChatStack';
import NotificationStack from './stacks/NotificationsStack';
import { MessageCircle, Bell } from 'lucide-react-native';
import chatListData from '../data/chatListData.json';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  const unreadCount = chatListData.filter(item => item.unread).length;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopWidth: 0,
        },
      }}
    >
      <Tab.Screen
        name="Chats"
        component={ChatStack}
        options={{
          tabBarIcon: ({ color, size }) => <MessageCircle color={color} size={size} />,
          tabBarLabel: 'Chats',
          tabBarBadge: unreadCount > 0 ? unreadCount : null,
          tabBarBadgeStyle: {
            backgroundColor: '#FF5280',
            color: 'white',
            fontWeight: 'bold',
          },
        }}
      />

      <Tab.Screen
        name="Notifications"
        component={NotificationStack}
        options={{
          tabBarIcon: ({ color, size }) => <Bell color={color} size={size} />,
          tabBarLabel: 'Notifications', 
        }}
      />
    </Tab.Navigator>
  );
}
