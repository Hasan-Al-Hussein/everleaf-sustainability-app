
import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useGame } from '@/contexts/GameContext';

interface Challenge {
  title: string;
  description: string;
  points: number;
  icon: string;
  image: string;
}

interface Category {
  title: string;
  icon: string;
  image: string;
  slug: string;
}

// All challenges from all categories combined for daily rotation
const dailyChallenges: Challenge[] = [
  // Green Transportation Challenges
  {
    title: 'Bike to Work',
    description: 'Use your bicycle for your commute today',
    points: 60,
    icon: 'bicycle',
    image: 'https://images.unsplash.com/photo-1558618666-fbd26c85cd64?w=400&h=300&fit=crop',
  },
  {
    title: 'Public Transit',
    description: 'Take the bus, train, or metro instead of driving',
    points: 50,
    icon: 'bus',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop',
  },
  {
    title: 'Walking Journey',
    description: 'Choose to walk for short trips instead of driving',
    points: 40,
    icon: 'walk',
    image: 'https://images.unsplash.com/photo-1502904550040-7534597429ae?w=400&h=300&fit=crop',
  },
  {
    title: 'Carpooling',
    description: 'Share a ride with others to reduce emissions',
    points: 45,
    icon: 'people',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
  },

  // Waste Reduction Challenges
  {
    title: 'Zero Waste Day',
    description: 'Avoid creating any unnecessary waste today',
    points: 70,
    icon: 'trash',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop',
  },
  {
    title: 'Reusable Bags',
    description: 'Use reusable bags for all your shopping',
    points: 30,
    icon: 'bag',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
  },
  {
    title: 'Composting',
    description: 'Start or maintain a compost system',
    points: 50,
    icon: 'leaf',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
  },
  {
    title: 'Plastic-Free',
    description: 'Avoid single-use plastics for the entire day',
    points: 60,
    icon: 'water',
    image: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=400&h=300&fit=crop',
  },

  // Energy Conservation Challenges
  {
    title: 'LED Upgrade',
    description: 'Replace incandescent bulbs with LED lights',
    points: 40,
    icon: 'bulb',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop',
  },
  {
    title: 'Unplug Devices',
    description: 'Unplug electronics when not in use',
    points: 25,
    icon: 'power',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a3b0e0?w=400&h=300&fit=crop',
  },
  {
    title: 'Natural Light',
    description: 'Use natural light instead of artificial lighting',
    points: 30,
    icon: 'sunny',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop',
  },
  {
    title: 'Energy Audit',
    description: 'Conduct an energy audit of your home',
    points: 55,
    icon: 'analytics',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
  },

  // Plant Life Challenges
  {
    title: 'Plant a Seed',
    description: 'Plant a new seed or seedling today',
    points: 50,
    icon: 'flower',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
  },
  {
    title: 'Herb Garden',
    description: 'Start or tend to an herb garden',
    points: 45,
    icon: 'leaf',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=300&fit=crop',
  },
  {
    title: 'Tree Care',
    description: 'Water, prune, or care for a tree',
    points: 40,
    icon: 'tree',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
  },
  {
    title: 'Indoor Plants',
    description: 'Care for your indoor plants',
    points: 35,
    icon: 'home',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400&h=300&fit=crop',
  },

  // Water Conservation Challenges
  {
    title: 'Shorter Showers',
    description: 'Take a 5-minute shower instead of your usual time',
    points: 40,
    icon: 'water',
    image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop',
  },
  {
    title: 'Fix Water Leaks',
    description: 'Check and fix any dripping faucets or leaks',
    points: 50,
    icon: 'build',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop',
  },
  {
    title: 'Rainwater Collection',
    description: 'Set up a system to collect rainwater for plants',
    points: 60,
    icon: 'rainy',
    image: 'https://images.unsplash.com/photo-1515694346937-94d8e4e41f0?w=400&h=300&fit=crop',
  },
  {
    title: 'Water-Efficient Appliances',
    description: 'Use water-efficient settings on appliances',
    points: 35,
    icon: 'settings',
    image: 'https://images.unsplash.com/photo-1558618666-fbd26c85cd64?w=400&h=300&fit=crop',
  },

  // Sustainable Food Challenges
  {
    title: 'Local Produce',
    description: 'Buy locally grown fruits and vegetables',
    points: 45,
    icon: 'location',
    image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&h=300&fit=crop',
  },
  {
    title: 'Plant-Based Meal',
    description: 'Prepare a completely plant-based meal',
    points: 50,
    icon: 'leaf',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
  },
  {
    title: 'Grow Your Own Herbs',
    description: 'Start an herb garden or tend to existing herbs',
    points: 55,
    icon: 'flower',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=300&fit=crop',
  },
  {
    title: 'Reduce Food Waste',
    description: 'Use up leftovers or creatively repurpose ingredients',
    points: 40,
    icon: 'trash',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop',
  },

  // Energy Efficiency Challenges
  {
    title: 'Smart Thermostat Setup',
    description: 'Install or optimize your smart thermostat settings',
    points: 55,
    icon: 'thermometer',
    image: 'https://images.unsplash.com/photo-1558618666-fbd26c85cd64?w=400&h=300&fit=crop',
  },
  {
    title: 'LED Upgrade',
    description: 'Replace old bulbs with energy-efficient LED lights',
    points: 40,
    icon: 'bulb',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop',
  },
  {
    title: 'Energy Audit',
    description: 'Conduct a home energy audit to identify inefficiencies',
    points: 65,
    icon: 'analytics',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
  },
  {
    title: 'Appliance Efficiency',
    description: 'Use energy-efficient settings on your appliances',
    points: 35,
    icon: 'settings',
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a3b0e0?w=400&h=300&fit=crop',
  },
  {
    title: 'Eco-Friendly Products',
    description: 'Choose biodegradable or reusable products',
    points: 40,
    icon: 'leaf',
    image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=300&fit=crop',
  },
];

