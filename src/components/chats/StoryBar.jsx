import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import storyBarDataJson from '../../data/storyBarData.json';
import { Plus } from 'lucide-react-native';
import { imageMap } from '../../data/imageMap';

export default function StoryBar() {
  const storyBarData = storyBarDataJson.map(story => ({
    ...story,
    image: imageMap[story.image]
  }));

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <TouchableOpacity style={styles.storyItem}>
          <View style={styles.yourStoryCircle}>
            <Image
              source={require('../../assets/pictures/image.jpg')}
              style={styles.storyImage}
              resizeMode="cover"
            />
            <View style={styles.plusIcon}>
              <Plus color="white" size={12} strokeWidth={3} />
            </View>
          </View>
          <Text style={styles.storyName} numberOfLines={1}>
            You
          </Text>
        </TouchableOpacity>

        {storyBarData.map((story) => (
          <TouchableOpacity key={story.id} style={styles.storyItem}>
            <View
              style={[
                styles.storyCircle,
                { borderColor: story.isSeen ? '#6B7280' : '#3B82F6' }, 
              ]}
            >
              <Image source={story.image} style={styles.storyImage} resizeMode="cover" />
            </View>
            <Text style={styles.storyName} numberOfLines={1}>
              {story.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    marginLeft: 10,
  },
  storyItem: {
    marginRight: 12,
    alignItems: 'center',
  },
  yourStoryCircle: {
    width: 60,
    height: 60,
    borderRadius: 999,
    backgroundColor: '#1C1C1E',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  storyCircle: {
    width: 60,
    height: 60,
    borderRadius: 999,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
    width: 55,
    height: 55,
    borderRadius: 999,
  },
  plusIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 999,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#000000',
  },
  storyName: {
    color: 'white',
    fontSize: 10,
    marginTop: 2,
    maxWidth: 50,
    textAlign: 'center',
  },
});
