import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  Card, MetricCard, SectionLabel, PrimaryButton, SecondaryButton,
  Badge, ProgressBar, Divider, ResultBox, ScreenHeader,
} from '../components/UI';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

const TRANSACTIONS = [
  { name: 'Grocery store', category: 'Food', amount: -42.5, date: 'Today', icon: 'cart-outline', color: COLORS.teal },
  { name: 'Salary deposit', category: 'Income', amount: 3200, date: 'Apr 1', icon: 'arrow-down-circle-outline', color: COLORS.green },
  { name: 'Netflix', category: 'Entertainment', amount: -12.99, date: 'Apr 5', icon: 'tv-outline', color: COLORS.primary },
  { name: 'Electricity bill', category: 'Utilities', amount: -68, date: 'Apr 4', icon: 'flash-outline', color: COLORS.amber },
  { name: 'Coffee shop', category: 'Food', amount: -4.8, date: 'Apr 3', icon: 'cafe-outline', color: COLORS.coral },
  { name: 'Gym membership', category: 'Health', amount: -29.99, date: 'Apr 2', icon: 'barbell-outline', color: COLORS.teal },
  { name: 'Amazon purchase', category: 'Shopping', amount: -89.5, date: 'Apr 1', icon: 'bag-outline', color: COLORS.blue },
];

const SPENDING_CATS = [
  { label: 'Housing', amount: 720, pct: 62, color: COLORS.primary },
  { label: 'Food', amount: 440, pct: 38, color: COLORS.teal },
  { label: 'Transport', amount: 260, pct: 22, color: COLORS.amber },
  { label: 'Health', amount: 180, pct: 16, color: COLORS.green },
  { label: 'Entertainment', amount: 120, pct: 10, color: COLORS.coral },
  { label: 'Other', amount: 120, pct: 10, color: COLORS.gray400 },
];

const GOALS = [
  { name: 'Emergency fund', target: 6000, saved: 3200, color: COLORS.teal, icon: 'shield-checkmark-outline' },
  { name: 'Vacation to Japan', target: 3000, saved: 1100, color: COLORS.blue, icon: 'airplane-outline' },
  { name: 'New laptop', target: 1500, saved: 900, color: COLORS.primary, icon: 'laptop-outline' },
];

const INVESTMENTS = [
  { name: 'S&P 500 ETF', value: '€4,200', change: '+12.4%', positive: true },
  { name: 'Gold', value: '€800', change: '+3.1%', positive: true },
  { name: 'Crypto (BTC)', value: '€650', change: '-5.2%', positive: false },
  { name: 'Bonds', value: '€2,100', change: '+1.8%', positive: true },
];

