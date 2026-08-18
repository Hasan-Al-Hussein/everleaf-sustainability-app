
import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { ThemedView } from './ThemedView';

interface BackgroundImageProps {
  children: React.ReactNode;
  style?: ViewStyle;
  imageUri?: string;
}

export function BackgroundImage({
  children,
  style,
  imageUri = 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop&crop=center'
}: BackgroundImageProps) {
  return (
    <ThemedView style={[styles.container, style]}>
      <Image
        source={{ uri: imageUri }}
        style={styles.backgroundImage}
      />
      <ThemedView style={styles.overlay}>
        {children}
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  overlay: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
});
