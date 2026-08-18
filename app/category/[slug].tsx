import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

// Category data with challenge examples
const categoryData: { [key: string]: any } = {
  'green-transportation': {
    title: 'Green Transportation',
    description: 'Reduce your carbon footprint with eco-friendly transportation choices',
    icon: 'bicycle',
    heroImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&h=600&fit=crop',
    tips: [
      'Plan your route in advance to find the most efficient path',
      'Combine multiple errands into one trip to reduce overall travel',
      'Consider electric vehicles or hybrids for longer distances',
      'Use bike-sharing programs when available in your city'
    ],
    funFacts: [
      'A single bus can take up to 40 cars off the road',
      'Cycling 10km daily can save 1,500kg of CO2 per year',
      'Electric bikes use 50 times less energy than electric cars',
      'Walking burns calories and produces zero emissions'
    ],
    challengeExamples: [
      {
        title: 'Bike to Work',
        description: 'Use your bicycle for your commute today',
        points: 60,
        icon: 'bicycle',
      },
      {
        title: 'Public Transit',
        description: 'Take the bus, train, or metro instead of driving',
        points: 50,
        icon: 'bus',
      },
      {
        title: 'Walking Journey',
        description: 'Choose to walk for short trips instead of driving',
        points: 40,
        icon: 'walk',
      },
      {
        title: 'Carpooling',
        description: 'Share a ride with others to reduce emissions',
        points: 45,
        icon: 'people',
      },
    ]
  },
  'waste-reduction': {
    title: 'Waste Reduction',
    description: 'Minimize waste and embrace sustainable practices',
    icon: 'leaf',
    heroImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop',
    tips: [
      'Carry reusable bags, bottles, and containers everywhere',
      'Buy in bulk to reduce packaging waste',
      'Repair items instead of replacing them when possible',
      'Choose products with minimal or recyclable packaging'
    ],
    funFacts: [
      'The average person generates 4.5 pounds of waste daily',
      'Recycling one aluminum can saves enough energy to power a TV for 3 hours',
      'Composting can reduce household waste by up to 30%',
      'It takes 1,000 years for a plastic bag to decompose'
    ],
    challengeExamples: [
      {
        title: 'Zero Waste Day',
        description: 'Avoid creating any unnecessary waste today',
        points: 70,
        icon: 'trash',
      },
      {
        title: 'Reusable Bags',
        description: 'Use reusable bags for all your shopping',
        points: 30,
        icon: 'bag',
      },
      {
        title: 'Composting',
        description: 'Start or maintain a compost system',
        points: 50,
        icon: 'leaf',
      },
      {
        title: 'Plastic-Free',
        description: 'Avoid single-use plastics for the entire day',
        points: 60,
        icon: 'water',
      },
    ]
  },
  'energy-conservation': {
    title: 'Energy Saving',
    description: 'Save energy and reduce your environmental impact',
    icon: 'flash',
    heroImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
    tips: [
      'Use programmable thermostats to optimize heating and cooling',
      'Replace old appliances with energy-efficient models',
      'Seal air leaks around windows and doors',
      'Use power strips to eliminate phantom energy drain'
    ],
    funFacts: [
      'LED bulbs use 75% less energy than incandescent bulbs',
      'Heating and cooling account for 48% of home energy use',
      'Unplugging devices can save up to 10% on electricity bills',
      'Energy-efficient appliances can reduce energy use by 50%'
    ],
    challengeExamples: [
      {
        title: 'LED Upgrade',
        description: 'Replace incandescent bulbs with LED lights',
        points: 40,
        icon: 'bulb',
      },
      {
        title: 'Unplug Devices',
        description: 'Unplug electronics when not in use',
        points: 25,
        icon: 'power',
      },
      {
        title: 'Natural Light',
        description: 'Use natural light instead of artificial lighting',
        points: 30,
        icon: 'sunny',
      },
      {
        title: 'Energy Audit',
        description: 'Conduct an energy audit of your home',
        points: 55,
        icon: 'analytics',
      },
    ]
  },
  'plant-life': {
    title: 'Plant Life',
    description: 'Connect with nature and support plant biodiversity',
    icon: 'leaf',
    heroImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop',
    tips: [
      'Choose native plants that require less water and care',
      'Group plants with similar water needs together',
      'Use organic fertilizers and pest control methods',
      'Collect rainwater for watering your plants'
    ],
    funFacts: [
      'A single tree can absorb 48 pounds of CO2 per year',
      'Indoor plants can improve air quality by 15%',
      'One tree produces enough oxygen for two people daily',
      'Gardens can reduce home energy costs by up to 30%'
    ],
    challengeExamples: [
      {
        title: 'Plant a Seed',
        description: 'Plant a new seed or seedling today',
        points: 50,
        icon: 'flower',
      },
      {
        title: 'Herb Garden',
        description: 'Start or tend to an herb garden',
        points: 45,
        icon: 'leaf',
      },
      {
        title: 'Tree Care',
        description: 'Water, prune, or care for a tree',
        points: 40,
        icon: 'tree',
      },
      {
        title: 'Indoor Plants',
        description: 'Care for your indoor plants',
        points: 35,
        icon: 'home',
      },
    ]
  },
  'water-conservation': {
    title: 'Water Conservation',
    description: 'Conserve water and protect this precious resource',
    icon: 'water',
    heroImage: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&h=600&fit=crop',
    tips: [
      'Install low-flow showerheads and faucet aerators',
      'Fix leaks immediately - even small drips waste gallons',
      'Use drought-resistant plants in your garden',
      'Collect cold water while waiting for hot water to warm up'
    ],
    funFacts: [
      'A leaky toilet can waste 200 gallons of water per day',
      'A 5-minute shower uses 25 gallons of water',
      'Turning off the tap while brushing teeth saves 8 gallons daily',
      'Rainwater harvesting can reduce water bills by 40%'
    ],
    challengeExamples: [
      {
        title: 'Shorter Showers',
        description: 'Take a 5-minute shower instead of your usual time',
        points: 40,
        icon: 'water',
      },
      {
        title: 'Fix Water Leaks',
        description: 'Check and fix any dripping faucets or leaks',
        points: 50,
        icon: 'build',
      },
      {
        title: 'Rainwater Collection',
        description: 'Set up a system to collect rainwater for plants',
        points: 60,
        icon: 'rainy',
      },
      {
        title: 'Water-Efficient Appliances',
        description: 'Use water-efficient settings on appliances',
        points: 35,
        icon: 'settings',
      },
    ]
  },
  'sustainable-food': {
    title: 'Sustainable Food',
    description: 'Make eco-friendly food choices for a healthier planet',
    icon: 'nutrition',
    heroImage: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&h=600&fit=crop',
    tips: [
      'Shop at local farmers markets for fresh, seasonal produce',
      'Reduce meat consumption and try plant-based alternatives',
      'Grow your own herbs and vegetables at home',
      'Plan meals to reduce food waste and save money'
    ],
    funFacts: [
      'Livestock farming produces 14.5% of global greenhouse gas emissions',
      'Local food travels 27 times less distance than imported food',
      'Food waste accounts for 8% of global greenhouse gas emissions',
      'Organic farming uses 45% less energy than conventional farming'
    ],
    challengeExamples: [
      {
        title: 'Local Produce',
        description: 'Buy locally grown fruits and vegetables',
        points: 45,
        icon: 'location',
      },
      {
        title: 'Plant-Based Meal',
        description: 'Prepare a completely plant-based meal',
        points: 50,
        icon: 'leaf',
      },
      {
        title: 'Grow Your Own Herbs',
        description: 'Start an herb garden or tend to existing herbs',
        points: 55,
        icon: 'flower',
      },
      {
        title: 'Reduce Food Waste',
        description: 'Use up leftovers or creatively repurpose ingredients',
        points: 40,
        icon: 'trash',
      },
    ]
  },
  'energy-efficiency': {
    title: 'Energy Efficiency',
    description: 'Optimize energy use and reduce waste for a greener future',
    icon: 'flash',
    heroImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=600&fit=crop',
    tips: [
      'Use smart thermostats to optimize heating and cooling automatically',
      'Switch to LED bulbs which last 25 times longer than incandescent',
      'Insulate your home properly to reduce energy loss',
      'Use energy-efficient appliances with ENERGY STAR ratings'
    ],
    funFacts: [
      'Smart thermostats can save up to 23% on heating and cooling costs',
      'LED bulbs use 75% less energy than traditional incandescent bulbs',
      'Proper insulation can reduce energy costs by up to 40%',
      'Energy-efficient appliances can cut electricity use by 10-50%'
    ],
    challengeExamples: [
      {
        title: 'Smart Thermostat Setup',
        description: 'Install or optimize your smart thermostat settings',
        points: 55,
        icon: 'thermometer',
      },
      {
        title: 'LED Upgrade',
        description: 'Replace old bulbs with energy-efficient LED lights',
        points: 40,
        icon: 'bulb',
      },
      {
        title: 'Energy Audit',
        description: 'Conduct a home energy audit to identify inefficiencies',
        points: 65,
        icon: 'analytics',
      },
      {
        title: 'Appliance Efficiency',
        description: 'Use energy-efficient settings on your appliances',
        points: 35,
        icon: 'settings',
      },
    ]
  },
};

