import React, { useEffect } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface ChallengeCompleteProps {
  visible: boolean;
  onComplete: () => void;
}

export function ChallengeComplete({ visible, onComplete }: ChallengeCompleteProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onComplete();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <ThemedView style={styles.overlay}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.confetti}>
          <ThemedText style={styles.confettiText}>🎉</ThemedText>
        </ThemedView>

        <ThemedView style={styles.content}>
          <Ionicons name="checkmark-circle" size={64} color="#4CAF50" />
          <ThemedText type="title" style={styles.title}>
            Challenge Complete!
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            {"Great job! You've earned points for completing this challenge."}
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  container: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    maxWidth: width * 0.8,
    margin: 20,
  },
  confetti: {
    position: 'absolute',
    top: -20,
    right: -20,
  },
  confettiText: {
    fontSize: 32,
  },
  content: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  title: {
    marginTop: 16,
    textAlign: 'center',
    color: '#2E7D32',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 12,
    opacity: 0.8,
  },
});
