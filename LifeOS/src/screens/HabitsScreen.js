import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Alert, TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  Card, MetricCard, SectionLabel, PrimaryButton, SecondaryButton,
  Badge, ProgressBar, Divider, ResultBox, ScreenHeader,
} from '../components/UI';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const DEFAULT_HABITS = [
  { id: 1, name: 'Morning meditation', icon: 'leaf-outline', color: COLORS.teal, streak: 14, done: false, time: '6:30 AM', category: 'Mind' },
  { id: 2, name: 'Drink 2L water', icon: 'water-outline', color: COLORS.blue, streak: 7, done: false, time: 'All day', category: 'Health' },
  { id: 3, name: '30 min exercise', icon: 'barbell-outline', color: COLORS.coral, streak: 5, done: false, time: '7:00 AM', category: 'Body' },
  { id: 4, name: 'Read 20 pages', icon: 'book-outline', color: COLORS.primary, streak: 14, done: false, time: '9:00 PM', category: 'Mind' },
  { id: 5, name: 'No social media before 10am', icon: 'phone-portrait-outline', color: COLORS.amber, streak: 3, done: false, time: 'Morning', category: 'Focus' },
  { id: 6, name: 'Gratitude journal', icon: 'pencil-outline', color: COLORS.green, streak: 9, done: false, time: '10:00 PM', category: 'Mind' },
  { id: 7, name: 'Sleep by 11pm', icon: 'moon-outline', color: COLORS.primary, streak: 6, done: false, time: '11:00 PM', category: 'Body' },
];

const ROUTINE_BLOCKS = [
  { time: '6:00 AM', task: 'Wake up + cold shower', duration: '15 min', done: true },
  { time: '6:15 AM', task: 'Meditation', duration: '15 min', done: true },
  { time: '6:30 AM', task: 'Exercise / workout', duration: '30 min', done: false },
  { time: '7:00 AM', task: 'Healthy breakfast', duration: '20 min', done: false },
  { time: '7:20 AM', task: 'Review daily goals', duration: '10 min', done: false },
  { time: '7:30 AM', task: 'Deep work block 1', duration: '90 min', done: false },
  { time: '9:00 AM', task: 'Emails & messages', duration: '30 min', done: false },
];

const WEEKLY_DATA = [
  { day: 'M', completed: 6, total: 7 },
  { day: 'T', completed: 5, total: 7 },
  { day: 'W', completed: 7, total: 7 },
  { day: 'T', completed: 4, total: 7 },
  { day: 'F', completed: 6, total: 7 },
  { day: 'S', completed: 7, total: 7 },
  { day: 'S', completed: 3, total: 7 },
];