export default function FinanceScreen() {
  const [tab, setTab] = useState('overview');
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(false);

  const getInsight = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1600));
    setInsight({
      type: 'info',
      title: 'AI financial insight',
      body: `You are saving 42% of income — excellent performance. Your food spend is 23% above last month. Meal prepping 3x/week could save ~€80/month. At current rate, your emergency fund goal is reached in 4.2 months. Consider allocating €100/month more to the S&P 500 ETF for better long-term returns.`,
    });
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Finance" subtitle="AI budget & investment tracker" />
      <View style={styles.tabRow}>
        {['overview', 'transactions', 'goals', 'invest'].map(t => (
          <TouchableOpacity key={t} style={[styles.tabPill, tab === t && styles.tabPillActive]} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {tab === 'overview' && (
            <>
              <View style={styles.balanceCard}>
                <Text style={styles.balanceLabel}>Net balance this month</Text>
                <Text style={styles.balanceAmount}>€1,360</Text>
                <View style={styles.balanceRow}>
                  <View style={styles.balanceStat}>
                    <Ionicons name="arrow-up-circle" size={16} color={COLORS.green} />
                    <Text style={[styles.balanceStatText, { color: COLORS.green }]}>€3,200 in</Text>
                  </View>
                  <View style={styles.balanceStat}>
                    <Ionicons name="arrow-down-circle" size={16} color={COLORS.red} />
                    <Text style={[styles.balanceStatText, { color: COLORS.red }]}>€1,840 out</Text>
                  </View>
                </View>
              </View>

              <SectionLabel text="Budget used" />
              <Card>
                <View style={styles.progressLabelRow}>
                  <Text style={styles.progressLabel}>Monthly limit: €2,200</Text>
                  <Text style={styles.progressPct}>84%</Text>
                </View>
                <ProgressBar value={84} color={COLORS.amber} />
                <View style={{ marginTop: 16 }}>
                  {SPENDING_CATS.map((cat, i) => (
                    <View key={i} style={{ marginBottom: 10 }}>
                      <View style={styles.progressLabelRow}>
                        <Text style={styles.progressLabel}>{cat.label}</Text>
                        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                          <Text style={styles.progressPct}>€{cat.amount}</Text>
                        </View>
                      </View>
                      <ProgressBar value={cat.pct} color={cat.color} />
                    </View>
                  ))}
                </View>
              </Card>

              <View style={styles.btnRow}>
                <PrimaryButton title={loading ? 'Analyzing...' : '✦ Get AI advice'} onPress={getInsight} loading={loading} />
              </View>
              {insight && <ResultBox type={insight.type} title={insight.title} body={insight.body} />}
            </>
          )}

          {tab === 'transactions' && (
            <>
              <SectionLabel text="Recent transactions" />
              {TRANSACTIONS.map((t, i) => (
                <Card key={i} style={{ padding: 12, marginBottom: 8 }}>
                  <View style={styles.txRow}>
                    <View style={[styles.txIcon, { backgroundColor: t.color + '20' }]}>
                      <Ionicons name={t.icon} size={18} color={t.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.txName}>{t.name}</Text>
                      <Text style={styles.txCat}>{t.category} · {t.date}</Text>
                    </View>
                    <Text style={[styles.txAmount, { color: t.amount > 0 ? COLORS.green : COLORS.textPrimary }]}>
                      {t.amount > 0 ? '+' : ''}€{Math.abs(t.amount).toFixed(2)}
                    </Text>
                  </View>
                </Card>
              ))}
            </>
          )}

          {tab === 'goals' && (
            <>
              <SectionLabel text="Savings goals" />
              {GOALS.map((g, i) => (
                <Card key={i}>
                  <View style={styles.goalHeader}>
                    <View style={[styles.goalIcon, { backgroundColor: g.color + '20' }]}>
                      <Ionicons name={g.icon} size={20} color={g.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.goalName}>{g.name}</Text>
                      <Text style={styles.goalSub}>€{g.saved.toLocaleString()} of €{g.target.toLocaleString()}</Text>
                    </View>
                    <Text style={[styles.goalPct, { color: g.color }]}>
                      {Math.round((g.saved / g.target) * 100)}%
                    </Text>
                  </View>
                  <ProgressBar value={(g.saved / g.target) * 100} color={g.color} style={{ marginTop: 10 }} />
                  <Text style={styles.goalRemain}>€{(g.target - g.saved).toLocaleString()} remaining</Text>
                </Card>
              ))}
              <PrimaryButton title="+ Add new goal" onPress={() => {}} />
            </>
          )}

          {tab === 'invest' && (
            <>
              <View style={styles.portfolioCard}>
                <Text style={styles.portfolioLabel}>Total portfolio</Text>
                <Text style={styles.portfolioValue}>€7,750</Text>
                <Badge text="+8.4% this year" bg={COLORS.greenLight} color={COLORS.green} />
              </View>
              <SectionLabel text="Holdings" />
              {INVESTMENTS.map((inv, i) => (
                <Card key={i} style={{ padding: 12, marginBottom: 8 }}>
                  <View style={styles.txRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.txName}>{inv.name}</Text>
                      <Text style={styles.txCat}>Current value</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={styles.txName}>{inv.value}</Text>
                      <Text style={[styles.changeText, { color: inv.positive ? COLORS.green : COLORS.red }]}>
                        {inv.change}
                      </Text>
                    </View>
                  </View>
                </Card>
              ))}
              <Card>
                <SectionLabel text="AI portfolio recommendation" />
                <ResultBox
                  type="info"
                  title="Rebalance suggestion"
                  body="Your crypto allocation (8%) is above recommended level for your risk profile. Consider reducing to 5% and reallocating to bonds for better stability."
                />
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
  tabPillActive: { backgroundColor: COLORS.greenLight },
  tabText: { fontSize: 12, color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.green, fontWeight: '600' },
  balanceCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  balanceLabel: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 6 },
  balanceAmount: { fontSize: 42, fontWeight: '700', color: COLORS.white, marginBottom: 12 },
  balanceRow: { flexDirection: 'row', gap: 24 },
  balanceStat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  balanceStatText: { fontSize: 14, fontWeight: '500' },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  progressLabel: { fontSize: 12, color: COLORS.textSecondary },
  progressPct: { fontSize: 12, fontWeight: '500', color: COLORS.textPrimary },
  btnRow: { flexDirection: 'row', gap: 8, marginVertical: SPACING.sm },
  txRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  txIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  txName: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  txCat: { fontSize: 12, color: COLORS.textSecondary, marginTop: 1 },
  txAmount: { fontSize: 15, fontWeight: '600' },
  goalHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  goalIcon: { width: 42, height: 42, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  goalName: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  goalSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 1 },
  goalPct: { fontSize: 18, fontWeight: '700' },
  goalRemain: { fontSize: 11, color: COLORS.textTertiary, marginTop: 6 },
  portfolioCard: {
    backgroundColor: COLORS.greenLight,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  portfolioLabel: { fontSize: 13, color: COLORS.green, marginBottom: 4 },
  portfolioValue: { fontSize: 38, fontWeight: '700', color: COLORS.green, marginBottom: 8 },
  changeText: { fontSize: 13, fontWeight: '600', marginTop: 2 },
});
