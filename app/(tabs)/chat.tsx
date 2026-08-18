import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  SafeAreaView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useThemeColor } from '@/hooks/useThemeColor';

const { width } = Dimensions.get('window');
const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.replace(/\/$/, '');

interface ChatApiResponse {
  response?: string;
  error?: string;
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function EcoFriendScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "🌱 Hi there! I'm Eco Friend, your environmental companion! Ask me anything about sustainability, climate change, eco-friendly tips, or share your environmental concerns. How can I help you make a positive impact today?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const backgroundColor = useThemeColor({}, 'background');
  const cardColor = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const accentColor = useThemeColor({}, 'accent');
  const successColor = useThemeColor({}, 'success');

  useEffect(() => {
    // Auto scroll to bottom when new messages are added
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      if (!apiBaseUrl) {
        throw new Error('Chat server URL is not configured');
      }

      const response = await fetch(`${apiBaseUrl}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage.text,
          history: messages.slice(-10).map(({ text, isUser }) => ({ text, isUser }))
        })
      });

      const data = await response.json() as ChatApiResponse;

      if (!response.ok) {
        throw new Error(data.error ?? `Chat server error: ${response.status}`);
      }

      const aiResponse = data.response?.trim();

      if (!aiResponse) {
        throw new Error('No response from AI');
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error('Chat error:', error);

      // Fallback to helpful responses if API fails
      const fallbackResponses = [
        "🌱 That's a great question about sustainability! Every small action counts towards protecting our environment.",
        "♻️ Recycling is one of the easiest ways to make a positive impact. Did you know that recycling one aluminum can saves enough energy to power a TV for 3 hours?",
        "🌍 Climate action starts with individual choices. Consider using renewable energy, reducing waste, and choosing sustainable transportation!",
        "🚲 Green transportation like biking or walking not only reduces emissions but also improves your health. It's a win-win!",
        "💧 Water conservation is crucial! Simple actions like fixing leaks and taking shorter showers can save thousands of gallons per year.",
        "🌳 Planting trees and supporting green spaces helps absorb CO2 and creates habitats for wildlife. Every tree makes a difference!"
      ];

      const fallbackResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: fallbackResponse + " (Note: I'm currently in offline mode, but I'm still here to help!)",
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    "🌍 Climate change tips",
    "♻️ Recycling guide",
    "🚲 Green transportation",
    "💡 Energy saving tips",
    "🌱 Sustainable living"
  ];

  const handleQuickQuestion = (question: string) => {
    setInputText(question.split(' ').slice(1).join(' '));
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      {/* Header */}
      <LinearGradient
        colors={[successColor, accentColor]}
        style={styles.header}
      >
        <ThemedView style={styles.headerContent}>
          <ThemedView style={styles.friendIcon}>
            <Ionicons name="leaf" size={32} color="white" />
          </ThemedView>
          <ThemedView style={styles.headerText}>
            <ThemedText style={styles.headerTitle}>Eco Friend</ThemedText>
            <ThemedText style={styles.headerSubtitle}>Your AI Environmental Companion</ThemedText>
          </ThemedView>
          <ThemedView style={styles.statusIndicator}>
            <ThemedView style={styles.onlineDot} />
          </ThemedView>
        </ThemedView>
      </LinearGradient>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((message) => (
          <ThemedView
            key={message.id}
            style={[
              styles.messageWrapper,
              message.isUser ? styles.userMessageWrapper : styles.aiMessageWrapper
            ]}
          >
            <ThemedView
              style={[
                styles.messageBubble,
                message.isUser
                  ? [styles.userMessage, { backgroundColor: successColor }]
                  : [styles.aiMessage, { backgroundColor: cardColor }]
              ]}
            >
              <ThemedText
                style={[
                  styles.messageText,
                  { color: message.isUser ? 'white' : textColor }
                ]}
              >
                {message.text}
              </ThemedText>
              <ThemedText
                style={[
                  styles.timestamp,
                  { color: message.isUser ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.5)' }
                ]}
              >
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        ))}

        {isLoading && (
          <ThemedView style={styles.aiMessageWrapper}>
            <ThemedView style={[styles.messageBubble, styles.aiMessage, { backgroundColor: cardColor }]}>
              <ThemedView style={styles.typingIndicator}>
                <ThemedView style={[styles.typingDot, { backgroundColor: successColor }]} />
                <ThemedView style={[styles.typingDot, { backgroundColor: successColor }]} />
                <ThemedView style={[styles.typingDot, { backgroundColor: successColor }]} />
              </ThemedView>
            </ThemedView>
          </ThemedView>
        )}

        {/* Quick Questions */}
        {messages.length <= 1 && (
          <ThemedView style={styles.quickQuestionsContainer}>
            <ThemedText style={styles.quickQuestionsTitle}>Quick Questions:</ThemedText>
            <ThemedView style={styles.quickQuestionsGrid}>
              {quickQuestions.map((question, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.quickQuestionButton, { backgroundColor: cardColor, borderColor: successColor }]}
                  onPress={() => handleQuickQuestion(question)}
                >
                  <ThemedText style={[styles.quickQuestionText, { color: textColor }]}>
                    {question}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </ThemedView>
          </ThemedView>
        )}
      </ScrollView>

      {/* Input Area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputContainer}
      >
        <ThemedView style={[styles.inputWrapper, { backgroundColor: cardColor }]}>
          <TextInput
            style={[styles.textInput, { color: textColor }]}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask me anything about the environment..."
            placeholderTextColor={textColor + '80'}
            multiline
            maxLength={500}
            editable={!isLoading}
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              {
                backgroundColor: inputText.trim() && !isLoading ? successColor : successColor + '50'
              }
            ]}
            onPress={sendMessage}
            disabled={!inputText.trim() || isLoading}
          >
            <Ionicons
              name={isLoading ? "hourglass" : "send"}
              size={20}
              color="white"
            />
          </TouchableOpacity>
        </ThemedView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  friendIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
  statusIndicator: {
    backgroundColor: 'transparent',
  },
  onlineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: 'white',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 100,
  },
  messageWrapper: {
    marginBottom: 12,
  },
  userMessageWrapper: {
    alignItems: 'flex-end',
  },
  aiMessageWrapper: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: width * 0.8,
    padding: 12,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  userMessage: {
    borderBottomRightRadius: 4,
  },
  aiMessage: {
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  timestamp: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'right',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'transparent',
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.6,
  },
  quickQuestionsContainer: {
    marginTop: 20,
    backgroundColor: 'transparent',
  },
  quickQuestionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    opacity: 0.8,
  },
  quickQuestionsGrid: {
    gap: 8,
    backgroundColor: 'transparent',
  },
  quickQuestionButton: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  quickQuestionText: {
    fontSize: 14,
    textAlign: 'center',
  },
  inputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    margin: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    maxHeight: 100,
    marginRight: 12,
    paddingVertical: 4,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
