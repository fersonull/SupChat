import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Menu, SquarePen } from 'lucide-react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Header({ title }) {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.leftIcon}
        onPress={() => navigation.toggleDrawer()}
      >
        <Menu color="white" size={28} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.rightIcon}
        onPress={() => console.log('New Message')}
      >
        <SquarePen color="white" size={26} />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 64,
    justifyContent: 'center',
    position: 'relative',
    marginTop: 5,
  },
  leftIcon: {
    position: 'absolute',
    left: 16,
    top: '50%',
    transform: [{ translateY: -14 }],
  },
  rightIcon: {
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: [{ translateY: -13 }],
  },
  title: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    transform: [{ translateX: -50 }, { translateY: -10 }],
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
