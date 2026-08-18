
import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, Alert, Dimensions, SafeAreaView, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useGame } from '@/contexts/GameContext';

const { width } = Dimensions.get('window');

const sustainableIcons = [
  { name: '🌱', id: 'plant', description: 'Plant Lover' },
  { name: '♻️', id: 'recycle', description: 'Recycling Hero' },
  { name: '🌍', id: 'earth', description: 'Planet Protector' },
  { name: '🌿', id: 'leaf', description: 'Green Warrior' },
  { name: '🌳', id: 'tree', description: 'Tree Hugger' },
  { name: '💧', id: 'water', description: 'Water Saver' },
  { name: '☀️', id: 'sun', description: 'Solar Champion' },
  { name: '🚲', id: 'bike', description: 'Eco Commuter' },
  { name: '🦋', id: 'butterfly', description: 'Nature Friend' },
  { name: '🌸', id: 'flower', description: 'Bloom Keeper' },
  { name: '🌾', id: 'wheat', description: 'Harvest Helper' },
  { name: '🐝', id: 'bee', description: 'Pollinator Pal' },
];

export default function ProfileSetupScreen() {
  const { edit } = useLocalSearchParams();
  const isEditing = edit === 'true';

  const { userProfile, createProfile, setUserProfile } = useGame();

  const [username, setUsername] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(sustainableIcons[0]);

  const backgroundColor = useThemeColor({}, 'background');
  const cardColor = useThemeColor({}, 'card');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  useEffect(() => {
    if (isEditing && userProfile) {
      // Pre-populate with current profile data when editing
      setUsername(userProfile.username);
      const currentIcon = sustainableIcons.find(icon => icon.id === userProfile.avatar?.id) || sustainableIcons[0];
      setSelectedIcon(currentIcon);
    }
  }, [isEditing, userProfile]);

  const handleComplete = () => {
    if (!username.trim()) {
      Alert.alert('Username Required', 'Please enter a username to continue');
      return;
    }

    if (username.trim().length < 2) {
      Alert.alert('Username Too Short', 'Username must be at least 2 characters long');
      return;
    }

    if (isEditing) {
      // Update existing profile
      const updatedProfile = {
        ...userProfile,
        username: username.trim(),
        avatar: selectedIcon,
      };
      setUserProfile(updatedProfile);
      Alert.alert('Profile Updated', 'Your profile has been successfully updated!');
      router.back();
    } else {
      // Create new profile
      createProfile(username.trim(), selectedIcon);
      router.replace('/(tabs)');
    }
  };

  const handleCancel = () => {
    if (isEditing) {
      router.back();
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <LinearGradient
        colors={[successColor, accentColor]}
        style={styles.header}
      >
        <ThemedView style={styles.headerContent}>
          {isEditing && (
            <TouchableOpacity style={styles.backButton} onPress={handleCancel}>
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
          )}
          <ThemedView style={styles.logoIcon}>
            <Ionicons name="leaf" size={60} color="white" />
          </ThemedView>
          <ThemedText style={styles.title}>
            {isEditing ? 'Edit Profile' : 'Welcome to Everleaf!'}
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            {isEditing ? 'Update your eco profile' : 'Let\'s set up your eco profile'}
          </ThemedText>
        </ThemedView>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Username Section */}
        <ThemedView style={[styles.section, { backgroundColor: cardColor }]}>
          <ThemedText style={styles.sectionTitle}>
            {isEditing ? 'Update Your Username' : 'Choose Your Username'}
          </ThemedText>
          <ThemedView style={styles.inputContainer}>
            <ThemedView style={[styles.input, { borderColor: accentColor }]}>
              <Ionicons name="person-outline" size={20} color={accentColor} style={styles.inputIcon} />
              <TextInput
                style={styles.textInput}
                value={username}
                onChangeText={setUsername}
                placeholder="Enter your username"
                placeholderTextColor="rgba(128,128,128,0.7)"
                maxLength={20}
              />
            </ThemedView>
            <ThemedText style={styles.inputHelper}>
              This will be your display name in the app
            </ThemedText>
          </ThemedView>
        </ThemedView>

        {/* Icon Selection */}
        <ThemedView style={[styles.section, { backgroundColor: cardColor }]}>
          <ThemedText style={styles.sectionTitle}>
            {isEditing ? 'Update Your Eco Avatar' : 'Pick Your Eco Avatar'}
          </ThemedText>
          <ThemedText style={styles.sectionSubtitle}>
            Choose an icon that represents your environmental passion
          </ThemedText>

          <ThemedView style={styles.iconsGrid}>
            {sustainableIcons.map((icon) => (
              <TouchableOpacity
                key={icon.id}
                style={[
                  styles.iconCard,
                  selectedIcon.id === icon.id && {
                    borderColor: accentColor,
                    borderWidth: 3,
                    backgroundColor: accentColor + '20'
                  }
                ]}
                onPress={() => setSelectedIcon(icon)}
              >
                <ThemedText style={styles.iconEmoji}>{icon.name}</ThemedText>
                <ThemedText style={styles.iconDescription}>{icon.description}</ThemedText>
              </TouchableOpacity>
            ))}
          </ThemedView>
        </ThemedView>

        {/* Preview Section */}
        <ThemedView style={[styles.section, { backgroundColor: cardColor }]}>
          <ThemedText style={styles.sectionTitle}>Profile Preview</ThemedText>
          <ThemedView style={styles.preview}>
            <ThemedView style={[styles.previewAvatar, { backgroundColor: accentColor }]}>
              <ThemedText style={styles.previewAvatarText}>{selectedIcon.name}</ThemedText>
            </ThemedView>
            <ThemedView style={styles.previewInfo}>
              <ThemedText style={styles.previewUsername}>
                {username || 'Your Username'}
              </ThemedText>
              <ThemedText style={styles.previewTitle}>
                {selectedIcon.description}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Action Buttons */}
        <ThemedView style={styles.buttonContainer}>
          {isEditing && (
            <TouchableOpacity
              style={[styles.cancelButton, { borderColor: accentColor }]}
              onPress={handleCancel}
            >
              <Ionicons name="close-circle-outline" size={24} color={accentColor} />
              <ThemedText style={[styles.cancelButtonText, { color: accentColor }]}>Cancel</ThemedText>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[
              styles.completeButton,
              {
                backgroundColor: username.trim() ? successColor : 'rgba(128,128,128,0.3)',
                opacity: username.trim() ? 1 : 0.6
              }
            ]}
            onPress={handleComplete}
            disabled={!username.trim()}
          >
            <Ionicons
              name={isEditing ? "checkmark-circle" : "checkmark-circle"}
              size={24}
              color="white"
            />
            <ThemedText style={styles.completeButtonText}>
              {isEditing ? 'Save Changes' : 'Start My Eco Journey'}
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 40,
    alignItems: 'center',
    position: 'relative',
  },
  headerContent: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    width: '100%',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  section: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 16,
  },
  inputContainer: {
    backgroundColor: 'transparent',
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: 'white',
  },
  inputHelper: {
    fontSize: 12,
    opacity: 0.6,
  },
  iconsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    backgroundColor: 'transparent',
  },
  iconCard: {
    width: (width - 80) / 3,
    minHeight: 100,
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    marginBottom: 8,
  },
  iconEmoji: {
    fontSize: 32,
    marginBottom: 4,
    textAlign: 'center',
    lineHeight: 36,
  },
  iconDescription: {
    fontSize: 10,
    textAlign: 'center',
    opacity: 0.9,
    fontWeight: '600',
    lineHeight: 12,
    paddingHorizontal: 2,
    flexWrap: 'wrap',
    width: '100%',
  },
  preview: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  previewAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  previewAvatarText: {
    fontSize: 24,
  },
  previewInfo: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  previewUsername: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  previewTitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  buttonContainer: {
    padding: 16,
    backgroundColor: 'transparent',
    gap: 12,
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 12,
    gap: 8,
    borderWidth: 2,
    backgroundColor: 'transparent',
  },
  cancelButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 12,
    gap: 8,
  },
  completeButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