const categories: Category[] = [
  {
    title: 'Energy Saving',
    icon: 'flash',
    image: 'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=400&h=300&fit=crop',
    slug: 'energy-conservation',
  },
  {
    title: 'Waste Reduction',
    icon: 'trash',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop',
    slug: 'waste-reduction',
  },
  {
    title: 'Green Transportation',
    icon: 'bicycle',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop',
    slug: 'green-transportation',
  },
  {
    title: 'Plant Life',
    icon: 'flower',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    slug: 'plant-life',
  },
  {
    title: 'Water Conservation',
    icon: 'water',
    image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop',
    slug: 'water-conservation',
  },
  {
    title: 'Sustainable Food',
    icon: 'nutrition',
    image: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400&h=300&fit=crop',
    slug: 'sustainable-food',
  },
];

export default function HomeScreen() {
  const [todaysChallenge, setTodaysChallenge] = useState<Challenge>(dailyChallenges[0]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { userProfile, userProgress, updateProgress, markChallengeComplete, currentChallengeIndex, getNextChallenge } = useGame();
  const router = useRouter();

  const backgroundColor = useThemeColor({}, 'background');
  const cardColor = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  useEffect(() => {
    // Set the challenge based on the current challenge index from context
    console.log('Setting challenge index:', currentChallengeIndex);
    setTodaysChallenge(dailyChallenges[currentChallengeIndex]);
  }, [currentChallengeIndex]);

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Camera Permission Required', 'Please enable camera access to take photos.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        mediaTypes: 'images',
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Camera Error', 'Could not access camera. Please try again.');
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Gallery Error', 'Could not access photo library.');
    }
  };

  const completeChallenge = () => {
    if (!selectedImage) {
      Alert.alert('No Image', 'Please select or take a photo first.');
      return;
    }

    updateProgress(todaysChallenge.points, todaysChallenge.title);
    markChallengeComplete(todaysChallenge.title);
    getNextChallenge(dailyChallenges.length); // Move to the next challenge
    Alert.alert('🎉 Amazing Work!', `Fantastic! You've earned ${todaysChallenge.points} points for completing "${todaysChallenge.title}". Keep up the great work making a positive impact!`);
    setSelectedImage(null);
  };

  const navigateToCategory = (slug: string) => {
    router.push(`/category/${slug}`);
  };

  const openSettings = () => {
    router.push('/profile-setup?edit=true');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <LinearGradient
          colors={[successColor, accentColor]}
          style={styles.header}
        >
          <ThemedView style={styles.headerContent}>
            {/* App Branding Section */}
            <ThemedView style={styles.brandingSection}>
              <ThemedView style={[styles.logoContainer, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                <Ionicons name="leaf" size={32} color="white" />
              </ThemedView>
              <ThemedText style={styles.appTitle}>Everleaf</ThemedText>
              <ThemedText style={styles.appTagline}>Capture Your Green Journey</ThemedText>
            </ThemedView>

            {/* Welcome Section */}
            <ThemedView style={[styles.welcomeCard, { backgroundColor: 'rgba(0,0,0,0.2)' }]}>
              <ThemedView style={styles.welcomeHeader}>
                <ThemedView style={styles.userInfo}>
                  <ThemedView style={[styles.userAvatar, { backgroundColor: accentColor }]}>
                    <ThemedText style={styles.avatarEmoji}>
                      {userProfile.avatar?.name || '☀️'}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.userDetails}>
                    <ThemedText style={styles.welcomeText}>Welcome back,</ThemedText>
                    <ThemedText style={styles.userName}>
                      {userProfile.username || 'User'}
                    </ThemedText>
                    <ThemedText style={styles.userTitle}>
                      {userProfile.avatar?.description || 'Solar Champion'}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
                <TouchableOpacity style={styles.settingsButton} onPress={openSettings}>
                  <Ionicons name="settings-outline" size={20} color="white" />
                </TouchableOpacity>
              </ThemedView>
            </ThemedView>
          </ThemedView>
        </LinearGradient>

        {/* Stats Card */}
        <ThemedView style={[styles.statsCard, { backgroundColor: cardColor }]}>
          <ThemedView style={styles.statsContainer}>
            <ThemedView style={styles.statItem}>
              <Ionicons name="flash" size={24} color={successColor} />
              <ThemedText style={[styles.statNumber, { color: textColor }]}>{userProgress.points}</ThemedText>
              <ThemedText style={[styles.statLabel, { color: textColor }]}>Points</ThemedText>
            </ThemedView>
            <ThemedView style={styles.statItem}>
              <Ionicons name="flame" size={24} color={accentColor} />
              <ThemedText style={[styles.statNumber, { color: textColor }]}>{userProgress.streak}</ThemedText>
              <ThemedText style={[styles.statLabel, { color: textColor }]}>Day Streak</ThemedText>
            </ThemedView>
            <ThemedView style={styles.statItem}>
              <Ionicons name="leaf" size={24} color={successColor} />
              <ThemedText style={[styles.statNumber, { color: textColor }]}>{userProgress.level}</ThemedText>
              <ThemedText style={[styles.statLabel, { color: textColor }]}>Level</ThemedText>
            </ThemedView>
          </ThemedView>

          {/* Level Progress Bar */}
          <ThemedView style={styles.levelProgressContainer}>
            <ThemedView style={styles.levelProgressHeader}>
              <ThemedText style={[styles.levelProgressTitle, { color: textColor }]}>
                Level {userProgress.level} Progress
              </ThemedText>
              <ThemedText style={[styles.levelProgressPoints, { color: textColor }]}>
                {userProgress.points % 500}/{500} points
              </ThemedText>
            </ThemedView>
            <ThemedView style={[styles.levelProgressBar, { backgroundColor: successColor + '30' }]}>
              <ThemedView
                style={[
                  styles.levelProgressFill,
                  {
                    backgroundColor: successColor,
                    width: `${((userProgress.points % 500) / 500) * 100}%`
                  }
                ]}
              />
            </ThemedView>
            <ThemedText style={[styles.levelProgressNextLevel, { color: textColor }]}>
              {500 - (userProgress.points % 500)} points to Level {userProgress.level + 1}
            </ThemedText>
          </ThemedView>
        </ThemedView>

        {/* Today's Challenge */}
        <ThemedView style={[styles.todaysChallengeCard, { backgroundColor: '#2d4a3d' }]}>
          {/* Header */}
          <ThemedView style={styles.todaysChallengeHeader}>
            <ThemedView style={styles.challengeTitleRow}>
              <Ionicons name={todaysChallenge.icon as any} size={24} color="white" />
              <ThemedText style={styles.todaysChallengeTitle}>{"Today's Challenge"}</ThemedText>
            </ThemedView>
            <ThemedView style={[styles.pointsBadgeNew, { backgroundColor: '#ff6b35' }]}>
              <ThemedText style={styles.pointsTextNew}>{todaysChallenge.points}pts</ThemedText>
            </ThemedView>
          </ThemedView>

          {/* Challenge Title */}
          <ThemedText style={styles.challengeMainTitle}>{todaysChallenge.title}</ThemedText>

          {/* Challenge Description */}
          <ThemedText style={styles.challengeDescriptionNew}>
            {todaysChallenge.description}
          </ThemedText>

          {/* Photo Upload Area */}
          <ThemedView style={[styles.photoUploadArea, { backgroundColor: successColor }]}>
            <ThemedView style={styles.photoUploadContent}>
              <ThemedView style={[styles.cameraIconContainer, { backgroundColor: 'rgba(255,255,255,0.3)' }]}>
                <Ionicons name="camera" size={32} color="white" />
              </ThemedView>
              <ThemedText style={styles.photoUploadText}>
                Take or upload a photo to complete this challenge
              </ThemedText>
            </ThemedView>
          </ThemedView>

          {/* Action Buttons */}
          <ThemedView style={styles.challengeActionButtons}>
            <TouchableOpacity
              style={[styles.actionButtonNew, styles.galleryButton]}
              onPress={() => pickImage()}
            >
              <Ionicons name="images" size={20} color="#4CAF50" />
              <ThemedText style={[styles.actionButtonTextNew, { color: '#4CAF50' }]}>Gallery</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButtonNew, styles.cameraButton, { backgroundColor: '#4CAF50' }]}
              onPress={() => takePhoto()}
            >
              <Ionicons name="camera" size={20} color="white" />
              <ThemedText style={[styles.actionButtonTextNew, { color: 'white' }]}>Camera</ThemedText>
            </TouchableOpacity>
          </ThemedView>

          {/* Selected Image Preview */}
          {selectedImage && (
            <ThemedView style={styles.selectedImagePreview}>
              <Image source={{ uri: selectedImage }} style={styles.selectedImageStyle} />
              <TouchableOpacity
                style={[styles.completeButtonNew, { backgroundColor: '#4CAF50' }]}
                onPress={() => completeChallenge()}
              >
                <Ionicons name="checkmark-circle" size={20} color="white" />
                <ThemedText style={styles.completeButtonTextNew}>Complete Challenge</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          )}
        </ThemedView>

        {/* Challenge Categories */}
        <ThemedView style={styles.categoriesSection}>
          <ThemedText type="defaultSemiBold" style={[styles.sectionTitle, { color: textColor }]}>
            Challenge Categories
          </ThemedText>
          <ThemedView style={styles.categoriesContainer}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.slug}
                style={[styles.categoryCardNew, { backgroundColor: cardColor }]}
                onPress={() => navigateToCategory(category.slug)}
              >
                <Image source={{ uri: category.image }} style={styles.categoryImageNew} />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.8)']}
                  style={styles.categoryOverlayNew}
                >
                  <ThemedView style={styles.categoryContentNew}>
                    <ThemedView style={styles.categoryIconContainer}>
                      <Ionicons name={category.icon as any} size={24} color="white" />
                    </ThemedView>
                    <ThemedText style={styles.categoryTitleNew}>{category.title}</ThemedText>
                    <Ionicons name="chevron-forward" size={20} color="white" style={styles.chevronIcon} />
                  </ThemedView>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ThemedView>
        </ThemedView>

        {/* Bottom spacing for tab bar */}
        <ThemedView style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
    flexGrow: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 25,
    paddingHorizontal: 20,
  },
  headerContent: {
    backgroundColor: 'transparent',
    alignItems: 'center',
  },
  brandingSection: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 20,
    paddingHorizontal: 16,
    width: '100%',
  },
  logoContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  appTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 6,
    textAlign: 'center',
    letterSpacing: 0.5,
    maxWidth: '100%',
  },
  appTagline: {
    fontSize: 14,
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
    maxWidth: '100%',
  },
  welcomeCard: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
  },
  welcomeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'transparent',
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  welcomeText: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 2,
  },
  userTitle: {
    fontSize: 12,
    color: 'white',
    opacity: 0.7,
    marginTop: 1,
  },
  avatarEmoji: {
    fontSize: 20,
    textAlign: 'center',
  },
  settingsButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsCard: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'transparent',
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  levelProgressContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'transparent',
  },
  levelProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'transparent',
  },
  levelProgressTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  levelProgressPoints: {
    fontSize: 12,
    opacity: 0.7,
  },
  levelProgressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  levelProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
  levelProgressNextLevel: {
    fontSize: 12,
    textAlign: 'center',
    opacity: 0.6,
  },
  todaysChallengeCard: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  todaysChallengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  challengeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  todaysChallengeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 8,
  },
  pointsBadgeNew: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pointsTextNew: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  challengeMainTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 12,
  },
  challengeDescriptionNew: {
    fontSize: 14,
    color: 'white',
    opacity: 0.9,
    lineHeight: 20,
    marginBottom: 20,
  },
  photoUploadArea: {
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
    minHeight: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoUploadContent: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  cameraIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  photoUploadText: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
  challengeActionButtons: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: 'transparent',
  },
  actionButtonNew: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  galleryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  cameraButton: {
    backgroundColor: '#4CAF50',
  },
  actionButtonTextNew: {
    fontSize: 14,
    fontWeight: '600',
  },
  selectedImagePreview: {
    marginTop: 16,
    backgroundColor: 'transparent',
  },
  selectedImageStyle: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginBottom: 12,
  },
  completeButtonNew: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 8,
    gap: 8,
  },
  completeButtonTextNew: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  categoriesSection: {
    padding: 16,
    backgroundColor: 'transparent',
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 16,
  },
  categoriesContainer: {
    backgroundColor: 'transparent',
    gap: 12,
  },
  categoryCardNew: {
    width: '100%',
    height: 120,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    marginBottom: 4,
  },
  categoryImageNew: {
    width: '100%',
    height: '100%',
  },
  categoryOverlayNew: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },
  categoryContentNew: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'transparent',
  },
  categoryIconContainer: {
    marginRight: 16,
  },
  categoryTitleNew: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  chevronIcon: {
    opacity: 0.8,
  },
  bottomSpacing: {
    height: 100,
    backgroundColor: 'transparent',
  },
});
