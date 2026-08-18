import React, { useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { useGame } from '@/contexts/GameContext';

export default function ExploreScreen() {
  const [activeTab, setActiveTab] = useState<'badges' | 'leaderboard'>('badges');
  const { badges, leaderboard, userProfile } = useGame();

  const backgroundColor = useThemeColor({}, 'background');
  const cardColor = useThemeColor({}, 'card');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <LinearGradient
        colors={[successColor, accentColor]}
        style={styles.header}
      >
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=200&fit=crop&crop=center' }}
          style={styles.headerImage}
          onError={() => console.log('Image failed to load')}
        />
        <ThemedView style={styles.headerOverlay}>
          <ThemedText type="title" style={styles.headerTitle}>Explore Everleaf</ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            Discover challenges, track progress, and make a difference
          </ThemedText>
        </ThemedView>
      </LinearGradient>

      {/* Tab Selector */}
      <ThemedView style={[styles.tabContainer, { backgroundColor: cardColor }]}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'badges' && { backgroundColor: successColor }
          ]}
          onPress={() => setActiveTab('badges')}
        >
          <Ionicons
            name="medal"
            size={20}
            color={activeTab === 'badges' ? 'white' : successColor}
          />
          <ThemedText
            style={[
              styles.tabText,
              { color: activeTab === 'badges' ? 'white' : successColor }
            ]}
          >
            Badges
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'leaderboard' && { backgroundColor: successColor }
          ]}
          onPress={() => setActiveTab('leaderboard')}
        >
          <Ionicons
            name="trophy"
            size={20}
            color={activeTab === 'leaderboard' ? 'white' : successColor}
          />
          <ThemedText
            style={[
              styles.tabText,
              { color: activeTab === 'leaderboard' ? 'white' : successColor }
            ]}
          >
            Leaderboard
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'badges' ? (
          <ThemedView style={styles.badgesContainer}>
            {badges.map((badge) => (
              <ThemedView
                key={badge.id}
                style={[
                  styles.badgeCard,
                  {
                    backgroundColor: cardColor,
                    opacity: badge.earned ? 1 : 0.7
                  }
                ]}
              >
                <ThemedView style={styles.badgeHeader}>
                  <ThemedView
                    style={[
                      styles.badgeIcon,
                      {
                        backgroundColor: badge.earned ? successColor : successColor + '30'
                      }
                    ]}
                  >
                    <Ionicons
                      name={badge.icon as any}
                      size={24}
                      color={badge.earned ? 'white' : successColor}
                    />
                  </ThemedView>

                  <ThemedView style={styles.badgeInfo}>
                    <ThemedText type="defaultSemiBold">{badge.name}</ThemedText>
                    <ThemedText style={styles.badgeDescription}>{badge.description}</ThemedText>

                    {!badge.earned && badge.progress !== undefined && badge.total !== undefined && (
                      <ThemedView style={styles.badgeProgressContainer}>
                        <ThemedView style={[styles.badgeProgressBar, { backgroundColor: successColor + '30' }]}>
                          <ThemedView
                            style={[
                              styles.badgeProgressFill,
                              {
                                backgroundColor: successColor,
                                width: `${(badge.progress / badge.total) * 100}%`
                              }
                            ]}
                          />
                        </ThemedView>
                        <ThemedText style={styles.badgeProgressText}>
                          {badge.progress}/{badge.total}
                        </ThemedText>
                      </ThemedView>
                    )}
                  </ThemedView>

                  {badge.earned && (
                    <Ionicons name="checkmark-circle" size={24} color={successColor} />
                  )}
                </ThemedView>
              </ThemedView>
            ))}
          </ThemedView>
        ) : (
          <ThemedView style={styles.leaderboardContainer}>
            {leaderboard.map((user) => (
              <ThemedView
                key={user.rank}
                style={[
                  styles.leaderboardItem,
                  { backgroundColor: cardColor },
                  user.username === 'You' && { backgroundColor: successColor + '15' }
                ]}
              >
                <ThemedView style={styles.leaderboardRank}>
                  {user.rank <= 3 ? (
                    <ThemedText style={styles.medalText}>
                      {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : '🥉'}
                    </ThemedText>
                  ) : (
                    <ThemedText style={styles.rankNumber}>{user.rank}</ThemedText>
                  )}
                </ThemedView>

                <ThemedText style={styles.avatar}>
                  {user.username === 'You' ? userProfile.avatar.name : user.avatar}
                </ThemedText>

                <ThemedView style={styles.userInfo}>
                  <ThemedText type="defaultSemiBold" style={styles.username}>
                    {user.username}
                  </ThemedText>
                  <ThemedText style={styles.userStats}>
                    {user.points} pts • {user.streak} day streak
                  </ThemedText>
                </ThemedView>

                {user.username === 'You' && (
                  <ThemedView style={[styles.youBadge, { backgroundColor: accentColor }]}>
                    <ThemedText style={styles.youText}>YOU</ThemedText>
                  </ThemedView>
                )}
              </ThemedView>
            ))}

            {/* Coming Soon Reward System */}
            <ThemedView style={[styles.comingSoonCard, { backgroundColor: cardColor }]}>
              <ThemedView style={styles.comingSoonContent}>
                <Ionicons name="gift-outline" size={32} color={accentColor} />
                <ThemedText type="defaultSemiBold" style={styles.comingSoonTitle}>
                  Reward System Coming Soon! 🎁
                </ThemedText>
                <ThemedText style={styles.comingSoonDescription}>
                  Get ready for exciting rewards based on your leaderboard position and achievements.
                  Stay tuned for exclusive prizes and surprises!
                </ThemedText>
              </ThemedView>
            </ThemedView>
          </ThemedView>
        )}

        {/* Bottom spacing for tab bar */}
        <ThemedView style={styles.bottomSpacing} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    position: 'relative',
    overflow: 'hidden',
  },
  headerImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  headerTitle: {
    marginBottom: 8,
    color: 'white',
  },
  headerSubtitle: {
    color: 'white',
    opacity: 0.9,
  },
  tabContainer: {
    flexDirection: 'row',
    margin: 16,
    padding: 4,
    borderRadius: 12,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  tabText: {
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  badgesContainer: {
    padding: 16,
    backgroundColor: 'transparent',
  },
  badgeCard: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  badgeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  badgeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeInfo: {
    flex: 1,
    marginLeft: 16,
    backgroundColor: 'transparent',
  },
  badgeDescription: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 2,
  },
  badgeProgressContainer: {
    marginTop: 8,
    backgroundColor: 'transparent',
  },
  badgeProgressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  badgeProgressFill: {
    height: '100%',
    borderRadius: 2,
  },
  badgeProgressText: {
    fontSize: 12,
    marginTop: 4,
    opacity: 0.6,
  },
  leaderboardContainer: {
    padding: 16,
    backgroundColor: 'transparent',
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  leaderboardRank: {
    width: 40,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  medalText: {
    fontSize: 24,
  },
  rankNumber: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  avatar: {
    fontSize: 40,
    marginLeft: 12,
    lineHeight: 44,
  },
  userInfo: {
    flex: 1,
    marginLeft: 16,
    backgroundColor: 'transparent',
  },
  username: {
    fontSize: 16,
  },
  userStats: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 2,
  },
  youBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  youText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  comingSoonCard: {
    padding: 20,
    marginTop: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  comingSoonContent: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  comingSoonTitle: {
    fontSize: 18,
    marginTop: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  comingSoonDescription: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 100,
    backgroundColor: 'transparent',
  },
});
