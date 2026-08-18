import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface UserProgress {
  points: number;
  streak: number;
  level: number;
  completedToday: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  progress?: number;
  total?: number;
}

export interface LeaderboardUser {
  rank: number;
  username: string;
  avatar: string;
  points: number;
  streak: number;
  level: number;
}

// Define UserProfile interface
export interface UserProfile {
  username: string;
  avatar: {
    name: string;
    description: string;
    id: string;
  };
  hasSetupProfile: boolean;
}

interface GameContextType {
  userProgress: UserProgress;
  completedChallenges: Set<string>;
  badges: Badge[];
  leaderboard: LeaderboardUser[];
  currentChallengeIndex: number;
  userProfile: UserProfile; // Add userProfile to context
  updateProgress: (points: number, challengeId: string) => void;
  markChallengeComplete: (challengeId: string) => void;
  resetDailyProgress: () => void;
  getNextChallenge: (challengeCount: number) => void;
  setUserProfile: (profile: UserProfile) => void; // Function to set user profile
  createProfile: (username: string, avatar: any) => void; // Add createProfile function
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [userProgress, setUserProgress] = useState<UserProgress>({
    points: 1250,
    streak: 7,
    level: 3,
    completedToday: false
  });

  const [completedChallenges, setCompletedChallenges] = useState<Set<string>>(new Set());
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState<number>(0);
  const [userProfile, setUserProfileState] = useState<UserProfile>({
    username: '',
    avatar: { name: '🌱', description: 'Plant Lover', id: 'plant' },
    hasSetupProfile: false
  }); // Initialize userProfile

  const setUserProfile = (profile: UserProfile) => {
    setUserProfileState(profile);
  };

  // Placeholder for createProfile function, assuming it will be implemented elsewhere or needs definition.
  // For now, let's define a basic version if it's expected in the context.
  const createProfile = (username: string, avatar: any) => {
    setUserProfileState({
      username,
      avatar: avatar,
      hasSetupProfile: true
    });
  };

  const [badges, setBadges] = useState<Badge[]>([
    {
      id: '1',
      name: 'First Steps',
      description: 'Complete your first challenge',
      icon: 'footsteps',
      earned: true,
    },
    {
      id: '2',
      name: 'Week Warrior',
      description: 'Maintain a 7-day streak',
      icon: 'calendar',
      earned: true,
    },
    {
      id: '3',
      name: 'Green Commuter',
      description: 'Complete 10 transportation challenges',
      icon: 'bicycle',
      earned: false,
      progress: 6,
      total: 10,
    },
    {
      id: '4',
      name: 'Waste Warrior',
      description: 'Complete 15 waste reduction challenges',
      icon: 'trash',
      earned: false,
      progress: 3,
      total: 15,
    },
    {
      id: '5',
      name: 'Energy Saver',
      description: 'Complete 20 energy saving challenges',
      icon: 'bulb',
      earned: false,
      progress: 1,
      total: 20,
    },
    {
      id: '6',
      name: 'Plant Parent',
      description: 'Complete 12 plant-related challenges',
      icon: 'leaf',
      earned: false,
      progress: 8,
      total: 12,
    },
  ]);

  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([
    {
      rank: 1,
      username: 'EcoMaster',
      avatar: '🌱',
      points: 2350,
      streak: 15,
      level: 5,
    },
    {
      rank: 2,
      username: 'GreenGuru',
      avatar: '♻️',
      points: 1890,
      streak: 12,
      level: 4,
    },
    {
      rank: 3,
      username: 'You',
      avatar: '🌟',
      points: 1250,
      streak: 7,
      level: 3,
    },
    {
      rank: 4,
      username: 'NatureLover',
      avatar: '🦋',
      points: 1100,
      streak: 5,
      level: 3,
    },
    {
      rank: 5,
      username: 'ClimateHero',
      avatar: '🌍',
      points: 980,
      streak: 3,
      level: 2,
    },
  ]);