export default function HabitsScreen() {
  const [habits, setHabits] = useState(DEFAULT_HABITS);
  const [tab, setTab] = useState('today');
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(false);

  const toggleHabit = (id) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, done: !h.done } : h));
  };

  const doneCount = habits.filter(h => h.done).length;
  const pct = Math.round((doneCount / habits.length) * 100);
  const bestStreak = Math.max(...habits.map(h => h.streak));

  const getAIRoutine = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setInsight({
      type: 'info',
      title: '✦ Your AI-optimized morning routine',
      body: `Based on your goals and completion patterns:\n\n• 6:00 AM — Wake + hydrate (2 glasses water)\n• 6:10 AM — 10 min meditation (you skip this 3x/week)\n• 6:20 AM — 25 min strength training\n• 7:00 AM — High-protein breakfast\n• 7:30 AM — 90 min deep focus work\n\nTip: Your best completion days are Wed & Sat. Schedule hardest habits then.`,
    });
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Habits" subtitle="Daily routine & streak tracker" />
      <View style={styles.tabRow}>
        {['today', 'routine', 'analytics', 'ai coach'].map(t => (
          <TouchableOpacity key={t} style={[styles.tabPill, tab === t && styles.tabPillActive]} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {tab === 'today' && (
            <>
              <View style={styles.metricsRow}>
                <MetricCard value={doneCount} label="Done today" color={COLORS.teal} bg={COLORS.tealLight} />
                <MetricCard value={habits.length} label="Total" color={COLORS.textSecondary} bg={COLORS.gray100} />
                <MetricCard value={`${bestStreak}d`} label="Best streak" color={COLORS.amber} bg={COLORS.amberLight} />
              </View>
              <View style={{ marginBottom: 16 }}>
                <View style={styles.progressLabelRow}>
                  <Text style={styles.progressLabel}>Today's completion</Text>
                  <Text style={styles.progressPct}>{pct}%</Text>
                </View>
                <ProgressBar value={pct} color={pct === 100 ? COLORS.green : COLORS.teal} />
              </View>
              {pct === 100 && (
                <ResultBox type="success" title="Perfect day! 🎉" body="You completed all habits today. Your consistency streak is building momentum — keep it up!" />
              )}
              <SectionLabel text="Daily habits" />
              <Card>
                {habits.map((h, i) => (
                  <TouchableOpacity
                    key={h.id}
                    style={[styles.habitRow, i < habits.length - 1 && styles.habitBorder]}
                    onPress={() => toggleHabit(h.id)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.checkCircle, h.done && { backgroundColor: h.color, borderColor: h.color }]}>
                      {h.done && <Ionicons name="checkmark" size={13} color={COLORS.white} />}
                    </View>
                    <View style={[styles.habitIcon, { backgroundColor: h.color + '15' }]}>
                      <Ionicons name={h.icon} size={15} color={h.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.habitName, h.done && styles.habitDone]}>{h.name}</Text>
                      <Text style={styles.habitTime}>{h.time} · {h.category}</Text>
                    </View>
                    <View style={styles.streakBadge}>
                      <Text style={styles.streakText}>🔥 {h.streak}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </Card>
              <SecondaryButton title="+ Add new habit" onPress={() => Alert.alert('Add habit', 'Habit creation coming soon!')} />
            </>
          )}

          {tab === 'routine' && (
            <>
              <SectionLabel text="Morning routine — today" />
              {ROUTINE_BLOCKS.map((block, i) => (
                <View key={i} style={styles.routineRow}>
                  <View style={styles.timelineLeft}>
                    <Text style={styles.routineTime}>{block.time}</Text>
                    {i < ROUTINE_BLOCKS.length - 1 && <View style={styles.timelineLine} />}
                  </View>
                  <Card style={[styles.routineCard, block.done && styles.routineCardDone]}>
                    <View style={styles.routineInner}>
                      <View style={[styles.routineDot, { backgroundColor: block.done ? COLORS.teal : COLORS.gray200 }]} />
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.routineTask, block.done && { color: COLORS.textTertiary, textDecorationLine: 'line-through' }]}>
                          {block.task}
                        </Text>
                        <Text style={styles.routineDur}>{block.duration}</Text>
                      </View>
                      {block.done && <Ionicons name="checkmark-circle" size={20} color={COLORS.teal} />}
                    </View>
                  </Card>
                </View>
              ))}
            </>
          )}

          {tab === 'analytics' && (
            <>
              <SectionLabel text="This week's completion" />
              <Card>
                <View style={styles.weekChart}>
                  {WEEKLY_DATA.map((d, i) => (
                    <View key={i} style={styles.weekBar}>
                      <Text style={styles.weekPct}>{Math.round((d.completed / d.total) * 100)}%</Text>
                      <View style={styles.weekBarTrack}>
                        <View style={[styles.weekBarFill, {
                          height: `${(d.completed / d.total) * 100}%`,
                          backgroundColor: d.completed === d.total ? COLORS.teal : COLORS.primary,
                        }]} />
                      </View>
                      <Text style={styles.weekDay}>{d.day}</Text>
                    </View>
                  ))}
                </View>
              </Card>
              <SectionLabel text="Habit performance" />
              {habits.map((h, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <View style={styles.progressLabelRow}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Ionicons name={h.icon} size={13} color={h.color} />
                      <Text style={styles.progressLabel}>{h.name}</Text>
                    </View>
                    <Text style={styles.progressPct}>{h.streak}d streak</Text>
                  </View>
                  <ProgressBar value={Math.min((h.streak / 30) * 100, 100)} color={h.color} />
                </View>
              ))}
            </>
          )}

          {tab === 'ai coach' && (
            <>
              <View style={styles.coachCard}>
                <Text style={styles.coachTitle}>Your AI habit coach</Text>
                <Text style={styles.coachSub}>Based on your patterns and goals, get a personalized routine</Text>
              </View>
              <PrimaryButton
                title={loading ? 'Generating...' : '✦ Generate my optimal routine'}
                onPress={getAIRoutine}
                loading={loading}
              />
              {insight && (
                <ResultBox type={insight.type} title={insight.title} body={insight.body} />
              )}
              <Divider />
              <SectionLabel text="AI insights" />
              <Card>
                <Text style={styles.insightTitle}>Best time for deep work</Text>
                <Text style={styles.insightBody}>Your focus peaks between 7–10 AM based on habit completion timing. Schedule your most important tasks then.</Text>
              </Card>
              <Card>
                <Text style={styles.insightTitle}>Habit you're most likely to skip</Text>
                <Text style={styles.insightBody}>Morning meditation (missed 3x this week). Try pairing it with coffee — habits stick better when stacked.</Text>
              </Card>
              <Card>
                <Text style={styles.insightTitle}>Recommended next habit</Text>
                <Text style={styles.insightBody}>A 5-minute evening review. People who review their day complete 40% more of their goals.</Text>
              </Card>
            </>
          )}

          <View style={{ height: 30 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg },
  tabRow: { flexDirection: 'row', paddingHorizontal: SPACING.lg, paddingBottom: SPACING.sm, gap: 6 },
  tabPill: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: RADIUS.full, backgroundColor: COLORS.gray100 },
  tabPillActive: { backgroundColor: COLORS.tealLight },
  tabText: { fontSize: 12, color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.tealDark, fontWeight: '600' },
  metricsRow: { flexDirection: 'row', marginBottom: SPACING.md },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  progressLabel: { fontSize: 12, color: COLORS.textSecondary },
  progressPct: { fontSize: 12, fontWeight: '500', color: COLORS.textPrimary },
  habitRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12 },
  habitBorder: { borderBottomWidth: 0.5, borderBottomColor: COLORS.border },
  checkCircle: { width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  habitIcon: { width: 30, height: 30, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  habitName: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  habitDone: { textDecorationLine: 'line-through', color: COLORS.textTertiary },
  habitTime: { fontSize: 11, color: COLORS.textTertiary, marginTop: 1 },
  streakBadge: { backgroundColor: COLORS.amberLight, borderRadius: RADIUS.full, paddingVertical: 3, paddingHorizontal: 8 },
  streakText: { fontSize: 11, fontWeight: '600', color: '#633806' },
  routineRow: { flexDirection: 'row', marginBottom: 4 },
  timelineLeft: { width: 72, alignItems: 'center', paddingTop: 14 },
  routineTime: { fontSize: 11, color: COLORS.textTertiary, fontWeight: '500' },
  timelineLine: { width: 1, flex: 1, backgroundColor: COLORS.border, marginTop: 6 },
  routineCard: { flex: 1, marginLeft: 10, padding: 12, marginBottom: 0 },
  routineCardDone: { backgroundColor: COLORS.tealLight + '40' },
  routineInner: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  routineDot: { width: 8, height: 8, borderRadius: 4 },
  routineTask: { fontSize: 13, fontWeight: '500', color: COLORS.textPrimary },
  routineDur: { fontSize: 11, color: COLORS.textTertiary, marginTop: 2 },
  weekChart: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', height: 120 },
  weekBar: { alignItems: 'center', gap: 4, flex: 1 },
  weekPct: { fontSize: 9, color: COLORS.textTertiary },
  weekBarTrack: { width: 24, height: 80, backgroundColor: COLORS.gray100, borderRadius: 4, overflow: 'hidden', justifyContent: 'flex-end' },
  weekBarFill: { width: '100%', borderRadius: 4 },
  weekDay: { fontSize: 11, color: COLORS.textSecondary, fontWeight: '500' },
  coachCard: { backgroundColor: COLORS.primaryLight, borderRadius: RADIUS.xl, padding: SPACING.xl, marginBottom: SPACING.lg, alignItems: 'center' },
  coachTitle: { fontSize: 18, fontWeight: '600', color: COLORS.primaryDark, marginBottom: 6 },
  coachSub: { fontSize: 13, color: COLORS.primary, textAlign: 'center', lineHeight: 18 },
  insightTitle: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 4 },
  insightBody: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 18 },
});
