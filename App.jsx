import { View, Text } from 'react-native'
import React from 'react'
import "./global.css"
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native'
import Login from './src/screens/auth/Login';



export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
      <Login />
      </NavigationContainer>
    </SafeAreaProvider>

  )
}

// #FF5280 pink
// #00B2FF blue