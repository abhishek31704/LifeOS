import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  Card, MetricCard, SectionLabel, PrimaryButton, SecondaryButton,
  Badge, ProgressBar, Divider, ResultBox, ScreenHeader, AIChip,
} from '../components/UI';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const COURSES = [
  {
    title: 'Python for data science',
    module: 'Module 4 of 8 — Functions & loops',
    progress: 52,
    color: COLORS.primary,
    tag: 'Programming',
    streak: 14,
    nextLesson: 'List comprehensions',
    duration: '15 min',
  },
  {
    title: 'Business German — B1',
    module: 'Lesson 18 of 40 — Meeting vocabulary',
    progress: 45,
    color: COLORS.teal,
    tag: 'Language',
    streak: 7,
    nextLesson: 'Presenting data in German',
    duration: '20 min',
  },
  {
    title: 'Investment fundamentals',
    module: 'Chapter 5 of 10 — ETFs & index funds',
    progress: 70,
    color: COLORS.green,
    tag: 'Finance',
    streak: 21,
    nextLesson: 'Portfolio rebalancing',
    duration: '12 min',
  },
];

const ROADMAPS = [
  { title: 'Full-stack developer', steps: 12, done: 4, color: COLORS.primary },
  { title: 'Data scientist', steps: 10, done: 2, color: COLORS.blue },
  { title: 'Fluent in German', steps: 40, done: 18, color: COLORS.teal },
];

const FLASHCARDS = [
  { front: 'What is a list comprehension in Python?', back: 'A concise way to create lists: [expr for item in iterable if condition]', subject: 'Python' },
  { front: 'How do you say "quarterly report" in German?', back: 'Quartalsbericht', subject: 'German' },
  { front: 'What is an ETF?', back: 'Exchange-Traded Fund — a basket of securities traded on an exchange like a stock', subject: 'Finance' },
];

const CHAT_HISTORY = [
  { role: 'user', text: 'What is a lambda function in Python?' },
  { role: 'ai', text: 'A lambda function is a small anonymous function defined with the lambda keyword. Example: `square = lambda x: x**2` — it can take any number of arguments but has only one expression. They\'re often used in map(), filter(), and sorted().' },
];