// All categories for the explore view
const allCategories = [
  {
    title: 'Green Transportation',
    icon: 'bicycle',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop',
    slug: 'green-transportation',
  },
  {
    title: 'Waste Reduction',
    icon: 'trash',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop',
    slug: 'waste-reduction',
  },
  {
    title: 'Energy Saving',
    icon: 'flash',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=300&fit=crop',
    slug: 'energy-conservation',
  },
  {
    title: 'Plant Life',
    icon: 'leaf',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    slug: 'plant-life',
  },
];

export default function CategoryScreen() {
  const { slug: slugParam } = useLocalSearchParams<{ slug?: string | string[] }>();
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;

  // If no specific category is selected, show all categories
  if (!slug || slug === 'all') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: '#1a1a1a' }]}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <ThemedView style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="#4CAF50" />
            </TouchableOpacity>
            <ThemedText style={styles.headerTitle}>Challenge Categories</ThemedText>
          </ThemedView>

          {/* Categories List */}
          {allCategories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.fullWidthCategoryCard, { backgroundColor: '#2d4a3d' }]}
              onPress={() => router.push(`/category/${category.slug}`)}
            >
              <Image source={{ uri: category.image }} style={styles.fullWidthCategoryImage} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.fullWidthCategoryOverlay}
              >
                <ThemedView style={styles.fullWidthCategoryContent}>
                  <Ionicons name={category.icon as any} size={28} color="white" />
                  <ThemedText style={styles.fullWidthCategoryTitle}>{category.title}</ThemedText>
                  <Ionicons name="chevron-forward" size={24} color="white" />
                </ThemedView>
              </LinearGradient>
            </TouchableOpacity>
          ))}

          <ThemedView style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  const category = categoryData[slug || ''] || categoryData['green-transportation'];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: '#1a1a1a' }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <ThemedView style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#4CAF50" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>
            {category.title}
          </ThemedText>
        </ThemedView>

        {/* Category Hero */}
        <ThemedView style={styles.heroSection}>
          <Image source={{ uri: category.heroImage }} style={styles.heroImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.heroOverlay}
          >
            <ThemedView style={styles.heroContent}>
              <Ionicons name={category.icon as any} size={48} color="white" />
              <ThemedText style={styles.heroDescription}>{category.description}</ThemedText>
            </ThemedView>
          </LinearGradient>
        </ThemedView>

        {/* Tips Section */}
        {category.tips && (
          <ThemedView style={[styles.infoCard, { backgroundColor: '#2d4a3d' }]}>
            <ThemedView style={styles.infoHeader}>
              <Ionicons name="bulb" size={24} color="#FFD700" />
              <ThemedText style={styles.infoTitle}>Helpful Tips</ThemedText>
            </ThemedView>
            <ThemedView style={styles.infoContent}>
              {category.tips.map((tip: string, index: number) => (
                <ThemedView key={index} style={styles.tipItem}>
                  <ThemedView style={[styles.tipBullet, { backgroundColor: '#4CAF50' }]} />
                  <ThemedText style={styles.tipText}>{tip}</ThemedText>
                </ThemedView>
              ))}
            </ThemedView>
          </ThemedView>
        )}

        {/* Fun Facts Section */}
        {category.funFacts && (
          <ThemedView style={[styles.infoCard, { backgroundColor: '#2d4a3d' }]}>
            <ThemedView style={styles.infoHeader}>
              <Ionicons name="star" size={24} color="#FF6B35" />
              <ThemedText style={styles.infoTitle}>Fun Facts</ThemedText>
            </ThemedView>
            <ThemedView style={styles.infoContent}>
              {category.funFacts.map((fact: string, index: number) => (
                <ThemedView key={index} style={styles.factItem}>
                  <ThemedView style={[styles.factIcon, { backgroundColor: '#FF6B35' }]}>
                    <ThemedText style={styles.factNumber}>{index + 1}</ThemedText>
                  </ThemedView>
                  <ThemedText style={styles.factText}>{fact}</ThemedText>
                </ThemedView>
              ))}
            </ThemedView>
          </ThemedView>
        )}

        {/* Challenge Examples Section */}
        <ThemedView style={[styles.challengesCard, { backgroundColor: '#2d4a3d' }]}>
          <ThemedView style={styles.challengesHeader}>
            <Ionicons name="trophy" size={24} color="#4CAF50" />
            <ThemedText style={styles.sectionTitle}>
              Challenge Examples
            </ThemedText>
          </ThemedView>
          <ThemedText style={styles.challengesSubtitle}>
            These types of challenges may appear in your daily challenges
          </ThemedText>

          {category.challengeExamples?.map((challenge: any, index: number) => (
            <ThemedView key={index} style={styles.challengeExampleItem}>
              <ThemedView style={[styles.challengeExampleIcon, { backgroundColor: '#4CAF50' }]}>
                <Ionicons name={challenge.icon as any} size={20} color="white" />
              </ThemedView>
              <ThemedView style={styles.challengeExampleContent}>
                <ThemedText style={styles.challengeExampleTitle}>{challenge.title}</ThemedText>
                <ThemedText style={styles.challengeExampleDescription}>{challenge.description}</ThemedText>
              </ThemedView>
              <ThemedView style={[styles.challengeExamplePoints, { backgroundColor: '#FF8A65' }]}>
                <ThemedText style={styles.challengeExamplePointsText}>{challenge.points}pts</ThemedText>
              </ThemedView>
            </ThemedView>
          ))}

          <ThemedView style={styles.dailyChallengeNote}>
            <Ionicons name="information-circle" size={20} color="#4CAF50" />
            <ThemedText style={styles.dailyChallengeNoteText}>
              Complete these challenges when they appear in your daily rotation on the home screen!
            </ThemedText>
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
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 24,
    backgroundColor: 'transparent',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  heroSection: {
    height: 200,
    position: 'relative',
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
  },
  heroContent: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  heroDescription: {
    color: 'white',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 16,
    lineHeight: 22,
  },
  challengesCard: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  challengesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'transparent',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 8,
  },
  challengesSubtitle: {
    fontSize: 14,
    color: 'white',
    opacity: 0.7,
    marginBottom: 20,
    fontStyle: 'italic',
  },
  infoCard: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginLeft: 12,
  },
  infoContent: {
    backgroundColor: 'transparent',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  tipBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    color: 'white',
    lineHeight: 20,
    opacity: 0.9,
  },
  factItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    backgroundColor: 'transparent',
  },
  factIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  factNumber: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  factText: {
    flex: 1,
    color: 'white',
    lineHeight: 20,
    opacity: 0.9,
  },
  challengeExampleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  challengeExampleIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  challengeExampleContent: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  challengeExampleTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  challengeExampleDescription: {
    color: 'white',
    opacity: 0.8,
    fontSize: 14,
    lineHeight: 20,
  },
  challengeExamplePoints: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginLeft: 8,
  },
  challengeExamplePointsText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  dailyChallengeNote: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.3)',
    marginTop: 8,
  },
  dailyChallengeNoteText: {
    color: 'white',
    marginLeft: 8,
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.9,
    flex: 1,
  },
  // Full-width category styles for explore view
  fullWidthCategoryCard: {
    height: 120,
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  fullWidthCategoryImage: {
    width: '100%',
    height: '100%',
  },
  fullWidthCategoryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100%',
    justifyContent: 'flex-end',
  },
  fullWidthCategoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'transparent',
  },
  fullWidthCategoryTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
    flex: 1,
    marginLeft: 12,
  },
  bottomSpacing: {
    height: 100,
    backgroundColor: 'transparent',
  },
});
