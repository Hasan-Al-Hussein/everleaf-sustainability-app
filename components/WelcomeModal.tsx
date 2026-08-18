import React from 'react';
import { StyleSheet, Modal, TouchableOpacity, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width, height } = Dimensions.get('window');

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function WelcomeModal({ visible, onClose }: Props) {
  const successColor = useThemeColor({}, 'success');
  const accentColor = useThemeColor({}, 'accent');

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <ThemedView style={styles.overlay}>
        <LinearGradient
          colors={[successColor, '#66BB6A']}
          style={styles.container}
        >
          <ThemedView style={styles.content}>
            <ThemedText style={styles.emoji}>🌱</ThemedText>
            <ThemedText style={styles.title}>Welcome to Everleaf!</ThemedText>
            <ThemedText style={styles.subtitle}>
              Take photos, complete eco-challenges, and make a positive impact on the environment
            </ThemedText>

            <ThemedView style={styles.features}>
              <ThemedView style={styles.feature}>
                <Ionicons name="camera" size={24} color="white" />
                <ThemedText style={styles.featureText}>Photo Challenges</ThemedText>
              </ThemedView>

              <ThemedView style={styles.feature}>
                <Ionicons name="star" size={24} color="white" />
                <ThemedText style={styles.featureText}>Earn Points</ThemedText>
              </ThemedView>

              <ThemedView style={styles.feature}>
                <Ionicons name="medal" size={24} color="white" />
                <ThemedText style={styles.featureText}>Unlock Badges</ThemedText>
              </ThemedView>
            </ThemedView>

            <TouchableOpacity
              style={[styles.getStartedButton, { backgroundColor: accentColor }]}
              onPress={onClose}
            >
              <ThemedText style={styles.getStartedText}>Start Your Eco Journey</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </LinearGradient>
      </ThemedView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: width * 0.9,
    maxHeight: height * 0.8,
    borderRadius: 24,
    overflow: 'hidden',
  },
  content: {
    padding: 32,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 24,
    marginBottom: 32,
  },
  features: {
    backgroundColor: 'transparent',
    marginBottom: 32,
    gap: 16,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  featureText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  getStartedButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  getStartedText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
