
import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Linking } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';
import { NewsService, NewsArticle } from '@/services/newsService';

export default function NewsScreen() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const backgroundColor = useThemeColor({}, 'background');
  const cardColor = useThemeColor({}, 'card');
  const successColor = useThemeColor({}, 'success');
  const accentColor = useThemeColor({}, 'accent');

  const categories = ['All', 'Climate', 'Energy', 'Transport', 'Waste', 'Nature'];

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setLoading(true);
    try {
      const newsArticles = await NewsService.fetchSustainabilityNews();
      setArticles(newsArticles);
    } catch (error) {
      console.error('Failed to load sustainability news:', error);
      // Keep existing articles if fetch fails
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      const newsArticles = await NewsService.fetchSustainabilityNews();
      setArticles(newsArticles);
    } catch (error) {
      console.error('Failed to refresh sustainability news:', error);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const filteredArticles = selectedCategory === 'All'
    ? articles
    : articles.filter(article => article.category === selectedCategory);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return '#FF6B6B';
      case 'medium': return '#FFE66D';
      case 'low': return '#4ECDC4';
      default: return successColor;
    }
  };

  const openArticle = (article: NewsArticle) => {
    if (article.url) {
      Linking.openURL(article.url);
    }
  };

  return (
    <ThemedView style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <LinearGradient
        colors={[successColor + '20', cardColor]}
        style={styles.header}
      >
        <ThemedText type="title" style={styles.headerTitle}>Eco News</ThemedText>
        <ThemedText style={styles.headerSubtitle}>Stay updated on sustainability trends</ThemedText>
      </LinearGradient>

      {/* Category Filter */}
      <ScrollView
        horizontal
        style={styles.categoryScrollView}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              {
                backgroundColor: selectedCategory === category
                  ? successColor
                  : cardColor,
                borderColor: successColor,
              }
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <ThemedText
              style={[
                styles.categoryChipText,
                { color: selectedCategory === category ? 'white' : successColor }
              ]}
            >
              {category}
            </ThemedText>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* News Articles */}
      <ScrollView
        style={styles.articlesContainer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={styles.articlesContent}
      >
        {loading ? (
          <ThemedView style={[styles.loadingContainer, { backgroundColor: cardColor }]}>
            <Ionicons name="refresh" size={32} color={successColor} />
            <ThemedText style={styles.loadingText}>Loading eco news...</ThemedText>
          </ThemedView>
        ) : (
          filteredArticles.map((article) => (
            <TouchableOpacity
              key={article.id}
              style={[styles.articleCard, { backgroundColor: cardColor }]}
              onPress={() => openArticle(article)}
              activeOpacity={0.7}
            >
              <Image source={{ uri: article.image }} style={styles.articleImage} />

              <ThemedView style={styles.articleContent}>
                <ThemedView style={styles.articleHeader}>
                  <ThemedView
                    style={[
                      styles.impactIndicator,
                      { backgroundColor: getImpactColor(article.impact) }
                    ]}
                  />
                  <ThemedView style={styles.articleMeta}>
                    <ThemedText style={styles.articleCategory}>{article.category}</ThemedText>
                    <ThemedText style={styles.articleTime}>{article.publishedAt}</ThemedText>
                  </ThemedView>
                </ThemedView>

                <ThemedText type="defaultSemiBold" style={styles.articleTitle}>
                  {article.title}
                </ThemedText>

                <ThemedText style={styles.articleSummary}>
                  {article.summary}
                </ThemedText>

              <ThemedView style={styles.articleFooter}>
                  <ThemedView style={styles.articleSource}>
                    <Ionicons name="newspaper-outline" size={16} color={successColor} />
                    <ThemedText style={styles.sourceText}>{article.source}</ThemedText>
                  </ThemedView>

                  <ThemedView style={styles.readTime}>
                    <Ionicons name="time-outline" size={16} color={accentColor} />
                    <ThemedText style={styles.readTimeText}>{article.readTime}</ThemedText>
                  </ThemedView>
                </ThemedView>
              </ThemedView>
            </TouchableOpacity>
          ))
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
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    marginBottom: 4,
  },
  headerSubtitle: {
    opacity: 0.7,
  },
  categoryScrollView: {
    maxHeight: 60,
  },
  categoryContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  articlesContainer: {
    flex: 1,
  },
  articlesContent: {
    paddingHorizontal: 16,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    margin: 16,
    borderRadius: 12,
  },
  loadingText: {
    marginTop: 12,
    opacity: 0.7,
  },
  articleCard: {
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: 'hidden',
  },
  articleImage: {
    width: '100%',
    height: 120,
  },
  articleContent: {
    padding: 16,
    backgroundColor: 'transparent',
  },
  articleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: 'transparent',
  },
  impactIndicator: {
    width: 4,
    height: 20,
    borderRadius: 2,
    marginRight: 12,
  },
  articleMeta: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  articleCategory: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.7,
  },
  articleTime: {
    fontSize: 11,
    opacity: 0.5,
  },
  articleTitle: {
    fontSize: 18,
    lineHeight: 24,
    marginBottom: 8,
  },
  articleSummary: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
    marginBottom: 12,
  },
  articleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  articleSource: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'transparent',
  },
  sourceText: {
    fontSize: 12,
    fontWeight: '500',
  },
  readTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'transparent',
  },
  readTimeText: {
    fontSize: 12,
    opacity: 0.7,
  },
  bottomSpacing: {
    height: 100,
    backgroundColor: 'transparent',
  },
});
