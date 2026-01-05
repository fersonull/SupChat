import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/auth/Login';
import DrawerNavigator from './DrawerNavigator';
import Register from '../screens/auth/Register'

const Stack = createNativeStackNavigator();

export default function RootStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>

            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
            <Stack.Screen name="MainApp" component={DrawerNavigator} />

        </Stack.Navigator>
    )
}