import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Card, SectionLabel, ProgressBar, Badge } from '../components/UI';
import { COLORS, SPACING, RADIUS, SHADOW } from '../constants/theme';

const QUICK_STATS = [
  { label: 'Health score', value: '82', unit: '/100', color: COLORS.teal, bg: COLORS.tealLight, icon: 'heart-outline' },
  { label: 'Calories left', value: '580', unit: 'kcal', color: COLORS.coral, bg: COLORS.coralLight, icon: 'restaurant-outline' },
  { label: 'Saved today', value: '€46', unit: '', color: COLORS.green, bg: COLORS.greenLight, icon: 'wallet-outline' },
  { label: 'Habit streak', value: '14', unit: 'days', color: COLORS.amber, bg: COLORS.amberLight, icon: 'flame-outline' },
];

const ALERTS = [
  { msg: 'Vitamin D3 due in 30 min', type: 'warning', icon: 'medical-outline' },
  { msg: 'You are 68% to your savings goal', type: 'success', icon: 'trending-up-outline' },
  { msg: 'Python lesson ready to continue', type: 'info', icon: 'book-outline' },
];

const alertColors = {
  warning: { bg: COLORS.amberLight, color: '#633806', border: '#EF9F27' },
  success: { bg: COLORS.greenLight, color: COLORS.green, border: COLORS.teal },
  info: { bg: COLORS.primaryLight, color: COLORS.primaryDark, border: COLORS.primary },
};

export default function HomeScreen({ navigation }) {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}, Alex 👋</Text>
            <Text style={styles.date}>{now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</Text>
          </View>
          <TouchableOpacity style={styles.avatarBtn}>
            <Text style={styles.avatarText}>A</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.statsGrid}>
            {QUICK_STATS.map((stat, i) => (
              <View key={i} style={[styles.statCard, { backgroundColor: stat.bg }]}>
                <Ionicons name={stat.icon} size={20} color={stat.color} />
                <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}<Text style={styles.statUnit}>{stat.unit}</Text></Text>
                <Text style={[styles.statLabel, { color: stat.color + 'CC' }]}>{stat.label}</Text>
              </View>
            ))}
          </View>

          <SectionLabel text="Today's progress" />
          <Card>
            {[
              { label: 'Habits completed', pct: 43, color: COLORS.teal },
              { label: 'Daily nutrition', pct: 71, color: COLORS.coral },
              { label: 'Budget used', pct: 58, color: COLORS.primary },
              { label: 'Learning goal', pct: 60, color: COLORS.blue },
            ].map((item, i) => (
              <View key={i} style={{ marginBottom: i < 3 ? 12 : 0 }}>
                <View style={styles.progressLabelRow}>
                  <Text style={styles.progressLabel}>{item.label}</Text>
                  <Text style={styles.progressPct}>{item.pct}%</Text>
                </View>
                <ProgressBar value={item.pct} color={item.color} />
              </View>
            ))}
          </Card>

          <SectionLabel text="Alerts & reminders" />
          {ALERTS.map((alert, i) => {
            const c = alertColors[alert.type];
            return (
              <View key={i} style={[styles.alertCard, { backgroundColor: c.bg, borderLeftColor: c.border }]}>
                <Ionicons name={alert.icon} size={16} color={c.color} />
                <Text style={[styles.alertText, { color: c.color }]}>{alert.msg}</Text>
              </View>
            );
          })}

          <SectionLabel text="Quick actions" />
          <View style={styles.quickActionsGrid}>
            {[
              { label: 'Check symptoms', icon: 'pulse-outline', color: COLORS.teal, screen: 'Health' },
              { label: 'Log meal', icon: 'restaurant-outline', color: COLORS.coral, screen: 'Food' },
              { label: 'Track expense', icon: 'card-outline', color: COLORS.green, screen: 'Finance' },
              { label: 'Start lesson', icon: 'school-outline', color: COLORS.primary, screen: 'Learn' },
              { label: 'Mark habits', icon: 'checkmark-circle-outline', color: COLORS.amber, screen: 'Habits' },
              { label: 'AI advisor', icon: 'sparkles-outline', color: COLORS.blue, screen: 'Health' },
            ].map((action, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.quickBtn, { borderColor: action.color + '30' }]}
                onPress={() => navigation?.navigate && navigation.navigate(action.screen)}
                activeOpacity={0.7}
              >
                <View style={[styles.quickIcon, { backgroundColor: action.color + '15' }]}>
                  <Ionicons name={action.icon} size={22} color={action.color} />
                </View>
                <Text style={styles.quickLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <SectionLabel text="AI insights for today" />
          <Card style={{ backgroundColor: COLORS.primaryLight, borderColor: '#AFA9EC' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.primaryDark }}>✦ LifeOS AI</Text>
              <Badge text="Daily briefing" bg={COLORS.primary + '20'} color={COLORS.primaryDark} />
            </View>
            <Text style={{ fontSize: 13, color: COLORS.primary, lineHeight: 20 }}>
              Your health score improved by 4 points this week. You are on track with savings (42% saved). Missing morning meditation 3x/week — consider a 5-min version. Dinner tonight: your fridge likely has salmon + veggies (logged yesterday). Best time for learning: 7–9 PM based on your patterns.
            </Text>
          </Card>

          <View style={{ height: 30 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  greeting: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  date: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  avatarBtn: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontSize: 16, fontWeight: '700', color: COLORS.primaryDark },
  content: { padding: SPACING.lg },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: SPACING.md,
  },
  statCard: {
    width: '47%',
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    gap: 4,
  },
  statValue: { fontSize: 24, fontWeight: '700' },
  statUnit: { fontSize: 13, fontWeight: '400' },
  statLabel: { fontSize: 12 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  progressLabel: { fontSize: 12, color: COLORS.textSecondary },
  progressPct: { fontSize: 12, fontWeight: '500', color: COLORS.textPrimary },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    borderLeftWidth: 3,
    marginBottom: 8,
  },
  alertText: { fontSize: 13, fontWeight: '500', flex: 1 },
  quickActionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: SPACING.md },
  quickBtn: {
    width: '30%',
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.card,
    borderWidth: 0.5,
    ...SHADOW.card,
  },
  quickIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 11, color: COLORS.textSecondary, textAlign: 'center', fontWeight: '500' },
});