  const updateProgress = (points: number, challengeId: string) => {
    console.log(`Challenge completed: "${challengeId}" for ${points} points`);

    setUserProgress(prev => {
      const newPoints = prev.points + points;
      const newLevel = Math.floor(newPoints / 500) + 1; // More reasonable level progression

      return {
        ...prev,
        points: newPoints,
        level: newLevel,
        streak: prev.completedToday ? prev.streak : prev.streak + 1,
        completedToday: true
      };
    });

    // Update First Steps badge on any challenge completion
    setBadges(prev => prev.map(badge => {
      if (badge.id === '1' && !badge.earned) {
        return { ...badge, earned: true };
      }
      return badge;
    }));

    // Update badges based on challenge type
    setBadges(prev => prev.map(badge => {
      if (badge.earned || !badge.progress || !badge.total) return badge;

      let shouldUpdate = false;
      const challengeLower = challengeId.toLowerCase();

      // Green Commuter badge - transportation challenges
      if (badge.id === '3') {
        shouldUpdate = challengeLower === 'green transportation' ||
                      challengeLower.includes('transport') ||
                      challengeLower.includes('bike') ||
                      challengeLower.includes('bicycle') ||
                      challengeLower.includes('walk') ||
                      challengeLower.includes('commute') ||
                      challengeLower.includes('metro') ||
                      challengeLower.includes('bus') ||
                      challengeLower.includes('train') ||
                      challengeLower.includes('public transit') ||
                      challengeLower.includes('eco-friendly transport');

        if (shouldUpdate) {
          console.log(`Green Transportation challenge matched: "${challengeId}"`);
        }
      }

      // Waste Warrior badge - waste reduction challenges
      if (badge.id === '4') {
        shouldUpdate = challengeLower.includes('waste') ||
                      challengeLower.includes('recycle') ||
                      challengeLower.includes('reduce') ||
                      challengeLower.includes('reuse') ||
                      challengeLower.includes('plastic') ||
                      challengeLower.includes('zero') ||
                      challengeLower.includes('compost') ||
                      challengeLower.includes('trash') ||
                      challengeLower.includes('bottle') ||
                      challengeLower.includes('bag');
      }

      // Energy Saver badge - energy saving challenges
      if (badge.id === '5') {
        shouldUpdate = challengeLower.includes('energy') ||
                      challengeLower.includes('power') ||
                      challengeLower.includes('light') ||
                      challengeLower.includes('electric') ||
                      challengeLower.includes('solar') ||
                      challengeLower.includes('efficiency') ||
                      challengeLower.includes('consumption') ||
                      challengeLower.includes('led') ||
                      challengeLower.includes('appliance') ||
                      challengeLower.includes('save');
      }

      // Plant Parent badge - plant and nature challenges
      if (badge.id === '6') {
        shouldUpdate = challengeLower === 'plant life' ||
                      challengeLower.includes('plant') ||
                      challengeLower.includes('garden') ||
                      challengeLower.includes('nature') ||
                      challengeLower.includes('tree') ||
                      challengeLower.includes('flower') ||
                      challengeLower.includes('biodiversity') ||
                      challengeLower.includes('herb') ||
                      challengeLower.includes('seed') ||
                      challengeLower.includes('grow');
      }

      if (shouldUpdate) {
        const newProgress = Math.min(badge.progress + 1, badge.total);
        console.log(`Updating badge ${badge.name}: ${badge.progress} -> ${newProgress} for challenge: ${challengeId}`);
        return {
          ...badge,
          progress: newProgress,
          earned: newProgress >= badge.total
        };
      }

      return badge;
    }));

    // Update leaderboard with real-time sync
    setLeaderboard(prev => {
      const updated = prev.map(user => {
        if (user.username === 'You' || user.username === userProfile.username) {
          const newPoints = user.points + points;
          const newLevel = Math.floor(newPoints / 500) + 1;
          const newStreak = userProgress.completedToday ? userProgress.streak : userProgress.streak + 1;

          return {
            ...user,
            points: newPoints,
            level: newLevel,
            streak: newStreak
          };
        }
        return user;
      });

      // Sort by points and update ranks
      updated.sort((a, b) => b.points - a.points);
      updated.forEach((user, index) => {
        user.rank = index + 1;
      });

      return updated;
    });
  };

  const markChallengeComplete = (challengeId: string) => {
    setCompletedChallenges(prev => new Set([...prev, challengeId]));
  };

  const resetDailyProgress = () => {
    setUserProgress(prev => ({
      ...prev,
      completedToday: false
    }));
  };

  const getNextChallenge = (challengeCount: number) => {
    const safeChallengeCount = Math.max(1, challengeCount);
    setCurrentChallengeIndex(prev => (prev + 1) % safeChallengeCount);
  };

  return (
    <GameContext.Provider value={{
      userProgress,
      completedChallenges,
      badges,
      leaderboard,
      currentChallengeIndex,
      userProfile, // Provide userProfile in context
      updateProgress,
      markChallengeComplete,
      resetDailyProgress,
      getNextChallenge,
      setUserProfile, // Provide setUserProfile function
      createProfile, // Provide createProfile function
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
