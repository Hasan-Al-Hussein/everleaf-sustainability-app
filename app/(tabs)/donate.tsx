import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Linking, Alert } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';

interface DonationOrganization {
  id: string;
  title: string;
  description: string;
  mission: string;
  logo: string;
  heroImage: string;
  donationUrl: string;
  causes: DonationCause[];
  impactStats?: ImpactStat[];
}

interface DonationCause {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

interface ImpactStat {
  title: string;
  value: string;
  icon: string;
}

export default function DonateScreen() {
  const backgroundColor = useThemeColor({}, 'background');
  const cardColor = useThemeColor({}, 'card');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  const organizations: DonationOrganization[] = [
    {
      id: 'un-sdg',
      title: 'UN Sustainable Development Goals Fund',
      description: 'End extreme poverty, fight climate change, and achieve equality by 2030',
      mission: 'The United Nations Joint Sustainable Development Goals (SDG) Fund is a UN flagship global fund that is supercharging the United Nations Development System around the world, catalysing financing that improves the well-being of people and communities, especially vulnerable groups.',
      logo: 'https://donate.jointsdgfund.org/img/donate-logo-black-transparent_en.png',
      heroImage: 'https://donate.jointsdgfund.org/img/48790886827_73d0bac139_k-800x400.jpg',
      donationUrl: 'https://donate.jointsdgfund.org/',
      causes: [
        {
          id: 'sdg-goals',
          title: 'Global Sustainable Development Goals',
          description: 'Support all 17 SDGs to create a better world by 2030 - from ending poverty to climate action',
          icon: 'globe-outline',
          image: 'https://donate.jointsdgfund.org/img/SDG-Wheel_Transparent-600.png'
        }
      ]
    },
    {
      id: 'emirates-wwf',
      title: 'Emirates Nature-WWF',
      description: 'Give for a Cause - Supporting environmental conservation in the UAE',
      mission: 'Emirates Nature-WWF\'s "Give for a Cause" initiative is a collaborative program designed to empower organizations and their consumers in supporting environmental conservation. Together, we can help protect natural habitats, support endangered species, and promote sustainable practices.',
      logo: 'https://i.ibb.co/3QSCzYT/EN-WWF-Black.webp',
      heroImage: 'https://data.emiratesnaturewwf.ae/media/files/2025-03/ocean_0.jpg',
      donationUrl: 'https://www.emiratesnaturewwf.ae/en/page/give-for-a-cause',
      impactStats: [
        {
          title: 'Certificates Issued',
          value: '677',
          icon: 'medal-outline'
        },
        {
          title: 'Financial Milestones',
          value: 'AED 52,000',
          icon: 'trending-up-outline'
        },
        {
          title: 'Events Hosted',
          value: '3',
          icon: 'calendar-outline'
        },
        {
          title: 'Partners Onboarded',
          value: '4',
          icon: 'people-outline'
        }
      ],
      causes: [
        {
          id: 'protect-oceans',
          title: 'Protect Our Oceans',
          description: 'Support conservation of important habitats in UAE & Abu Dhabi, benefiting marine life and the coastal environment. Aid carbon sequestration, fishing and ecotourism.',
          icon: 'water-outline',
          image: 'https://data.emiratesnaturewwf.ae/media/files/2025-03/ocean_0.jpg'
        },
        {
          id: 'disaster-recovery',
          title: 'Disaster Recovery & Building Resilient Communities',
          description: 'Support community volunteering efforts to aid natural disaster recovery at conservation sites & build resilience of local rural communities across the UAE.',
          icon: 'shield-outline',
          image: 'https://data.emiratesnaturewwf.ae/media/files/2025-03/DSC05851_1.jpg'
        },
        {
          id: 'reforestation',
          title: 'Reforestation of Shua\'a Trees',
          description: 'Reforesting native Shua\'a trees in rural communities across Fujairah & the Northern Emirates for livelihood opportunities, product commercialization, market access, and biodiversity enhancement.',
          icon: 'leaf-outline',
          image: 'https://data.emiratesnaturewwf.ae/media/files/2025-03/DSC01304_1.jpg'
        },
        {
          id: 'turtles',
          title: 'Together for Turtles',
          description: 'Nature-based solutions in Abu Dhabi & UAQ Emirates protecting two critical marine habitats that are home to endangered marine species, including turtles.',
          icon: 'fish-outline',
          image: 'https://data.emiratesnaturewwf.ae/media/files/2025-03/c_Emirates_Nature-WWF_2_0.jpg'
        }
      ]
    }
  ];

  const openDonationLink = async (url: string, title: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'Cannot open donation link');
      }
    } catch {
      Alert.alert('Error', `Failed to open ${title} donation page`);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <ThemedView style={styles.header}>
          <Image
            source={{ uri: 'https://donate.jointsdgfund.org/img/poster-hero-vid.jpg' }}
            style={styles.headerImage}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']}
            style={styles.headerOverlay}
          >
            <ThemedView style={styles.headerContent}>
              <Ionicons name="heart" size={48} color="white" />
              <ThemedText style={styles.headerTitle}>
                Support Global Causes
              </ThemedText>
              <ThemedText style={styles.headerSubtitle}>
                Choose an organization that aligns with your values
              </ThemedText>
            </ThemedView>
          </LinearGradient>
        </ThemedView>

        {/* Organizations */}
        {organizations.map((org) => (
          <ThemedView key={org.id} style={[styles.organizationCard, { backgroundColor: cardColor }]}>
            {/* Organization Header */}
            <ThemedView style={styles.orgHeader}>
              <Image
                source={typeof org.logo === 'string' ? { uri: org.logo } : org.logo}
                style={org.id === 'un-sdg' ? styles.unSdgLogo : styles.orgLogo}
                contentFit="contain"
              />
              <ThemedView style={styles.orgTitleContainer}>
                <ThemedText type="subtitle" style={styles.orgTitle}>
                  {org.title}
                </ThemedText>
                <ThemedText style={styles.orgDescription}>
                  {org.description}
                </ThemedText>
              </ThemedView>
            </ThemedView>

            {/* Organization Hero Image */}
            <Image source={{ uri: org.heroImage }} style={styles.orgHeroImage} />

            {/* Mission Statement */}
            <ThemedView style={styles.missionContainer}>
              <ThemedText style={styles.missionText}>
                {org.mission}
              </ThemedText>
            </ThemedView>

            {/* Impact Stats (only for Emirates Nature-WWF) */}
            {org.impactStats && (
              <ThemedView style={styles.impactSection}>
                <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                  Our Impact
                </ThemedText>
                <ThemedView style={styles.statsGrid}>
                  {org.impactStats.map((stat, index) => (
                    <ThemedView key={index} style={[styles.statItem, { backgroundColor: backgroundColor }]}>
                      <Ionicons name={stat.icon as any} size={28} color={successColor} />
                      <ThemedText style={[styles.statValue, { color: successColor }]}>{stat.value}</ThemedText>
                      <ThemedText style={styles.statTitle}>{stat.title}</ThemedText>
                    </ThemedView>
                  ))}
                </ThemedView>
              </ThemedView>
            )}

            {/* Main Donation Button */}
            <TouchableOpacity
              style={[styles.mainDonateButton, { backgroundColor: accentColor }]}
              onPress={() => openDonationLink(org.donationUrl, org.title)}
            >
              <Ionicons name="heart" size={24} color="white" />
              <ThemedText style={styles.mainDonateText}>
                Visit {org.title}
              </ThemedText>
              <Ionicons name="open-outline" size={20} color="white" />
            </TouchableOpacity>

            {/* Causes */}
            <ThemedView style={styles.causesSection}>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                {org.id === 'un-sdg' ? 'Global Goals' : 'Conservation Projects'}
              </ThemedText>

              {org.causes.map((cause) => (
                <TouchableOpacity
                  key={cause.id}
                  style={[styles.causeCard, { backgroundColor: cardColor }]}
                  onPress={() => openDonationLink(org.donationUrl, cause.title)}
                >
                  <Image source={{ uri: cause.image }} style={styles.causeImage} />
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    style={styles.causeOverlay}
                  >
                    <ThemedView style={styles.causeContent}>
                      <ThemedView style={styles.causeHeader}>
                        <ThemedView style={[styles.causeIconContainer, { backgroundColor: successColor }]}>
                          <Ionicons name={cause.icon as any} size={20} color="white" />
                        </ThemedView>
                        <ThemedText style={styles.causeTitle}>{cause.title}</ThemedText>
                      </ThemedView>
                      <ThemedText style={styles.causeDescription}>{cause.description}</ThemedText>
                    </ThemedView>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </ThemedView>
          </ThemedView>
        ))}

        {/* Call to Action */}
        <ThemedView style={[styles.ctaCard, { backgroundColor: cardColor }]}>
          <LinearGradient
            colors={[successColor, accentColor]}
            style={styles.ctaGradient}
          >
            <ThemedView style={styles.ctaContent}>
              <Ionicons name="earth" size={48} color="white" />
              <ThemedText style={styles.ctaTitle}>Your Impact Matters</ThemedText>
              <ThemedText style={styles.ctaText}>
                Every donation, no matter the size, contributes to creating a sustainable future.
                Choose the cause that resonates with your values and make a difference today.
              </ThemedText>
            </ThemedView>
          </LinearGradient>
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
    height: 200,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 16,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'white',
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.9,
  },
  organizationCard: {
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  orgHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  orgLogo: {
    width: 80,
    height: 40,
    marginRight: 16,
    resizeMode: 'contain',
  },
  unSdgLogo: {
    width: 120,
    height: 60,
    marginRight: 16,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: 'transparent',
    gap: 12,
  },
  uaeFlag: {
    width: 80,
    height: 60,
    borderRadius: 8,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  orgTitleContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  orgTitle: {
    fontSize: 18,
    marginBottom: 4,
  },
  orgDescription: {
    fontSize: 14,
    opacity: 0.7,
  },
  orgHeroImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginBottom: 16,
  },
  missionContainer: {
    backgroundColor: 'transparent',
    marginBottom: 20,
  },
  missionText: {
    lineHeight: 22,
    opacity: 0.8,
    textAlign: 'center',
  },
  impactSection: {
    backgroundColor: 'transparent',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    backgroundColor: 'transparent',
  },
  statItem: {
    flex: 1,
    minWidth: '45%',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 6,
  },
  statTitle: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
    opacity: 0.7,
  },
  mainDonateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginBottom: 20,
  },
  mainDonateText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  causesSection: {
    backgroundColor: 'transparent',
  },
  causeCard: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    height: 140,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  causeImage: {
    width: '100%',
    height: '100%',
  },
  causeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  causeContent: {
    flex: 1,
    padding: 14,
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
  },
  causeHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'transparent',
    marginBottom: 6,
  },
  causeIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  causeTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
  causeDescription: {
    color: 'white',
    opacity: 0.9,
    lineHeight: 18,
    fontSize: 12,
  },
  ctaCard: {
    margin: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  ctaGradient: {
    padding: 24,
  },
  ctaContent: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  ctaTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  ctaText: {
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomSpacing: {
    height: 100,
    backgroundColor: 'transparent',
  },
});