export default function LearnScreen() {
  const [tab, setTab] = useState('courses');
  const [chatMessages, setChatMessages] = useState(CHAT_HISTORY);
  const [chatInput, setChatInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const sendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    const responses = {
      default: `Great question! Let me explain this step by step.\n\nBased on your current progress in Python Module 4, this concept directly relates to what you're learning. The key idea is to break the problem into smaller parts and apply what you know about functions and loops.\n\nWould you like a practice exercise to test your understanding?`,
    };
    setChatMessages(prev => [...prev, { role: 'ai', text: responses.default }]);
    setLoading(false);
  };

  const nextCard = () => {
    setCardFlipped(false);
    setCardIndex(prev => (prev + 1) % FLASHCARDS.length);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Learning" subtitle="AI-powered personal tutor" />
      <View style={styles.tabRow}>
        {['courses', 'tutor', 'flashcards', 'roadmap'].map(t => (
          <TouchableOpacity key={t} style={[styles.tabPill, tab === t && styles.tabPillActive]} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab !== 'tutor' ? (
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>

            {tab === 'courses' && (
              <>
                <View style={styles.metricsRow}>
                  <MetricCard value="14" label="Day streak" color={COLORS.amber} bg={COLORS.amberLight} />
                  <MetricCard value="3" label="Active courses" color={COLORS.primary} bg={COLORS.primaryLight} />
                  <MetricCard value="68%" label="Avg progress" color={COLORS.teal} bg={COLORS.tealLight} />
                </View>
                <SectionLabel text="Continue learning" />
                {COURSES.map((course, i) => (
                  <Card key={i} style={{ marginBottom: 12 }}>
                    <View style={styles.courseHeader}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.courseTitle}>{course.title}</Text>
                        <Text style={styles.courseMod}>{course.module}</Text>
                      </View>
                      <Badge text={course.tag} bg={course.color + '20'} color={course.color} />
                    </View>
                    <View style={styles.progressLabelRow}>
                      <Text style={styles.progressLabel}>{course.progress}% complete</Text>
                      <Text style={styles.progressLabel}>🔥 {course.streak} day streak</Text>
                    </View>
                    <ProgressBar value={course.progress} color={course.color} />
                    <View style={styles.nextLessonRow}>
                      <Ionicons name="play-circle-outline" size={16} color={course.color} />
                      <Text style={[styles.nextLessonText, { color: course.color }]}>
                        Next: {course.nextLesson} · {course.duration}
                      </Text>
                    </View>
                    <PrimaryButton title="Continue →" onPress={() => {}} color={course.color} style={{ marginTop: 10 }} />
                  </Card>
                ))}
                <SecondaryButton title="Browse all courses" onPress={() => {}} />
              </>
            )}

            {tab === 'flashcards' && (
              <>
                <SectionLabel text="Spaced repetition review" />
                <View style={styles.flashcardWrap}>
                  <TouchableOpacity
                    style={styles.flashcard}
                    onPress={() => setCardFlipped(f => !f)}
                    activeOpacity={0.85}
                  >
                    <Badge
                      text={FLASHCARDS[cardIndex].subject}
                      bg={COLORS.primaryLight} color={COLORS.primaryDark}
                    />
                    <Text style={styles.flashcardText}>
                      {cardFlipped ? FLASHCARDS[cardIndex].back : FLASHCARDS[cardIndex].front}
                    </Text>
                    <Text style={styles.flashcardHint}>
                      {cardFlipped ? 'Answer' : 'Tap to reveal answer'}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.flashcardNav}>
                  <Text style={styles.cardCount}>{cardIndex + 1} / {FLASHCARDS.length}</Text>
                  {cardFlipped && (
                    <View style={styles.ratingRow}>
                      {['Hard', 'OK', 'Easy'].map((label, i) => (
                        <TouchableOpacity
                          key={label}
                          style={[styles.ratingBtn, { backgroundColor: [COLORS.redLight, COLORS.amberLight, COLORS.greenLight][i] }]}
                          onPress={nextCard}
                        >
                          <Text style={{ fontSize: 12, color: [COLORS.red, COLORS.amber, COLORS.green][i], fontWeight: '600' }}>
                            {label}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
                <Divider />
                <SectionLabel text="Review stats" />
                <View style={styles.metricsRow}>
                  <MetricCard value="48" label="Cards due" color={COLORS.primary} bg={COLORS.primaryLight} />
                  <MetricCard value="87%" label="Retention" color={COLORS.teal} bg={COLORS.tealLight} />
                  <MetricCard value="320" label="Total cards" color={COLORS.textSecondary} bg={COLORS.gray100} />
                </View>
              </>
            )}

            {tab === 'roadmap' && (
              <>
                <SectionLabel text="Your skill roadmaps" />
                {ROADMAPS.map((r, i) => (
                  <Card key={i}>
                    <View style={styles.courseHeader}>
                      <Text style={styles.courseTitle}>{r.title}</Text>
                      <Text style={[styles.goalPct, { color: r.color }]}>
                        {Math.round((r.done / r.steps) * 100)}%
                      </Text>
                    </View>
                    <Text style={styles.courseMod}>{r.done} of {r.steps} milestones complete</Text>
                    <ProgressBar value={(r.done / r.steps) * 100} color={r.color} style={{ marginTop: 8 }} />
                    <SecondaryButton title="View roadmap" onPress={() => {}} style={{ marginTop: 10 }} />
                  </Card>
                ))}
                <PrimaryButton title="✦ Generate new roadmap with AI" onPress={() => {}} />
              </>
            )}

            <View style={{ height: 30 }} />
          </View>
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>
          <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.chatContent}>
            {chatMessages.map((msg, i) => (
              <View key={i} style={[styles.bubble, msg.role === 'user' ? styles.userBubble : styles.aiBubble]}>
                {msg.role === 'ai' && <AIChip />}
                <Text style={[styles.bubbleText, msg.role === 'user' && styles.userBubbleText]}>
                  {msg.text}
                </Text>
              </View>
            ))}
            {loading && (
              <View style={styles.aiBubble}>
                <AIChip />
                <Text style={styles.bubbleText}>Thinking...</Text>
              </View>
            )}
          </ScrollView>
          <View style={styles.chatInputRow}>
            <TextInput
              style={styles.chatInput}
              placeholder="Ask your AI tutor anything..."
              placeholderTextColor={COLORS.textTertiary}
              value={chatInput}
              onChangeText={setChatInput}
              multiline
            />
            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
              <Ionicons name="send" size={18} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  tabRow: { flexDirection: 'row', paddingHorizontal: SPACING.lg, paddingBottom: SPACING.sm, gap: 6 },
  tabPill: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: RADIUS.full, backgroundColor: COLORS.gray100 },
  tabPillActive: { backgroundColor: COLORS.primaryLight },
  tabText: { fontSize: 12, color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.primaryDark, fontWeight: '600' },
  metricsRow: { flexDirection: 'row', marginBottom: SPACING.md },
  courseHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
  courseTitle: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary, flex: 1 },
  courseMod: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2, marginBottom: 8 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  progressLabel: { fontSize: 11, color: COLORS.textSecondary },
  nextLessonRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  nextLessonText: { fontSize: 12, fontWeight: '500' },
  flashcardWrap: { padding: SPACING.md },
  flashcard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xxl,
    minHeight: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: COLORS.border,
    gap: 16,
  },
  flashcardText: { fontSize: 16, color: COLORS.textPrimary, textAlign: 'center', lineHeight: 24, fontWeight: '500' },
  flashcardHint: { fontSize: 12, color: COLORS.textTertiary },
  flashcardNav: { alignItems: 'center', gap: 16, marginVertical: SPACING.md },
  cardCount: { fontSize: 13, color: COLORS.textSecondary },
  ratingRow: { flexDirection: 'row', gap: 12 },
  ratingBtn: { paddingVertical: 8, paddingHorizontal: 20, borderRadius: RADIUS.full },
  goalPct: { fontSize: 18, fontWeight: '700' },
  chatContent: { padding: SPACING.lg, gap: 12 },
  bubble: { maxWidth: '85%', borderRadius: RADIUS.lg, padding: SPACING.md, gap: 6 },
  userBubble: { backgroundColor: COLORS.primary, alignSelf: 'flex-end' },
  aiBubble: { backgroundColor: COLORS.card, alignSelf: 'flex-start', borderWidth: 0.5, borderColor: COLORS.border },
  bubbleText: { fontSize: 14, color: COLORS.textPrimary, lineHeight: 20 },
  userBubbleText: { color: COLORS.white },
  chatInputRow: {
    flexDirection: 'row',
    padding: SPACING.md,
    gap: 10,
    borderTopWidth: 0.5,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  chatInput: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    borderWidth: 0.5,
    borderColor: COLORS.border,
    padding: SPACING.md,
    fontSize: 14,
    color: COLORS.textPrimary,
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
